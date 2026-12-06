import { createPublicPageMetadata } from '@/lib/public-page-metadata';
import Link from 'next/link';
import { BarChart3, BookOpen, CheckCircle2, FileBarChart, MessageSquareText, ShieldCheck } from 'lucide-react';
import { PublicPage } from '@/components/public-site';

export const metadata = createPublicPageMetadata({
  title: 'Features',
  description: 'Course eligibility, feedback forms, teacher reports, course comparison and privacy controls.',
  path: '/features'
});

const features = [
  {
    icon: BookOpen,
    title: 'Course access',
    text: 'Students see published courses linked to their enrolment. Feedback forms are available only to eligible students and only while the form is open.'
  },
  {
    icon: MessageSquareText,
    title: 'Structured feedback forms',
    text: 'Teachers create forms with rating, choice and written-response questions. Questions can be grouped by teaching, course content, organisation and other categories.'
  },
  {
    icon: CheckCircle2,
    title: 'Submission tracking',
    text: 'Students can check which forms are pending or submitted. The server validates eligibility and prevents a second submission for the same form.'
  },
  {
    icon: BarChart3,
    title: 'Course-level reports',
    text: 'Teachers review average ratings, response distributions and trends for their assigned courses. Results can be filtered by course, semester and question category.'
  },
  {
    icon: FileBarChart,
    title: 'Comparison and exports',
    text: 'Compare two courses and export reportable aggregate results as CSV, Excel or PDF. Ordinary reports do not include raw answers or free-text comments.'
  },
  {
    icon: ShieldCheck,
    title: 'Student-only accounts and role boundaries',
    text: 'Public registration creates Student accounts with a username, password and programme. Teacher access is provisioned separately, and server-side checks protect assigned courses and reports.'
  }
];

export default function FeaturesPage() {
  return (
    <PublicPage
      eyebrow="CoursePulse features"
      title="Tools for collecting and reviewing course feedback."
      description="The student workspace handles eligible submissions. The teacher workspace manages forms and turns submitted answers into course-level reports."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {features.map(({ icon: Icon, title, text }) => (
          <article key={title} className="rounded-2xl border border-[#e2ebe3] bg-white p-6">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#edf5ef] text-[#477956]">
              <Icon size={21} />
            </span>
            <h2 className="mt-5 text-lg font-extrabold">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-[#617467]">{text}</p>
          </article>
        ))}
      </div>
      <p className="public-note">CoursePulse does not generate student feedback or ratings. Reports are based on submitted forms, and groups below five responses are suppressed.</p>
      <p><Link href="/signup" className="inline-link">Create a student account</Link> or <Link href="/dashboard" className="inline-link">open the workspace</Link>.</p>
    </PublicPage>
  );
}
