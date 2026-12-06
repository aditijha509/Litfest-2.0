export type MemberTeamId =
  | 'design'
  | 'content'
  | 'pt'
  | 'management'
  | 'technical'
  | 'photography'
  | 'social-media';

export interface MemberTeamTab {
  id: MemberTeamId;
  label: string;
}

export interface MemberCardItem {
  id: string;
  team: MemberTeamId;
  name: string;
  role: string;
  titleBadge: string;
  photoUrl?: string;
  photoPosition?: string;
  photoScale?: number;
  cardImageUrl?: string;
  instagramUrl?: string;
}

export const MEMBER_TEAMS: MemberTeamTab[] = [
  { id: 'design', label: 'Design' },
  { id: 'content', label: 'Content' },
  { id: 'pt', label: 'PR' },
  { id: 'management', label: 'Management' },
  { id: 'technical', label: 'Technical' },
  { id: 'photography', label: 'Media and Production' },
  { id: 'social-media', label: 'Social Media' },
];

export const CORE_MEMBERS: MemberCardItem[] = [
  {
    id: 'core-1',
    team: 'management',
    name: 'Core One',
    role: 'President',
    titleBadge: 'Core Council',
  },
  {
    id: 'core-2',
    team: 'management',
    name: 'Core Two',
    role: 'Vice President',
    titleBadge: 'Core Council',
  },
  {
    id: 'core-3',
    team: 'management',
    name: 'Core Three',
    role: 'General Secretary',
    titleBadge: 'Core Council',
  },
  {
    id: 'core-4',
    team: 'management',
    name: 'Core Four',
    role: 'Treasurer',
    titleBadge: 'Core Council',
  },
];

export const ELYSIUM_MEMBERS: MemberCardItem[] = [
  // Design (First card populated; 2-3 empty; 4-9 populated from Design lc)
  {
    id: 'design-1',
    team: 'design',
    name: 'Khushi Jhunjhunwala',
    role: 'Design Lead',
    titleBadge: 'Design Guild',
    cardImageUrl: '/assets/members/design/card-1.webp',
    instagramUrl: 'https://www.instagram.com/eldritchorror?avpt=MWJqcnNsYWg1djgwOQ==',
  },
  {
    id: 'design-2',
    team: 'design',
    name: 'Member Two',
    role: 'Visual Alchemist',
    titleBadge: 'Design Guild',
  },
  {
    id: 'design-3',
    team: 'design',
    name: 'Member Three',
    role: 'Illustrator',
    titleBadge: 'Design Guild',
    cardImageUrl: '/assets/members/design/card-3.webp',
  },
  {
    id: 'design-4',
    team: 'design',
    name: 'Member Four',
    role: 'Layout Artisan',
    titleBadge: 'Design Guild',
    cardImageUrl: '/assets/members/design/card-6.webp',
  },
  {
    id: 'design-5',
    team: 'design',
    name: 'Member Five',
    role: 'Motion Crafter',
    titleBadge: 'Design Guild',
    cardImageUrl: '/assets/members/design/card-4.webp',
  },
  {
    id: 'design-6',
    team: 'design',
    name: 'Member Six',
    role: 'Calligrapher',
    titleBadge: 'Design Guild',
    cardImageUrl: '/assets/members/design/card-5.webp',
  },
  {
    id: 'design-7',
    team: 'design',
    name: 'Member Seven',
    role: 'Crest Crafter',
    titleBadge: 'Design Guild',
    cardImageUrl: '/assets/members/design/card-7.webp',
  },
  {
    id: 'design-8',
    team: 'design',
    name: 'Member Eight',
    role: 'Colorist',
    titleBadge: 'Design Guild',
    cardImageUrl: '/assets/members/design/card-8.webp',
  },
  {
    id: 'design-9',
    team: 'design',
    name: 'Member Nine',
    role: 'Print Designer',
    titleBadge: 'Design Guild',
    cardImageUrl: '/assets/members/design/card-9.webp',
  },

  // Content (First 4 cards blank; 5-15 populated in order from image (13)..(23))
  {
    id: 'content-1',
    team: 'content',
    name: 'Member One',
    role: 'Content Lead',
    titleBadge: 'Chronicle Scribes',
    cardImageUrl: '/assets/members/content/card-1.webp',
  },
  {
    id: 'content-2',
    team: 'content',
    name: 'Member Two',
    role: 'Editorial Scribe',
    titleBadge: 'Chronicle Scribes',
    cardImageUrl: '/assets/members/content/card-2.webp',
  },
  {
    id: 'content-3',
    team: 'content',
    name: 'Member Three',
    role: 'Lore Weaver',
    titleBadge: 'Chronicle Scribes',
    cardImageUrl: '/assets/members/content/card-3.webp',
  },
  {
    id: 'content-4',
    team: 'content',
    name: 'Member Four',
    role: 'Copywriter',
    titleBadge: 'Chronicle Scribes',
    cardImageUrl: '/assets/members/design/card-3.webp',
  },
  {
    id: 'content-5',
    team: 'content',
    name: 'Member Five',
    role: 'Proofreader',
    titleBadge: 'Chronicle Scribes',
    cardImageUrl: '/assets/members/content/card-3-lead.webp',
  },
  {
    id: 'content-6',
    team: 'content',
    name: 'Member Six',
    role: 'Script Scribe',
    titleBadge: 'Chronicle Scribes',
    cardImageUrl: '/assets/members/content/card-4.webp',
  },
  {
    id: 'content-7',
    team: 'content',
    name: 'Member Seven',
    role: 'Poetry Keeper',
    titleBadge: 'Chronicle Scribes',
    cardImageUrl: '/assets/members/content/card-5.webp',
  },
  {
    id: 'content-8',
    team: 'content',
    name: 'Member Eight',
    role: 'Story Editor',
    titleBadge: 'Chronicle Scribes',
    cardImageUrl: '/assets/members/content/card-6.webp',
  },
  {
    id: 'content-9',
    team: 'content',
    name: 'Member Nine',
    role: 'Archivist',
    titleBadge: 'Chronicle Scribes',
    cardImageUrl: '/assets/members/content/card-7.webp',
  },
  {
    id: 'content-10',
    team: 'content',
    name: 'Member Ten',
    role: 'Chronicle Writer',
    titleBadge: 'Chronicle Scribes',
    cardImageUrl: '/assets/members/content/card-8.webp',
  },
  {
    id: 'content-11',
    team: 'content',
    name: 'Member Eleven',
    role: 'Verse Crafter',
    titleBadge: 'Chronicle Scribes',
    cardImageUrl: '/assets/members/content/card-9.webp',
  },
  {
    id: 'content-12',
    team: 'content',
    name: 'Member Twelve',
    role: 'Tale Keeper',
    titleBadge: 'Chronicle Scribes',
    cardImageUrl: '/assets/members/content/card-10.webp',
  },
  {
    id: 'content-13',
    team: 'content',
    name: 'Member Thirteen',
    role: 'Scroll Editor',
    titleBadge: 'Chronicle Scribes',
    cardImageUrl: '/assets/members/content/card-11.webp',
  },
  {
    id: 'content-14',
    team: 'content',
    name: 'Member Fourteen',
    role: 'Lore Scribe',
    titleBadge: 'Chronicle Scribes',
    cardImageUrl: '/assets/members/content/card-12.webp',
  },
  {
    id: 'content-15',
    team: 'content',
    name: 'Member Fifteen',
    role: 'Chronicle Editor',
    titleBadge: 'Chronicle Scribes',
    cardImageUrl: '/assets/members/content/card-13.webp',
  },

  // PR (First 2 cards blank; 9 unique member cards in pt-3..pt-11)
  {
    id: 'pt-1',
    team: 'pt',
    name: 'Member One',
    role: 'PR Lead',
    titleBadge: 'Envoys & Heralds',
  },
  {
    id: 'pt-2',
    team: 'pt',
    name: 'Member Two',
    role: 'Outreach Envoy',
    titleBadge: 'Envoys & Heralds',
  },
  {
    id: 'pt-3',
    team: 'pt',
    name: 'Member Three',
    role: 'Publicity Coordinator',
    titleBadge: 'Envoys & Heralds',
    cardImageUrl: '/assets/members/pr/card-4.webp',
  },
  {
    id: 'pt-4',
    team: 'pt',
    name: 'Member Four',
    role: 'Campus Herald',
    titleBadge: 'Envoys & Heralds',
    cardImageUrl: '/assets/members/pr/card-5.webp',
  },
  {
    id: 'pt-5',
    team: 'pt',
    name: 'Member Five',
    role: 'Relations Envoy',
    titleBadge: 'Envoys & Heralds',
    cardImageUrl: '/assets/members/pr/card-6.webp',
  },
  {
    id: 'pt-6',
    team: 'pt',
    name: 'Member Six',
    role: 'Ambassador',
    titleBadge: 'Envoys & Heralds',
    cardImageUrl: '/assets/members/pr/card-7.webp',
  },
  {
    id: 'pt-7',
    team: 'pt',
    name: 'Member Seven',
    role: 'Media Liaison',
    titleBadge: 'Envoys & Heralds',
    cardImageUrl: '/assets/members/pr/card-8.webp',
  },
  {
    id: 'pt-8',
    team: 'pt',
    name: 'Member Eight',
    role: 'Guild Messenger',
    titleBadge: 'Envoys & Heralds',
    cardImageUrl: '/assets/members/pr/card-9.webp',
  },
  {
    id: 'pt-9',
    team: 'pt',
    name: 'Member Nine',
    role: 'Publicist',
    titleBadge: 'Envoys & Heralds',
    cardImageUrl: '/assets/members/pr/card-10.webp',
  },
  {
    id: 'pt-10',
    team: 'pt',
    name: 'Member Ten',
    role: 'PR Representative',
    titleBadge: 'Envoys & Heralds',
    cardImageUrl: '/assets/members/pr/card-11.webp',
  },
  {
    id: 'pt-11',
    team: 'pt',
    name: 'Member Eleven',
    role: 'Outreach Coordinator',
    titleBadge: 'Envoys & Heralds',
    cardImageUrl: '/assets/members/pr/card-12.webp',
  },

  // Management (1=blue-shirt card, 3-13=image (34)..(44) in order; member 2 removed)
  {
    id: 'management-1',
    team: 'management',
    name: 'Member One',
    role: 'Management Lead',
    titleBadge: 'Order Stewards',
    cardImageUrl: '/assets/members/management/card-1.webp',
  },
  {
    id: 'management-3',
    team: 'management',
    name: 'Member Two',
    role: 'Operations Keeper',
    titleBadge: 'Order Stewards',
    cardImageUrl: '/assets/members/management/card-3.webp',
  },
  {
    id: 'management-4',
    team: 'management',
    name: 'Member Three',
    role: 'Logistics Marshal',
    titleBadge: 'Order Stewards',
    cardImageUrl: '/assets/members/management/card-4.webp',
  },
  {
    id: 'management-5',
    team: 'management',
    name: 'Member Four',
    role: 'Stage Warden',
    titleBadge: 'Order Stewards',
    cardImageUrl: '/assets/members/management/card-5.webp',
  },
  {
    id: 'management-6',
    team: 'management',
    name: 'Member Five',
    role: 'Hospitality Steward',
    titleBadge: 'Order Stewards',
    cardImageUrl: '/assets/members/management/card-6.webp',
  },
  {
    id: 'management-7',
    team: 'management',
    name: 'Member Six',
    role: 'Schedule Keeper',
    titleBadge: 'Order Stewards',
    cardImageUrl: '/assets/members/management/card-7.webp',
  },
  {
    id: 'management-8',
    team: 'management',
    name: 'Member Seven',
    role: 'Venue Marshal',
    titleBadge: 'Order Stewards',
    cardImageUrl: '/assets/members/management/card-8.webp',
  },
  {
    id: 'management-9',
    team: 'management',
    name: 'Member Eight',
    role: 'Coordinator',
    titleBadge: 'Order Stewards',
    cardImageUrl: '/assets/members/management/card-9.webp',
  },
  {
    id: 'management-10',
    team: 'management',
    name: 'Member Nine',
    role: 'Event Coordinator',
    titleBadge: 'Order Stewards',
    cardImageUrl: '/assets/members/management/card-10.webp',
  },
  {
    id: 'management-11',
    team: 'management',
    name: 'Member Ten',
    role: 'Floor Steward',
    titleBadge: 'Order Stewards',
    cardImageUrl: '/assets/members/management/card-11.webp',
  },
  {
    id: 'management-12',
    team: 'management',
    name: 'Member Eleven',
    role: 'Logistics Aide',
    titleBadge: 'Order Stewards',
    cardImageUrl: '/assets/members/management/card-12.webp',
  },
  {
    id: 'management-13',
    team: 'management',
    name: 'Member Twelve',
    role: 'Operations Aide',
    titleBadge: 'Order Stewards',
    cardImageUrl: '/assets/members/management/card-13.webp',
  },

  // Technical (1=card-2.webp, 2=empty, 3=card-3.webp)
  {
    id: 'technical-1',
    team: 'technical',
    name: 'Member One',
    role: 'Technical Lead',
    titleBadge: 'Arcane Engineers',
    cardImageUrl: '/assets/members/technical/card-2.webp',
  },
  {
    id: 'technical-2',
    team: 'technical',
    name: 'Member Two',
    role: 'Web Architect',
    titleBadge: 'Arcane Engineers',
    cardImageUrl: '/assets/members/technical/card-1.webp'
  },
  {
    id: 'technical-3',
    team: 'technical',
    name: 'Member Three',
    role: 'Systems Crafter',
    titleBadge: 'Arcane Engineers',
    cardImageUrl: '/assets/members/technical/card-3.webp',
  },
  {
    id: 'technical-4',
    team: 'technical',
    name: 'Member Four',
    role: 'Stage & AV Tech',
    titleBadge: 'Arcane Engineers',
  },
  {
    id: 'technical-5',
    team: 'technical',
    name: 'Member Five',
    role: 'Sound Wizard',
    titleBadge: 'Arcane Engineers',
  },
  {
    id: 'technical-6',
    team: 'technical',
    name: 'Member Six',
    role: 'Lighting Artisan',
    titleBadge: 'Arcane Engineers',
  },
  {
    id: 'technical-7',
    team: 'technical',
    name: 'Member Seven',
    role: 'Frontend Spellcaster',
    titleBadge: 'Arcane Engineers',
  },
  {
    id: 'technical-8',
    team: 'technical',
    name: 'Member Eight',
    role: 'Backend Keeper',
    titleBadge: 'Arcane Engineers',
  },
  {
    id: 'technical-9',
    team: 'technical',
    name: 'Member Nine',
    role: 'Tech Support',
    titleBadge: 'Arcane Engineers',
  },

  // Media and Production (2-5=image (45)..(48) in order; member 1 removed)
  {
    id: 'photography-2',
    team: 'photography',
    name: 'Member One',
    role: 'Portrait Chronicler',
    titleBadge: 'Pensieve Lens',
    cardImageUrl: '/assets/members/media/card-2.webp',
  },
  {
    id: 'photography-3',
    team: 'photography',
    name: 'Member Two',
    role: 'Event Cinematographer',
    titleBadge: 'Pensieve Lens',
    cardImageUrl: '/assets/members/media/card-3.webp',
  },
  {
    id: 'photography-4',
    team: 'photography',
    name: 'Member Three',
    role: 'Visual Editor',
    titleBadge: 'Pensieve Lens',
    cardImageUrl: '/assets/members/media/card-4.webp',
  },
  {
    id: 'photography-5',
    team: 'photography',
    name: 'Member Four',
    role: 'Reel Director',
    titleBadge: 'Pensieve Lens',
    cardImageUrl: '/assets/members/media/card-5.webp',
  },
  {
    id: 'photography-6',
    team: 'photography',
    name: 'Member Five',
    role: 'Candid Seeker',
    titleBadge: 'Pensieve Lens',
  },
  {
    id: 'photography-7',
    team: 'photography',
    name: 'Member Six',
    role: 'Stage Lens',
    titleBadge: 'Pensieve Lens',
  },
  {
    id: 'photography-8',
    team: 'photography',
    name: 'Member Seven',
    role: 'Color Grader',
    titleBadge: 'Pensieve Lens',
  },
  {
    id: 'photography-9',
    team: 'photography',
    name: 'Member Eight',
    role: 'Archive Photographer',
    titleBadge: 'Pensieve Lens',
  },

  // Social Media (2 members)
  {
    id: 'social-1',
    team: 'social-media',
    name: 'Member One',
    role: 'Social Media Lead',
    titleBadge: 'Owl Post',
    cardImageUrl: '/assets/members/social-media/card-1.webp',
  },
  {
    id: 'social-2',
    team: 'social-media',
    name: 'Member Two',
    role: 'Reel Conjurer',
    titleBadge: 'Owl Post',
    cardImageUrl: '/assets/members/social-media/card-2.webp',
  },
];
