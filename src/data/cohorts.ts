/**
 * Upcoming cohort schedule.
 *
 * TODO(content): these dates are PROVISIONAL and rendered with an explicit
 * "Provisional" tag. Confirm real cohort dates from the booking calendar
 * (CONTACT_CONFIG.calBookingUrl) before launch, then set `provisional: false`.
 */

export interface Cohort {
  id: string;
  label: string;
  mode: 'In-person' | 'Live online';
  location: string;
  startsOn: string;
  duration: string;
  status: 'Provisional' | 'Confirmed' | 'Waitlist';
  provisional: boolean;
  note: string;
}

export const COHORTS: Cohort[] = [
  {
    id: 'pune-jan-2027',
    label: 'January 2027 cohort',
    mode: 'In-person',
    location: 'Viman Nagar, Pune',
    startsOn: 'Sat 9 Jan 2027',
    duration: '6 months • weekends',
    status: 'Provisional',
    provisional: true,
    note: 'Two seats held for senior backend engineers.',
  },
  {
    id: 'online-jan-2027',
    label: 'January 2027 cohort',
    mode: 'Live online',
    location: 'Pan-India',
    startsOn: 'Sun 10 Jan 2027',
    duration: '6 months • weekends',
    status: 'Provisional',
    provisional: true,
    note: 'Live sessions with recordings and repo access.',
  },
  {
    id: 'pune-mar-2027',
    label: 'March 2027 cohort',
    mode: 'In-person',
    location: 'Viman Nagar, Pune',
    startsOn: 'Sat 6 Mar 2027',
    duration: '6 months • weekends',
    status: 'Waitlist',
    provisional: true,
    note: 'Opens after the January capstone defence.',
  },
];
