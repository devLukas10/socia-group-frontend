export type Platform = "Whatsapp" | "Telegram" | "Discord" | "Facebook";

export type Category =
  | "Tecnologia & Dev"
  | "Negócios & Marketing"
  | "Design & UI/UX"
  | "Games & eSports"
  | "Finanças & Investimentos"
  | "Estudos & Idiomas";

export interface AuthorProfile {
  id: string;
  name: string;
  handle: string;
  role: string;
  bio: string;
  avatarBg: string;
  initials: string;
  groupsCreated: number;
  totalMembers: string;
  verified: boolean;
}

export interface GroupComment {
  id: string;
  author: string;
  initials: string;
  text: string;
  createdAt: string;
  rating: number;
}

export interface SocialGroup {
  id: string | number;
  name: string;
  platform: Platform;
  category: any;
  description: string;
  fullDescription: string;
  rules: string[];
  views: number;
  emoji: any;
  colorBg: string;
  link: string;
  saved: boolean;
  membersCount: string;
  inviteUrl: string;
  createdAt: string | number;
  featured?: boolean;
  iconBg: string;
  iconText: string;
  author: any;
  comments: any[];
}
