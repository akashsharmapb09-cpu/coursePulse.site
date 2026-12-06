import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import ExcelJS from 'exceljs';
import PDFDocument from 'pdfkit';
import { csvCell, spreadsheetSafeText, toCsv, aggregateExportRows, summarizeCourseReports, type AggregateRow } from '../lib/exports';

const exportRoute = readFileSync(resolve(process.cwd(), 'app/api/exports/[format]/route.ts'), 'utf8');
const rateMigration = readFileSync(resolve(process.cwd(), 'supabase/migrations/20261102051456_coursepulse_report_rate_limits.sql'), 'utf8');
const nextConfig = readFileSync(resolve(process.cwd(), 'next.config.ts'), 'utf8');

const sample: AggregateRow = {
  course_id: 'c1', course_title: 'Physics', feedback_id: 'f1', feedback_title: 'Module pulse',
  question_id: 'q1', question_label: 'Rate the module', question_type: 'rating',
  option_value: null, response_count: 8, avg_numeric_value: 4.25
};

describe('aggregate exports', () => {
  it('escapes quotes and CSV delimiters', () => expect(csvCell('a,"b"')).toBe('"a,""b"""'));
  it('neutralizes spreadsheet formulas in text values before CSV, XLS and XLSX encoding', () => {
    expect(spreadsheetSafeText('=HYPERLINK("x")')).toBe("'=HYPERLINK(\"x\")");
    expect(spreadsheetSafeText('\t+cmd|/C calc')).toBe("'\t+cmd|/C calc");
    expect(spreadsheetSafeText('  =1+1')).toBe("'  =1+1");
    expect(spreadsheetSafeText('ordinary course title')).toBe('ordinary course title');
    expect(csvCell('=HYPERLINK("x")')).toContain("'=HYPERLINK");
  });
  it('keeps export downloads under an authenticated per-user hourly budget', () => {
    expect(exportRoute).toContain("checkReadRateLimit(supabase, 'exports:download', 20, 3600)");
    expect(rateMigration).toContain("'exports:download'");
  });
  it('applies the shared formula sanitizer to HTML XLS and XLSX string cells', () =>{
    expect(exportRoute).toContain('safeDetailRows(rows)');
    expect(exportRoute).toContain("typeof value === 'string' ? spreadsheetSafeText(value) : value");
  });
  it('contains aggregate metrics, not response answer data', () => {
    const rows = aggregateExportRows([sample]);
    expect(rows[0]['Average score']).toBe(4.25);
    expect(JSON.stringify(rows)).not.toContain('student_id');
    expect(JSON.stringify(rows)).not.toContain('answers');
  });
  it('emits a deterministic header for empty results', () => expect(toCsv([])).toContain('Responses (minimum 5)'));
  it('writes a real XLSX workbook archive', async () => {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Feedback');
    sheet.addRow(['Course', 'Responses']);
    sheet.addRow(['Physics', 8]);
    const bytes = Buffer.from(await workbook.xlsx.writeBuffer());
    expect(bytes.subarray(0, 2).toString()).toBe('PK');
    expect(bytes.length).toBeGreaterThan(100);
  });
});

describe('PDF export runtime fonts', () => {
  it('externalizes PDFKit and includes its dynamically-read AFM files in the export route trace', () => {
    expect(nextConfig).toContain("serverExternalPackages: ['pdfkit']");
    expect(nextConfig).toContain("'/api/exports/[format]'");
    expect(nextConfig).toContain("'./node_modules/pdfkit/lib/font/data/*.afm'");
  });

  it('renders a PDF with both standard font faces used by the report', async () => {
    const chunks: Buffer[] = [];
    const pdf = await new Promise<Buffer>((resolve, reject) => {
      const doc = new PDFDocument({ size: 'A4' });
      doc.on('data', chunk => chunks.push(Buffer.from(chunk)));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', reject);
      doc.font('Helvetica-Bold').fontSize(16).text('CoursePulse PDF export smoke test');
      doc.font('Helvetica').fontSize(9).text('Standard font metric files are available.');
      doc.end();
    });

    expect(pdf.subarray(0, 5).toString()).toBe('%PDF-');
    expect(pdf.length).toBeGreaterThan(500);
  });
});

describe('course-level report summaries', () => {
  it('counts unique feedback forms and submissions once per form, not once per question', () => {
    const rows: AggregateRow[] = [
      sample,
      { ...sample, question_id: 'q2', question_label: 'Rate the instructor', response_count: 7, avg_numeric_value: 4.75 },
      { ...sample, feedback_id: 'f2', feedback_title: 'Lab pulse', question_id: 'q3', response_count: 6, avg_numeric_value: 3.5 }
    ];
    const summary = summarizeCourseReports(rows);
    expect(summary).toHaveLength(1);
    expect(summary[0].feedback_forms).toBe(2);
    expect(summary[0].reportable_responses).toBe(14);
    expect(summary[0].rating_answers).toBe(21);
    expect(summary[0].average_rating).toBe(4.2);
  });

  it('keeps courses with no rating questions and avoids invented averages', () => {
    const rows: AggregateRow[] = [{ ...sample, question_type: 'single_choice', avg_numeric_value: null }];
    const summary = summarizeCourseReports(rows);
    expect(summary[0].average_rating).toBeNull();
    expect(summary[0].rating_answers).toBe(0);
  });
});
