// Every FAQ on the site, written once. Each page shows its own group (src/components/Faq.astro),
// and /faq shows all five as tabs, so changing an answer here changes it in both places.
//   general          the homepage
//   board-workspace  /board-workspace
//   administration   /administration
//   appointments     /appointments
//   using-golocal    /support
// `id` is the group's tab on /faq (/faq#administration). The branding answer is one object, used
// by both General and Administration.
export interface FaqItem { q: string; a: string }
export interface FaqGroup { id: string; label: string; items: FaqItem[] }

const branding: FaqItem = {
  q: "Can it carry our city's branding?",
  a: "Yes. Your workspace and public board pages carry your city's name, colors and logo, run at your own web address, and send email in your city's name. GoLocal's name does not appear.",
};

export const faqGroups: FaqGroup[] = [
  {
    id: 'general',
    label: 'General',
    items: [
      {
        q: 'What is GoLocal?',
        a: 'GoLocal is a board management and compliance workspace that brings onboarding, documents, and communication into one place. It replaces fragmented email chains and personal drives with a secure center designed specifically for how local government operates. The result is less busywork for clerks and liaisons, a simpler workspace for volunteers, and protected institutional knowledge for the jurisdiction.',
      },
      {
        q: 'What types of boards and committees does it support?',
        a: 'GoLocal manages any appointed advisory, regulatory, or oversight body across a jurisdiction, including planning commissions, housing authorities, zoning boards, and ethics committees. It works whether you are running a single board or overseeing dozens of committees across a city or county.',
      },
      {
        q: 'How does GoLocal handle Open Meetings Law and FOIA compliance?',
        a: 'Compliance is built into how GoLocal works. Because staff send announcements and members reply privately, no reply-all thread forms on the platform, and giving members a sanctioned channel reduces the pull toward the group texts and email chains that create accidental serial meetings. Members can message each other one to one, but there are no group conversations, so a quorum cannot deliberate in a single thread. The result is an organized, auditable record of official communication that cuts the time it takes to search for and produce records under a FOIA request.',
      },
      {
        q: 'What makes the appointee onboarding module different?',
        a: 'GoLocal includes a customizable onboarding builder. Staff can build structured orientation paths using built-in content types, including documents, training videos, and custom quizzes. That lets you handle city-wide ethics compliance alongside board-specific training, and track completion in real time so members arrive at their first meeting prepared.',
      },
      {
        q: 'What happens when a new board member joins?',
        a: 'When a member is appointed, the staff liaison invites them using their preferred email address, and GoLocal handles the welcome from there. It walks the new member through a short tour and opens your custom onboarding module, and the liaison or board chair can add a personal welcome message right in the app. The new member arrives ready to serve, without a chain of manual setup emails.',
      },
      {
        q: 'Do board members have to log in from a computer every time?',
        a: "No. GoLocal is mobile first, so members are not tied to a desktop. Most board members are working professionals serving on evenings and weekends, so they can review meeting packets, track their tasks, and pull up the bylaws right from a phone or tablet. The board's business stays organized and separate from their personal email and files.",
      },
      {
        q: 'Who owns our data?',
        a: 'Your jurisdiction owns its data. The institutional knowledge a board builds stays with the jurisdiction even after members leave, and we will walk your team and your attorney through exactly how data is handled. Clerks can export reports on boards, members, seats and meetings at any time, and we will provide a full export whenever you ask.',
      },
      branding,
      {
        q: 'How does implementation work for our jurisdiction?',
        a: 'Implementation takes no technical heavy lifting from your team. We handle the initial setup, importing your active rosters, boards, and historical reference documents into the platform. We train your staff liaisons and clerks directly, so your administration starts saving hours on meeting prep right away.',
      },
    ],
  },
  {
    id: 'board-workspace',
    label: 'Board workspace',
    items: [
      { q: 'Does it work on phones?', a: 'Yes. Members can do everything from a phone: open materials, confirm attendance, reply to messages and work through onboarding.' },
      { q: 'Can members message each other?', a: 'Yes, one to one. There are no group conversations, so a quorum cannot deliberate in a single thread, and announcements from the liaison reach everyone while replies stay private.' },
      { q: 'How much training do members need?', a: 'Very little. Each member gets a short tour on first sign-in, and their onboarding path walks them through the rest.' },
    ],
  },
  {
    id: 'administration',
    label: 'Administration',
    items: [
      branding,
      { q: 'Can we set our own rules?', a: 'Yes. Attendance, quorum, remote participation and term rules are set for your jurisdiction, and each board follows them.' },
      { q: 'Who can see what?', a: "Clerks see every board. Liaisons see their own board. Members see their board and their own records, and never other members' records." },
      { q: 'How do we get our boards and members in?', a: 'We do it with you. Send us your current rosters, boards and reference documents, and we set them up before your staff and members sign in.' },
    ],
  },
  {
    id: 'appointments',
    label: 'Appointments',
    items: [
      { q: 'Can we use our own application questions?', a: 'Yes. You build the form for your jurisdiction, with your own questions and the requirements each seat calls for, such as residency or district.' },
      { q: 'Can residents still apply on paper?', a: 'Yes. You can share the form as a PDF, upload a completed application, or enter one by hand, and it joins the same list as online applications.' },
      { q: 'Does this replace our current boards page?', a: "It can. Public board pages can replace your current listing, or sit alongside it with a link from your city's website." },
      { q: 'How is the appointment decision recorded?', a: 'Your council or appointing authority votes as it always does. Once the decision is made, you record it in GoLocal, and the new member is assigned to the seat with their term dates.' },
    ],
  },
  {
    id: 'using-golocal',
    label: 'Using GoLocal',
    items: [
      { q: 'Can members use GoLocal on their phone?', a: "Yes. It works in the phone's web browser, with nothing to install." },
      { q: 'Who should members contact first?', a: 'Their staff liaison, for anything about the board itself. For anything about using GoLocal, email us.' },
      { q: 'Where do I sign in?', a: "At your city's own GoLocal address, which is in your invitation email. If you can't find it, ask your staff liaison or email us." },
      { q: 'How do we get more training?', a: "Email us with who needs it and when. We'll set up a session for your staff or your members." },
      { q: 'How do we get a copy of our data?', a: "Your jurisdiction owns its data. Clerks can export reports on boards, members, seats and meetings themselves. For a full export, email us and we'll send it." },
      { q: 'How do I report a security concern?', a: 'Email support@golocal.org with "Security" in the subject line. Security reports are handled first.' },
    ],
  },
];

export const faqGroup = (id: string) => faqGroups.find((g) => g.id === id)!;
/** The link to a group's tab on /faq. */
export const faqHref = (id: string) => `/faq#${id}`;
