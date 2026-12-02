export type EventSealMotif =
  | 'quill'
  | 'owl'
  | 'chalice'
  | 'astrolabe'
  | 'phoenix';

export interface ElysiumEventItem {
  id: string;
  number: string;
  title: string;
  description: [string, string, string];
  date: string;
  time: string;
  venue: string;
  rules: string;
  registrationLabel?: string;
  sealMotif: EventSealMotif;
}

/**
 * Central editable event archive for Elysium.
 * Replace placeholder values below with final event details when ready.
 */
export const ELYSIUM_EVENTS: ElysiumEventItem[] = [
  {
    id: 'event-01',
    number: '01',
    title: 'Event One',
    description: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit,',
      'sed do eiusmod tempor incididunt ut labore et dolore',
      'magna aliqua, ut enim ad minim veniam quis.',
    ],
    date: 'To be announced.',
    time: 'To be announced.',
    venue: 'To be announced.',
    rules: 'To be announced.',
    sealMotif: 'quill',
  },
  {
    id: 'event-02',
    number: '02',
    title: 'Event Two',
    description: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit,',
      'sed do eiusmod tempor incididunt ut labore et dolore',
      'magna aliqua, ut enim ad minim veniam quis.',
    ],
    date: 'To be announced.',
    time: 'To be announced.',
    venue: 'To be announced.',
    rules: 'To be announced.',
    sealMotif: 'owl',
  },
  {
    id: 'event-03',
    number: '03',
    title: 'Event Three',
    description: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit,',
      'sed do eiusmod tempor incididunt ut labore et dolore',
      'magna aliqua, ut enim ad minim veniam quis.',
    ],
    date: 'To be announced.',
    time: 'To be announced.',
    venue: 'To be announced.',
    rules: 'To be announced.',
    sealMotif: 'chalice',
  },
  {
    id: 'event-04',
    number: '04',
    title: 'Event Four',
    description: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit,',
      'sed do eiusmod tempor incididunt ut labore et dolore',
      'magna aliqua, ut enim ad minim veniam quis.',
    ],
    date: 'To be announced.',
    time: 'To be announced.',
    venue: 'To be announced.',
    rules: 'To be announced.',
    sealMotif: 'astrolabe',
  },
  {
    id: 'event-05',
    number: '05',
    title: 'Event Five',
    description: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit,',
      'sed do eiusmod tempor incididunt ut labore et dolore',
      'magna aliqua, ut enim ad minim veniam quis.',
    ],
    date: 'To be announced.',
    time: 'To be announced.',
    venue: 'To be announced.',
    rules: 'To be announced.',
    sealMotif: 'phoenix',
  },
];
