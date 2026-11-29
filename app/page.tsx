import Link from 'next/link';
import { PublicFooter, PublicHeader } from '@/components/public-site';
import { ScrollMotion } from '@/components/scroll-motion';
import { Activity, ArrowRight, BarChart3, BookOpen, CheckCircle2, ClipboardList, Database, MessageSquareText, Monitor, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'CoursePulse | College course feedback',
  description: 'CoursePulse is a single-college course feedback workspace. Students register with a username; invited Teachers manage assigned courses and review privacy-protected aggregate analytics.',
  alternates: { canonical: '/' }
};

const courses = [
  { code: 'CS 204', name: 'Data Structures', status: 'Feedback open', statusType: 'open', icon: ClipboardList },
  { code: 'CS 216', name: 'Database Systems', status: 'Submitted', statusType: 'done', icon: Database },
  { code: 'CS 220', name: 'Operating Systems', status: 'Not open', statusType: 'soon', icon: Monitor }
];

export default function Home() {
  return (
    <div className="cp-home">
      <ScrollMotion />
      <PublicHeader />
      <main id="main-content">
        <section className="cp-hero" aria-labelledby="cp-hero-title">
          <div className="cp-hero-inner">
            <div className="cp-hero-copy" data-reveal="left">
              <h1 id="cp-hero-title">Better courses begin<br className="cp-hero-break" /> with <span>honest feedback.</span></h1>
              <div className="cp-hero-actions">
                <Link href="/signup" className="cp-button cp-button-primary">Create student account <ArrowRight size={17} aria-hidden="true" /></Link>
                <Link href="/login" className="cp-button cp-button-secondary">Student / Teacher sign in</Link>
              </div>
              <div className="cp-hero-points" aria-label="CoursePulse highlights">
                <span><CheckCircle2 size={17} aria-hidden="true" />Student accounts</span>
                <span><MessageSquareText size={17} aria-hidden="true" />Separate feedback answers</span>
                <span><BarChart3 size={17} aria-hidden="true" />Privacy-protected analytics</span>
              </div>
            </div>

            <div className="cp-visual-wrap" data-reveal="right" aria-label="Illustrative CoursePulse student workspace">
              <div className="cp-visual-stage">
                <div className="cp-back-slab" aria-hidden="true" />
                <div className="cp-dashboard-card">
                  <div className="cp-dashboard-head">
                    <div><span className="cp-micro-label">Student workspace</span><h2>Your courses at a glance</h2></div>
                    <span className="cp-book-mark" aria-hidden="true"><BookOpen size={22} /></span>
                  </div>
                  <div className="cp-courses-panel">
                    <div className="cp-courses-panel-head">
                      <div><span className="cp-micro-label">Your learning space</span><strong>My courses</strong></div>
                      <span className="cp-preview-tag">Sample view</span>
                    </div>
                    <div className="cp-course-list">
                      {courses.map(({ code, name, status, statusType, icon: Icon }) => (
                        <div className="cp-course-row" key={code}>
                          <div className="cp-course-main">
                            <span className="cp-course-symbol" aria-hidden="true"><Icon size={16} /></span>
                            <span className="cp-course-copy"><b>{name}</b><small>{code} · Core course</small></span>
                          </div>
                          <span className={statusType === 'open' ? 'cp-course-status open' : statusType === 'done' ? 'cp-course-status done' : 'cp-course-status soon'}>{status}</span>
                        </div>
                      ))}
                    </div>
                    <div className="cp-courses-foot"><span>Illustrative course data</span><b>Student view</b></div>
                  </div>
                  <div className="cp-workspace-grid">
                    <div className="cp-workspace-tile"><span className="cp-tile-icon" aria-hidden="true"><MessageSquareText size={16} /></span><b>Share feedback</b><p>Submit feedback for eligible courses.</p></div>
                    <div className="cp-workspace-tile"><span className="cp-tile-icon" aria-hidden="true"><BarChart3 size={16} /></span><b>View results</b><p>Review reportable course summaries.</p></div>
                  </div>
                  <p className="cp-dashboard-foot">Sample interface preview · not live account data</p>
                </div>
                <div className="cp-floating-note cp-note-top"><ShieldCheck size={17} aria-hidden="true" /><span>Separate feedback answers</span></div>
                <div className="cp-floating-note cp-note-bottom"><Activity size={17} aria-hidden="true" /><span>Privacy-protected analytics</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="cp-how" id="how-it-works" aria-labelledby="cp-how-title">
          <div className="cp-section-inner">
            <div className="cp-section-heading" data-reveal>
              <span className="cp-eyebrow">How it works</span>
              <h2 id="cp-how-title">A simple student journey.</h2>
              <p>Choose the programme you study, create your account, and share feedback on eligible courses.</p>
            </div>
            <div className="cp-steps">
              <article className="cp-step" data-reveal><span className="cp-step-number">01</span><h3>Create your account</h3><p>Enter your name, choose a username and select B.Tech, M.Tech, BBA, B.Com or another programme.</p></article>
              <article className="cp-step" data-reveal><span className="cp-step-number">02</span><h3>Share feedback</h3><p>Sign in and submit answers for an open feedback form linked to an enrolled, published course.</p></article>
              <article className="cp-step" data-reveal><span className="cp-step-number">03</span><h3>Review results</h3><p>Teachers review aggregate reports and exports. Groups below five responses are suppressed to protect small cohorts.</p></article>
            </div>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
