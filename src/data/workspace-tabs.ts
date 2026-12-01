// Board workspace "How it works": the six tabs, with Member and Liaison checklists (approved copy).
// `id` is the tab's anchor on /board-workspace and matches the Product menu (src/data/product-nav.ts).
import type { IconName } from './icons';

export interface WorkspaceTab {
  id: string;
  label: string;
  icon: IconName;
  title: string;
  text: string;
  member: string[];
  liaison: string[];
}

export const workspaceTabs: WorkspaceTab[] = [
  {
    id: 'meetings',
    label: 'Meetings',
    icon: 'calendar',
    title: 'Walk into every meeting prepared',
    text: "Each board's meetings live in their own space, with the agenda and materials attached.",
    member: [
      'See the next meeting, its agenda and materials in one place',
      'Mark materials as reviewed',
      'Confirm whether they will attend',
    ],
    liaison: [
      'Post the agenda and materials',
      'See who is attending and whether there will be a quorum',
      'Keep the attendance record afterward',
    ],
  },
  {
    id: 'documents',
    label: 'Documents',
    icon: 'folder',
    title: 'Every board document, where the board can find it',
    text: 'Bylaws, minutes, reports and reference material in one library that stays with the board.',
    member: [
      'Find any board document from a phone or computer',
      'Keep their own notes and files in My files',
    ],
    liaison: [
      'Share documents with the whole board, organized by meeting or topic',
      'See which new documents members have not opened yet',
    ],
  },
  {
    id: 'messages',
    label: 'Messages',
    icon: 'message',
    title: 'Board communication that stays within the rules',
    text: 'Announcements reach the whole board, and replies stay private.',
    member: [
      'Read announcements and reply privately',
      'Message another member or the liaison one to one',
    ],
    liaison: [
      'Send announcements to the whole board and see who has read them',
      'Message members directly',
    ],
  },
  {
    id: 'tasks',
    label: 'Tasks',
    icon: 'tasks',
    title: 'Clear assignments between meetings',
    text: 'Follow-ups from meetings become tasks with due dates.',
    member: [
      'See the tasks assigned to them and add their own reminders',
      'Mark tasks done as they go',
    ],
    liaison: [
      'Assign tasks to members with a due date and priority',
      'See what is overdue across the board',
    ],
  },
  {
    id: 'onboarding',
    label: 'Onboarding',
    icon: 'checkSquare',
    title: 'New members ready by their first meeting',
    text: 'Each new member gets an orientation path for their board.',
    member: [
      'Work through guides, videos and quizzes at their own pace',
      'See their own progress',
    ],
    liaison: [
      "Add board-specific steps to the city's path",
      'See who has finished and who is behind',
    ],
  },
  {
    id: 'board-info',
    label: 'Board info',
    icon: 'info',
    title: 'Everything about the board in one place',
    text: 'Who serves on it, what it is responsible for, and when it meets.',
    member: [
      'See who serves on the board, their roles and when their terms end',
      "Find the board's purpose, bylaws and meeting schedule",
    ],
    liaison: [
      "Keep the board's details and meeting schedule current",
      'Members always see the same, up-to-date information',
    ],
  },
];
