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
}

export const MEMBER_TEAMS: MemberTeamTab[] = [
  { id: 'design', label: 'Design' },
  { id: 'content', label: 'Content' },
  { id: 'pt', label: 'PT' },
  { id: 'management', label: 'Management' },
  { id: 'technical', label: 'Technical' },
  { id: 'photography', label: 'Photography' },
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
  // Design
  {
    id: 'design-1',
    team: 'design',
    name: 'Member One',
    role: 'Design Lead',
    titleBadge: 'Design Guild',
    photoUrl: '/assets/design-placeholder-portrait.jpg',
  },
  {
    id: 'design-2',
    team: 'design',
    name: 'Member Two',
    role: 'Visual Alchemist',
    titleBadge: 'Design Guild',
    photoUrl: '/assets/design-placeholder-portrait.jpg',
  },
  {
    id: 'design-3',
    team: 'design',
    name: 'Member Three',
    role: 'Illustrator',
    titleBadge: 'Design Guild',
    photoUrl: '/assets/design-placeholder-portrait.jpg',
  },
  {
    id: 'design-4',
    team: 'design',
    name: 'Member Four',
    role: 'Layout Artisan',
    titleBadge: 'Design Guild',
    photoUrl: '/assets/design-placeholder-portrait.jpg',
  },
  {
    id: 'design-5',
    team: 'design',
    name: 'Member Five',
    role: 'Motion Crafter',
    titleBadge: 'Design Guild',
    photoUrl: '/assets/design-placeholder-portrait.jpg',
  },
  {
    id: 'design-6',
    team: 'design',
    name: 'Member Six',
    role: 'Calligrapher',
    titleBadge: 'Design Guild',
    photoUrl: '/assets/design-placeholder-portrait.jpg',
  },
  {
    id: 'design-7',
    team: 'design',
    name: 'Member Seven',
    role: 'Crest Crafter',
    titleBadge: 'Design Guild',
    photoUrl: '/assets/design-placeholder-portrait.jpg',
  },
  {
    id: 'design-8',
    team: 'design',
    name: 'Member Eight',
    role: 'Colorist',
    titleBadge: 'Design Guild',
    photoUrl: '/assets/design-placeholder-portrait.jpg',
  },
  {
    id: 'design-9',
    team: 'design',
    name: 'Member Nine',
    role: 'Print Designer',
    titleBadge: 'Design Guild',
    photoUrl: '/assets/design-placeholder-portrait.jpg',
  },

  // Content
  {
    id: 'content-1',
    team: 'content',
    name: 'Member One',
    role: 'Content Lead',
    titleBadge: 'Chronicle Scribes',
  },
  {
    id: 'content-2',
    team: 'content',
    name: 'Member Two',
    role: 'Editorial Scribe',
    titleBadge: 'Chronicle Scribes',
  },
  {
    id: 'content-3',
    team: 'content',
    name: 'Member Three',
    role: 'Lore Weaver',
    titleBadge: 'Chronicle Scribes',
  },
  {
    id: 'content-4',
    team: 'content',
    name: 'Member Four',
    role: 'Copywriter',
    titleBadge: 'Chronicle Scribes',
  },
  {
    id: 'content-5',
    team: 'content',
    name: 'Member Five',
    role: 'Proofreader',
    titleBadge: 'Chronicle Scribes',
  },
  {
    id: 'content-6',
    team: 'content',
    name: 'Member Six',
    role: 'Script Scribe',
    titleBadge: 'Chronicle Scribes',
  },
  {
    id: 'content-7',
    team: 'content',
    name: 'Member Seven',
    role: 'Poetry Keeper',
    titleBadge: 'Chronicle Scribes',
  },
  {
    id: 'content-8',
    team: 'content',
    name: 'Member Eight',
    role: 'Story Editor',
    titleBadge: 'Chronicle Scribes',
  },
  {
    id: 'content-9',
    team: 'content',
    name: 'Member Nine',
    role: 'Archivist',
    titleBadge: 'Chronicle Scribes',
  },

  // PT
  {
    id: 'pt-1',
    team: 'pt',
    name: 'Member One',
    role: 'PT Lead',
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
  },
  {
    id: 'pt-4',
    team: 'pt',
    name: 'Member Four',
    role: 'Campus Herald',
    titleBadge: 'Envoys & Heralds',
  },
  {
    id: 'pt-5',
    team: 'pt',
    name: 'Member Five',
    role: 'Relations Envoy',
    titleBadge: 'Envoys & Heralds',
  },
  {
    id: 'pt-6',
    team: 'pt',
    name: 'Member Six',
    role: 'Ambassador',
    titleBadge: 'Envoys & Heralds',
  },
  {
    id: 'pt-7',
    team: 'pt',
    name: 'Member Seven',
    role: 'Media Liaison',
    titleBadge: 'Envoys & Heralds',
  },
  {
    id: 'pt-8',
    team: 'pt',
    name: 'Member Eight',
    role: 'Guild Messenger',
    titleBadge: 'Envoys & Heralds',
  },
  {
    id: 'pt-9',
    team: 'pt',
    name: 'Member Nine',
    role: 'Publicist',
    titleBadge: 'Envoys & Heralds',
  },

  // Management
  {
    id: 'management-1',
    team: 'management',
    name: 'Member One',
    role: 'Management Lead',
    titleBadge: 'Order Stewards',
  },
  {
    id: 'management-2',
    team: 'management',
    name: 'Member Two',
    role: 'Event Steward',
    titleBadge: 'Order Stewards',
  },
  {
    id: 'management-3',
    team: 'management',
    name: 'Member Three',
    role: 'Operations Keeper',
    titleBadge: 'Order Stewards',
  },
  {
    id: 'management-4',
    team: 'management',
    name: 'Member Four',
    role: 'Logistics Marshal',
    titleBadge: 'Order Stewards',
  },
  {
    id: 'management-5',
    team: 'management',
    name: 'Member Five',
    role: 'Stage Warden',
    titleBadge: 'Order Stewards',
  },
  {
    id: 'management-6',
    team: 'management',
    name: 'Member Six',
    role: 'Hospitality Steward',
    titleBadge: 'Order Stewards',
  },
  {
    id: 'management-7',
    team: 'management',
    name: 'Member Seven',
    role: 'Schedule Keeper',
    titleBadge: 'Order Stewards',
  },
  {
    id: 'management-8',
    team: 'management',
    name: 'Member Eight',
    role: 'Venue Marshal',
    titleBadge: 'Order Stewards',
  },
  {
    id: 'management-9',
    team: 'management',
    name: 'Member Nine',
    role: 'Coordinator',
    titleBadge: 'Order Stewards',
  },

  // Technical
  {
    id: 'technical-1',
    team: 'technical',
    name: 'Member One',
    role: 'Technical Lead',
    titleBadge: 'Arcane Engineers',
  },
  {
    id: 'technical-2',
    team: 'technical',
    name: 'Member Two',
    role: 'Web Architect',
    titleBadge: 'Arcane Engineers',
  },
  {
    id: 'technical-3',
    team: 'technical',
    name: 'Member Three',
    role: 'Systems Crafter',
    titleBadge: 'Arcane Engineers',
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

  // Photography
  {
    id: 'photography-1',
    team: 'photography',
    name: 'Member One',
    role: 'Photography Lead',
    titleBadge: 'Pensieve Lens',
  },
  {
    id: 'photography-2',
    team: 'photography',
    name: 'Member Two',
    role: 'Portrait Chronicler',
    titleBadge: 'Pensieve Lens',
  },
  {
    id: 'photography-3',
    team: 'photography',
    name: 'Member Three',
    role: 'Event Cinematographer',
    titleBadge: 'Pensieve Lens',
  },
  {
    id: 'photography-4',
    team: 'photography',
    name: 'Member Four',
    role: 'Visual Editor',
    titleBadge: 'Pensieve Lens',
  },
  {
    id: 'photography-5',
    team: 'photography',
    name: 'Member Five',
    role: 'Reel Director',
    titleBadge: 'Pensieve Lens',
  },
  {
    id: 'photography-6',
    team: 'photography',
    name: 'Member Six',
    role: 'Candid Seeker',
    titleBadge: 'Pensieve Lens',
  },
  {
    id: 'photography-7',
    team: 'photography',
    name: 'Member Seven',
    role: 'Stage Lens',
    titleBadge: 'Pensieve Lens',
  },
  {
    id: 'photography-8',
    team: 'photography',
    name: 'Member Eight',
    role: 'Color Grader',
    titleBadge: 'Pensieve Lens',
  },
  {
    id: 'photography-9',
    team: 'photography',
    name: 'Member Nine',
    role: 'Archive Photographer',
    titleBadge: 'Pensieve Lens',
  },

  // Social Media
  {
    id: 'social-1',
    team: 'social-media',
    name: 'Member One',
    role: 'Social Media Lead',
    titleBadge: 'Owl Post',
  },
  {
    id: 'social-2',
    team: 'social-media',
    name: 'Member Two',
    role: 'Reel Conjurer',
    titleBadge: 'Owl Post',
  },
  {
    id: 'social-3',
    team: 'social-media',
    name: 'Member Three',
    role: 'Community Keeper',
    titleBadge: 'Owl Post',
  },
  {
    id: 'social-4',
    team: 'social-media',
    name: 'Member Four',
    role: 'Digital Strategist',
    titleBadge: 'Owl Post',
  },
  {
    id: 'social-5',
    team: 'social-media',
    name: 'Member Five',
    role: 'Story Herald',
    titleBadge: 'Owl Post',
  },
  {
    id: 'social-6',
    team: 'social-media',
    name: 'Member Six',
    role: 'Engagement Owl',
    titleBadge: 'Owl Post',
  },
  {
    id: 'social-7',
    team: 'social-media',
    name: 'Member Seven',
    role: 'Trend Seeker',
    titleBadge: 'Owl Post',
  },
  {
    id: 'social-8',
    team: 'social-media',
    name: 'Member Eight',
    role: 'Caption Scribe',
    titleBadge: 'Owl Post',
  },
  {
    id: 'social-9',
    team: 'social-media',
    name: 'Member Nine',
    role: 'Broadcast Herald',
    titleBadge: 'Owl Post',
  },
];
