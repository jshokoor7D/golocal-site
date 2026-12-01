// Homepage FAQ, rendered by src/components/Faq.astro. The branding answer is also used word for
// word on /administration.
export const homeFaq = [
  {
    "q": "What is GoLocal?",
    "a": "GoLocal is a board management and compliance workspace that brings onboarding, documents, and communication into one place. It replaces fragmented email chains and personal drives with a secure center designed specifically for how local government operates. The result is less busywork for clerks and liaisons, a simpler workspace for volunteers, and protected institutional knowledge for the jurisdiction."
  },
  {
    "q": "What types of boards and committees does it support?",
    "a": "GoLocal manages any appointed advisory, regulatory, or oversight body across a jurisdiction, including planning commissions, housing authorities, zoning boards, and ethics committees. It works whether you are running a single board or overseeing dozens of committees across a city or county."
  },
  {
    "q": "How does GoLocal handle Open Meetings Law and FOIA compliance?",
    "a": "Compliance is built into how GoLocal works. Because staff send announcements and members reply privately, no reply-all thread forms on the platform, and giving members a sanctioned channel reduces the pull toward the group texts and email chains that create accidental serial meetings. Members can message each other one to one, but there are no group conversations, so a quorum cannot deliberate in a single thread. The result is an organized, auditable record of official communication that cuts the time it takes to search for and produce records under a FOIA request."
  },
  {
    "q": "What makes the appointee onboarding module different?",
    "a": "GoLocal includes a customizable onboarding builder. Staff can build structured orientation paths using built-in content types, including documents, training videos, and custom quizzes. That lets you handle city-wide ethics compliance alongside board-specific training, and track completion in real time so members arrive at their first meeting prepared."
  },
  {
    "q": "What happens when a new board member joins?",
    "a": "When a member is appointed, the staff liaison invites them using their preferred email address, and GoLocal handles the welcome from there. It walks the new member through a short tour and opens your custom onboarding module, and the liaison or board chair can add a personal welcome message right in the app. The new member arrives ready to serve, without a chain of manual setup emails."
  },
  {
    "q": "Do board members have to log in from a computer every time?",
    "a": "No. GoLocal is mobile first, so members are not tied to a desktop. Most board members are working professionals serving on evenings and weekends, so they can review meeting packets, track their tasks, and pull up the bylaws right from a phone or tablet. The board's business stays organized and separate from their personal email and files."
  },
  {
    "q": "Who owns our data?",
    "a": "Your jurisdiction owns its data. The institutional knowledge a board builds stays with the jurisdiction even after members leave, and we will walk your team and your attorney through exactly how data is handled and how you can export it whenever you want."
  },
  {
    "q": "Can it carry our city's branding?",
    "a": "Yes. Your workspace and public board pages carry your city's name, colors and logo, run at your own web address, and send email in your city's name. GoLocal's name does not appear."
  },
  {
    "q": "How does implementation work for our jurisdiction?",
    "a": "Implementation takes no technical heavy lifting from your team. We handle the initial setup, importing your active rosters, boards, and historical reference documents into the platform. We train your staff liaisons and clerks directly, so your administration starts saving hours on meeting prep right away."
  }
];

export const brandingFaq = homeFaq.find((f) => f.q === "Can it carry our city's branding?")!;
