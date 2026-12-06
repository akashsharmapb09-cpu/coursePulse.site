import { createPublicPageMetadata } from '@/lib/public-page-metadata';
import Link from 'next/link';
import { PublicPage } from '@/components/public-site';

export const metadata = createPublicPageMetadata({
  title: 'About CoursePulse',
  description: 'How students submit course feedback and how teachers review course reports in CoursePulse.',
  path: '/about'
});

export default function AboutPage() {
  return <PublicPage eyebrow="About CoursePulse" title="A course-feedback workspace for students and teachers." description="CoursePulse gives students a place to submit feedback for their courses and gives teachers tools to manage forms and review course-level results.">
    <section>
      <h2>What students use it for</h2>
      <p>Students register with their full name, choose a unique username, select their programme and create a password. After signing in, they see published courses for which they are enrolled. They can open eligible feedback forms, answer the questions and submit each form once while it is open. The workspace shows which forms are pending and which have been submitted.</p>
    </section>
    <section>
      <h2>What teachers use it for</h2>
      <p>Teacher access is provided through invitation. Teachers sign in separately from Student accounts, manage the courses assigned to them, create feedback forms, organise questions and deadlines, and review aggregate course reports. Reports can be filtered, compared and exported when the available response count meets the reporting threshold.</p>
    </section>
    <section>
      <h2>How feedback is handled</h2>
      <p>Feedback answers are stored separately from student sign-in details. A separate eligibility record is used to check access and prevent duplicate submissions. Teacher reports use aggregate results; question groups and rating bins with fewer than five responses are suppressed. Free-text answers are not included in ordinary reports.</p>
    </section>
    <section>
      <h2>No generated feedback</h2>
      <p>CoursePulse does not use generative AI to write student responses, invent ratings or create report summaries. Students submit their own feedback, and course ratings and reports are calculated from those submissions.</p>
    </section>
    <p className="public-note">CoursePulse is a demonstration workspace, not an institution-approved student-record system or legal privacy certification. Do not include names, roll numbers, contact details or confidential information in feedback comments.</p>
    <p><Link className="inline-link" href="/signup">Create a student account</Link>, read the <Link className="inline-link" href="/privacy">Privacy Policy</Link>, or <Link className="inline-link" href="/cookies">review cookie information</Link>.</p>
  </PublicPage>;
}
