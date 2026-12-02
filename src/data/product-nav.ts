// The three product pages and their sections. Used by the Product menu (desktop dropdown and
// the phone menu groups) in SiteHeader, the footer's Product column, and the section anchors
// on each page. Each item's `id` is its section id on that page (/administration#records).
import type { IconName } from './icons';

export interface NavItem { label: string; id: string; icon: IconName }
export interface Product {
  name: string;
  href: string;
  tagline: string;
  /** Icon squares: navy tint with navy icons, coral tint with --coral-deep icons, or teal tint with --teal icons. */
  tone: 'navy' | 'coral' | 'teal';
  /** The page's own icon (homepage platform cards; the menu uses only the item icons). */
  icon: IconName;
  items: NavItem[];
}

export const products: Product[] = [
  {
    name: 'Board workspace',
    href: '/board-workspace',
    tagline: 'Where boards do their work',
    tone: 'teal',
    icon: 'layout',
    items: [
      { label: 'Meetings', id: 'meetings', icon: 'calendar' },
      { label: 'Documents', id: 'documents', icon: 'folder' },
      { label: 'Messages', id: 'messages', icon: 'message' },
      { label: 'Tasks', id: 'tasks', icon: 'tasks' },
      { label: 'Onboarding', id: 'onboarding', icon: 'checkSquare' },
      { label: 'Board info', id: 'board-info', icon: 'info' },
    ],
  },
  {
    name: 'Administration',
    href: '/administration',
    tagline: 'Run every board in the city',
    tone: 'navy',
    icon: 'building',
    items: [
      { label: 'Oversight and search', id: 'oversight-and-search', icon: 'chart' },
      { label: 'Boards, seats and terms', id: 'boards-seats-and-terms', icon: 'users' },
      { label: 'Records', id: 'records', icon: 'fileCheck' },
      { label: 'Office mail', id: 'office-mail', icon: 'mail' },
      { label: 'Training and library', id: 'training-and-library', icon: 'book' },
      { label: 'Surveys', id: 'surveys', icon: 'pen' },
    ],
  },
  {
    name: 'Appointments',
    href: '/appointments',
    tagline: 'Fill your seats',
    tone: 'coral',
    icon: 'clipboard',
    items: [
      { label: 'Public board pages', id: 'public-board-pages', icon: 'globe' },
      { label: 'Online applications', id: 'online-applications', icon: 'clipboard' },
      { label: 'Applicant tracking', id: 'applicant-tracking', icon: 'list' },
      { label: 'Appointment and onboarding', id: 'appointment-and-onboarding', icon: 'userCheck' },
    ],
  },
];

export const productByHref = (href: string) => products.find((p) => p.href === href)!;
