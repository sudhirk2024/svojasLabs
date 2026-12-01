/**
 * FAQ content. Rendered by the accordion and reused verbatim to generate
 * FAQPage structured data, so answers never drift between the two.
 */

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What are the weekend timings, and can I manage this alongside a full-time IT job?',
    answer:
      'Yes—Nodalix Academy is designed exclusively for working IT professionals. Live sessions run on Saturdays and Sundays (typically 3 hours per day, morning/mid-day IST) so you never conflict with weekday sprints or US/EU client overlap calls. Every session is recorded and backed by GitHub repos.',
  },
  {
    question: 'What prerequisite experience is required to join?',
    answer:
      'You should have 3+ years of software engineering, backend, full-stack, cloud, or data engineering experience (in Python, Java, C#, Go, or Node.js). We do not waste weeks teaching basic variables or loops—if you are strong in another backend language, we provide a fast-track Python/async primer before week 1.',
  },
  {
    question: 'Is there any difference between Viman Nagar in-person and pan-India live online?',
    answer:
      'Both cohorts follow the exact same live weekend schedule, architecture labs, code reviews, and direct instructor access. In-person learners in Viman Nagar get whiteboard architecture sessions and peer networking in East Pune, while live online engineers participate in real time with interactive screen-sharing and Q&A.',
  },
  {
    question: 'Do you offer a "100% placement guarantee"?',
    answer:
      'No—and we are transparent about why. Mid-to-senior engineers do not need resume-blast placement gimmicks. Instead, we focus on production-grade system architecture, deep code reviews, and real GitHub capstones that help you lead AI initiatives at your current company or clear Principal/Senior AI Engineer interviews on merit.',
  },
  {
    question: 'Should I choose the ₹29,000/month plan or the ₹1,44,999 upfront programme?',
    answer:
      'Both unlock the exact same live classes, repositories, and mentorship. Choose the monthly subscription (₹29,000/mo) if you prefer zero lock-in and want to validate the rigor month-by-month. Choose the 6-month complete programme (₹1,44,999 upfront) to save ₹29,001 and guarantee uninterrupted access across all three tiers plus lifetime repository updates.',
  },
  {
    question: 'What happens if I miss a weekend session?',
    answer:
      'Every live session is recorded and published with its companion repository branch. You get a scheduled make-up slot in the weekday office-hours window, and the capstone review can be rebooked once without an additional fee.',
  },
];
