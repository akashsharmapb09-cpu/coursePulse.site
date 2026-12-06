import Link from 'next/link';
import { PublicFooter, PublicHeader } from '@/components/public-site';
import { ArrowRight, BarChart3, BookOpen, CheckCircle2, MessageSquareText, ShieldCheck } from 'lucide-react';
import { ProductWalkthrough } from '@/components/product-walkthrough';

export const metadata = {
  title: 'CoursePulse | College course feedback',
  description: 'Students submit feedback for their enrolled courses. Teachers manage forms and review aggregate course reports.',
  alternates: { canonical: '/' }
};

const workflowItems = [
  {
    number: '01',
    title: 'Check your courses',
    description: 'See published courses linked to your student account.',
    icon: BookOpen
  },
  {
    number: '02',
    title: 'Complete an open form',
    description: 'Submit your answers before the feedback deadline.',
    icon: MessageSquareText
  },
  {
    number: '03',
    title: 'Check your progress',
    description: 'Keep track of pending and submitted forms.',
    icon: CheckCircle2
  }
];

export default function Home() {
  return (
    <div className="cp-home">
      <PublicHeader />
      <main id="main-content">
        <section className="cp-hero" aria-labelledby="cp-hero-title">
          <div className="cp-hero-inner">
            <div className="cp-hero-copy">
              <h1 id="cp-hero-title">Course feedback for the courses <span>you take.</span></h1>
              <p>Students register with a full name, a unique username, a programme such as B.Tech or B.Com, and a password. They submit feedback for published courses linked to their enrolment; Teachers manage forms and review aggregate reports for assigned courses.</p>
              <div className="cp-hero-actions">
                <Link href="/signup" className="cp-button cp-button-primary">Create student account <ArrowRight size={17} aria-hidden="true" /></Link>
                <Link href="/login" className="cp-button cp-button-secondary">Student / Teacher sign in</Link>
              </div>
              <div className="cp-hero-points" aria-label="CoursePulse details">
                <span><CheckCircle2 size={17} aria-hidden="true" />Student accounts</span>
                <span><ShieldCheck size={17} aria-hidden="true" />Eligible forms only</span>
                <span><BarChart3 size={17} aria-hidden="true" />Groups under five are hidden</span>
              </div>
            </div>

            <div className="cp-visual-wrap" aria-label="Overview of the CoursePulse student workflow">
              <div className="cp-visual-stage">
                <div className="cp-dashboard-card">
                  <div className="cp-dashboard-head">
                    <div><span className="cp-micro-label">Student workspace</span><h2>Feedback, step by step</h2></div>
                    <span className="cp-book-mark" aria-hidden="true"><BookOpen size={22} /></span>
                  </div>
                  <div className="cp-courses-panel">
                    <div className="cp-courses-panel-head">
                      <div><span className="cp-micro-label">CoursePulse workflow</span><strong>What happens after sign-in</strong></div>
                      <span className="cp-preview-tag">Student process</span>
                    </div>
                    <div className="cp-course-list">
                      {workflowItems.map(({ number, title, description, icon: Icon }) => (
                        <div className="cp-course-row" key={number}>
                          <div className="cp-course-main">
                            <span className="cp-course-symbol" aria-hidden="true"><Icon size={16} /></span>
                            <span className="cp-course-copy"><b>{title}</b><small>{description}</small></span>
                          </div>
                          <span className="cp-course-status">{number}</span>
                        </div>
                      ))}
                    </div>
                    <div className="cp-courses-foot"><span>Student workspace</span><b>Course access is account-based</b></div>
                  </div>
                  <div className="cp-workspace-grid">
                    <div className="cp-workspace-tile"><span className="cp-tile-icon" aria-hidden="true"><MessageSquareText size={16} /></span><b>Student submissions</b><p>Submit once for each eligible form while it is open.</p></div>
                    <div className="cp-workspace-tile"><span className="cp-tile-icon" aria-hidden="true"><BarChart3 size={16} /></span><b>Teacher reports</b><p>Review course-level results for assigned courses.</p></div>
                  </div>
                  <p className="cp-dashboard-foot">Reports with fewer than five responses are not displayed.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ProductWalkthrough />

        <section className="cp-how" id="how-it-works" aria-labelledby="cp-how-title">
          <div className="cp-section-inner">
            <div className="cp-section-heading">
              <span className="cp-eyebrow">How it works</span>
              <h2 id="cp-how-title">A clear process for students and teachers.</h2>
              <p>Course access is based on enrolment. Feedback forms are available only while they are open.</p>
            </div>
            <div className="cp-steps">
              <article className="cp-step"><span className="cp-step-number">01</span><h3>Open your course list</h3><p>Sign in to see published courses linked to your student account.</p></article>
              <article className="cp-step"><span className="cp-step-number">02</span><h3>Submit an open form</h3><p>Answer the questions before the deadline. Each eligible form can be submitted once.</p></article>
              <article className="cp-step"><span className="cp-step-number">03</span><h3>Review course reports</h3><p>Teachers review aggregate results for their courses. Groups with fewer than five responses are hidden.</p></article>
            </div>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
