'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, BarChart3, BookOpen, Check, ClipboardList, MessageSquareText, ShieldCheck } from 'lucide-react';

type Role = 'student' | 'teacher';

const walkthrough = {
  student: {
    tab: 'For students',
    eyebrow: 'Student workspace',
    headline: 'A clear place to submit course feedback.',
    description: 'Students see published courses linked to their enrolment, open eligible forms, and track what is still pending or already submitted.',
    items: [
      { title: 'Courses linked to enrolment', detail: 'Only courses available to the signed-in student appear.', icon: BookOpen },
      { title: 'Feedback forms and deadlines', detail: 'Open a form while its feedback window is active.', icon: MessageSquareText },
      { title: 'Submission history', detail: 'Check pending and submitted forms in one place.', icon: Check }
    ],
    screenTitle: 'Your feedback',
    screenNote: 'Course access is based on enrolment.',
    rows: [
      { title: 'Published courses', detail: 'Courses connected to your account', state: 'Course list' },
      { title: 'Open feedback forms', detail: 'Forms available before their deadline', state: 'Available' },
      { title: 'Submission history', detail: 'Pending and submitted forms', state: 'Track' }
    ],
    privacy: 'Eligibility is checked separately from feedback answers.',
    href: '/signup',
    link: 'Create a student account'
  },
  teacher: {
    tab: 'For teachers',
    eyebrow: 'Teacher workspace',
    headline: 'Manage forms. Review course-level results.',
    description: 'Teachers work with their assigned courses, organise questions and deadlines, then review aggregate reports when response thresholds are met.',
    items: [
      { title: 'Assigned courses', detail: 'Work only with courses assigned to your account.', icon: BookOpen },
      { title: 'Forms and question sets', detail: 'Set questions, categories and submission deadlines.', icon: ClipboardList },
      { title: 'Aggregate reports', detail: 'Review distributions, trends and course comparisons.', icon: BarChart3 }
    ],
    screenTitle: 'Course reporting',
    screenNote: 'Reports are calculated from submitted feedback.',
    rows: [
      { title: 'Assigned courses', detail: 'Courses connected to your teacher account', state: 'Manage' },
      { title: 'Feedback forms', detail: 'Questions, availability and deadlines', state: 'Forms' },
      { title: 'Course reports', detail: 'Aggregate ratings and response trends', state: 'Reports' }
    ],
    privacy: 'Groups with fewer than five responses are not displayed.',
    href: '/login',
    link: 'Teacher sign in'
  }
} satisfies Record<Role, {
  tab: string;
  eyebrow: string;
  headline: string;
  description: string;
  items: { title: string; detail: string; icon: typeof BookOpen }[];
  screenTitle: string;
  screenNote: string;
  rows: { title: string; detail: string; state: string }[];
  privacy: string;
  href: string;
  link: string;
}>;

export function ProductWalkthrough() {
  const [role, setRole] = useState<Role>('student');
  const content = walkthrough[role];

  return (
    <section className="cp-tour" id="product-tour" aria-labelledby="cp-tour-title">
      <div className="cp-tour-inner">
        <div className="cp-tour-heading">
          <div>
            <span className="cp-tour-eyebrow">A closer look</span>
            <h2 id="cp-tour-title">One feedback process. Two focused workspaces.</h2>
            <p>Each role sees the tools and information required for its part of the course-feedback cycle.</p>
          </div>
          <div className="cp-tour-tabs" role="tablist" aria-label="Choose a CoursePulse workspace">
            {(['student', 'teacher'] as const).map(value => (
              <button key={value} type="button" role="tab" aria-selected={role === value} aria-controls="cp-tour-panel" onClick={() => setRole(value)}>
                {walkthrough[value].tab}
              </button>
            ))}
          </div>
        </div>

        <div className="cp-tour-panel" id="cp-tour-panel" role="tabpanel" aria-label={content.eyebrow}>
          <div className="cp-tour-copy">
            <span className="cp-tour-kicker">{content.eyebrow}</span>
            <h3>{content.headline}</h3>
            <p>{content.description}</p>
            <ul>
              {content.items.map(({ title, detail, icon: Icon }) => (
                <li key={title}>
                  <span className="cp-tour-item-icon"><Icon size={16} strokeWidth={1.7} /></span>
                  <span><b>{title}</b><small>{detail}</small></span>
                </li>
              ))}
            </ul>
            <Link className="cp-tour-link" href={content.href}>{content.link}<ArrowUpRight size={15} /></Link>
          </div>

          <div className="cp-tour-screen">
            <div className="cp-tour-screen-bar">
              <span><i />CoursePulse <span className="cp-tour-slash">/</span> {role === 'student' ? 'Student' : 'Teacher'}</span>
              <span className="cp-tour-preview-label">WORKSPACE PREVIEW</span>
            </div>
            <div className="cp-tour-screen-heading">
              <span className="cp-tour-mono">WORKSPACE</span>
              <strong>{content.screenTitle}</strong>
              <small>{content.screenNote}</small>
            </div>
            <div className="cp-tour-screen-rows">
              {content.rows.map((item, index) => (
                <div className="cp-tour-screen-row" key={item.title}>
                  <span className="cp-tour-row-number">0{index + 1}</span>
                  <span><b>{item.title}</b><small>{item.detail}</small></span>
                  <span className="cp-tour-row-state">{item.state}</span>
                </div>
              ))}
            </div>
            <div className="cp-tour-screen-foot"><ShieldCheck size={15} strokeWidth={1.7} /><span>{content.privacy}</span></div>
          </div>
        </div>
        <p className="cp-tour-disclaimer">Illustrative workflow only. Signed-in workspaces display the courses, forms and reports available to each account.</p>
      </div>
    </section>
  );
}
