// Industry landing pages: /testimonial-software-for-<slug>/
// Each entry is written for that audience. Example stories are illustrations and are labelled as examples on the page.

export interface Industry {
  slug: string;
  name: string;          // used in menus, e.g. "Coaches"
  emoji: string;
  title: string;         // <title>, max ~60 chars
  description: string;   // meta description, 120–160 chars
  kicker: string;        // keyword line above the H1
  h1: string;            // may contain <em>
  sub: string;
  pains: { t: string; p: string }[];
  uses: { t: string; p: string }[];
  questions: string[];
  example: { label: string; headline: string; before: string; changed: string; result: string; quote: string };
  faqs: { q: string; a: string }[];
}

export const industries: Industry[] = [
  {
    slug: 'consultants',
    name: 'Consultants',
    emoji: '🧭',
    title: 'Testimonial Software for Consultants | ClientTales',
    description: 'Collect client testimonials and case studies as a consultant. Turn private praise from WhatsApp and calls into proof on your website and LinkedIn.',
    kicker: 'Testimonial software for consultants',
    h1: 'Your best praise is <em>stuck in private chats</em>',
    sub: 'Clients tell you the engagement changed their business, then the message disappears into WhatsApp. ClientTales turns that praise into consultant testimonials and case studies that new clients can actually see.',
    pains: [
      { t: 'Confidential work is hard to show', p: 'You can\'t share client decks, so prospects never see what you actually achieved.' },
      { t: 'Senior clients are busy', p: 'A CEO will happily say "you were brilliant" on a call, but won\'t write three paragraphs.' },
      { t: 'Referrals don\'t scale', p: 'Word of mouth works until you want to grow beyond your existing network.' },
    ],
    uses: [
      { t: 'Approval-first case studies', p: 'Clients approve every word, and you can hide company names or show only their role and industry.' },
      { t: 'Voice notes for busy leaders', p: 'A 60-second voice note from a director becomes a clean, quotable story.' },
      { t: 'LinkedIn-ready proof', p: 'Turn a story into an image card and post it where your next client is scrolling.' },
      { t: 'A proposal library', p: 'Tag stories by industry and outcome, then drop the right three into every proposal.' },
    ],
    questions: [
      'What problem were you facing before we started the engagement?',
      'What did we recommend, and what changed after you acted on it?',
      'What would you tell another leader considering working with us?',
    ],
    example: { label: 'Example story · Operations consulting', headline: '"We cut our month-end close from 9 days to 4"', before: 'Finance closed the books in 9 days, with constant late nights.', changed: 'A redesigned close process and clear owners for each step.', result: 'Month-end close now takes 4 days.', quote: 'They found problems we had stopped noticing.' },
    faqs: [
      { q: 'Can clients stay anonymous?', a: 'Yes. You can show a client\'s role and industry instead of their name and company, and they approve exactly what is published.' },
      { q: 'How do I collect testimonials from senior executives?', a: 'Send a WhatsApp link with three short questions and offer a voice note option. Most leaders respond faster to a 2-minute voice note than to a written request.' },
      { q: 'Can I use the stories in proposals?', a: 'Yes. Export any story as a one-page PDF or image, or link to your hosted Client Stories page.' },
      { q: 'Is there a free plan for solo consultants?', a: 'Yes. The free plan includes 10 stories and one widget. Starter is ₹799 a month for unlimited text stories.' },
    ],
  },
  {
    slug: 'coaches',
    name: 'Coaches',
    emoji: '🌱',
    title: 'Testimonial Software for Coaches | ClientTales',
    description: 'Collect client transformation stories as a coach. Video and voice testimonials, before-and-after stories and a Wall of Love for your coaching website.',
    kicker: 'Testimonial software for coaches',
    h1: 'Show the <em>transformation</em>, not just the praise',
    sub: 'People buy coaching when they see someone like them change. ClientTales helps coaches collect before-and-after stories in clients\' own voices, on video, voice notes or text.',
    pains: [
      { t: '"Great coach!" doesn\'t sell', p: 'Short compliments don\'t show the journey a new client is hoping for.' },
      { t: 'Results are personal', p: 'Clients may feel shy sharing on camera or using their full name.' },
      { t: 'The best moment passes', p: 'The breakthrough happens mid-programme, and by the end the excitement has faded.' },
    ],
    uses: [
      { t: 'Milestone requests', p: 'Ask for a story right after a breakthrough session, while the feeling is fresh.' },
      { t: 'Video and voice notes', p: 'Clients record on their phone in a minute. No app, no login.' },
      { t: 'First-name-only stories', p: 'Let clients share with a first name or initials if they prefer privacy.' },
      { t: 'Wall of Love for your sales page', p: 'Put real transformations right next to your "Book a call" button.' },
    ],
    questions: [
      'Where were you before we started working together?',
      'Was there a moment when something clicked for you?',
      'What is different in your life or work now?',
    ],
    example: { label: 'Example story · Career coaching', headline: '"I finally negotiated the salary I deserved"', before: 'Stuck in the same role for four years and nervous about interviews.', changed: 'Eight sessions on positioning, stories and negotiation.', result: 'A new role with a 35% higher salary.', quote: 'I walked into the interview knowing exactly what to say.' },
    faqs: [
      { q: 'What makes a good coaching testimonial?', a: 'A clear before, a turning point and a specific result. Our guided questions are designed to draw out all three.' },
      { q: 'Can clients record a video testimonial on their phone?', a: 'Yes. They open your link and record in the browser. Growth and higher plans include unlimited video and voice notes.' },
      { q: 'Can I show stories on my Kajabi, WordPress or Wix site?', a: 'Yes. Copy one line of embed code into any website builder.' },
      { q: 'Do I need client permission?', a: 'Yes, and it\'s built in. Clients approve their story before it is published and can remove it any time.' },
    ],
  },
  {
    slug: 'clinics',
    name: 'Clinics & wellness',
    emoji: '🏥',
    title: 'Patient Review Software for Clinics | ClientTales',
    description: 'Collect patient reviews and testimonials for clinics, dental and wellness centres with a QR code or WhatsApp link after every visit. Consent built in.',
    kicker: 'Review and testimonial software for clinics',
    h1: 'More 5-star reviews, <em>with less asking</em>',
    sub: 'Happy patients rarely leave reviews unless you ask at the right moment. ClientTales lets clinics, dental practices and wellness centres collect patient reviews with a QR code at reception or a WhatsApp link after each visit.',
    pains: [
      { t: 'Reviews come from unhappy patients', p: 'Satisfied patients go home happy and quiet, so your rating doesn\'t reflect your care.' },
      { t: 'Staff are too busy to ask', p: 'Front desks have no time to chase reviews between appointments.' },
      { t: 'Privacy matters', p: 'Patients must be comfortable with exactly what is shared, and how.' },
    ],
    uses: [
      { t: 'QR code at reception', p: 'Patients scan, rate and leave a comment in under a minute.' },
      { t: 'WhatsApp after the visit', p: 'Send a polite link the same evening, when the experience is fresh.' },
      { t: 'Private feedback first', p: 'An NPS question sends lower scores to you privately so you can follow up.' },
      { t: 'Rating badge on your website', p: 'Show your average rating where new patients book appointments.' },
    ],
    questions: [
      'How did you feel before your visit?',
      'How did our team make you feel during your appointment?',
      'Would you recommend us to friends and family? Why?',
    ],
    example: { label: 'Example review · Dental clinic', headline: '"The calmest dental visit I\'ve ever had"', before: 'Very anxious about dental treatment after a bad past experience.', changed: 'The team explained every step and checked in throughout.', result: 'Treatment finished with no stress, and the next visit is already booked.', quote: 'I didn\'t know a dentist could feel this relaxed.' },
    faqs: [
      { q: 'Is it suitable for healthcare providers?', a: 'Yes, for experience feedback. Ask about the visit and care experience, and avoid collecting medical details. Patients approve their story and can remove it at any time.' },
      { q: 'Can patients stay anonymous?', a: 'Yes. Patients can share with a first name or initials only.' },
      { q: 'Can I collect Google reviews too?', a: 'You can import existing Google reviews and point happy patients to your Google profile after they share feedback.' },
      { q: 'How do I put a QR code at reception?', a: 'Every collection page has a QR code you can download and print on a standee or card.' },
    ],
  },
  {
    slug: 'real-estate',
    name: 'Real estate',
    emoji: '🏠',
    title: 'Testimonial Software for Real Estate | ClientTales',
    description: 'Collect buyer and tenant testimonials for real estate agents, brokers and builders. Video stories from happy families that build trust for the next buyer.',
    kicker: 'Testimonial software for real estate',
    h1: 'The next buyer trusts <em>the last family</em>',
    sub: 'Buying a home is a big, nervous decision. Real stories from families you\'ve helped, on video, in their own words, reassure buyers more than any brochure. ClientTales makes those stories easy to collect and show.',
    pains: [
      { t: 'High-value, low-trust market', p: 'Buyers worry about delays, hidden costs and promises that aren\'t kept.' },
      { t: 'One-time customers', p: 'Once keys are handed over, buyers move on and are hard to reach.' },
      { t: 'Generic listings', p: 'Every project page looks the same without real resident voices.' },
    ],
    uses: [
      { t: 'Ask at key handover', p: 'Send a WhatsApp link on possession day, the happiest moment of the journey.' },
      { t: 'Family video stories', p: 'Short phone videos of new homeowners are your most persuasive marketing.' },
      { t: 'Stories by project', p: 'Tag stories by project and locality and show them on each listing page.' },
      { t: 'Broker and channel partner proof', p: 'Share a Client Stories link with partners and on property portals.' },
    ],
    questions: [
      'What were you worried about when you started looking for a home?',
      'How did we help during the buying process?',
      'How does it feel to have the keys to your new home?',
    ],
    example: { label: 'Example story · Residential project', headline: '"Possession on the exact date we were promised"', before: 'Worried about construction delays after hearing friends\' stories.', changed: 'Monthly site updates and a single point of contact throughout.', result: 'Keys handed over on the promised date.', quote: 'We always knew what was happening with our home.' },
    faqs: [
      { q: 'When should I ask buyers for a testimonial?', a: 'On handover or possession day, and again a few months after moving in, when they can talk about living there.' },
      { q: 'Can I show testimonials on each project page?', a: 'Yes. Tag stories by project and embed a filtered widget on each listing.' },
      { q: 'Do buyers need to download anything?', a: 'No. They open the link on their phone and type, record a video or send a voice note.' },
      { q: 'Can brokers use it for their own business?', a: 'Yes. Individual agents and brokers can collect stories on the Starter plan.' },
    ],
  },
  {
    slug: 'it-services',
    name: 'IT services & B2B',
    emoji: '💼',
    title: 'Case Study Software for IT Services & B2B | ClientTales',
    description: 'B2B and IT services firms: collect verified client testimonials and build case studies by industry for long sales cycles, RFPs and proposals.',
    kicker: 'Case study software for IT services and B2B',
    h1: 'Verified proof for <em>every deal stage</em>',
    sub: 'Enterprise buyers ask for references and case studies before they sign. ClientTales helps IT services and B2B firms build a library of approved client stories, organised by industry, service and result.',
    pains: [
      { t: 'Case studies take months', p: 'Calls, drafts, legal review and approvals mean most projects never become a case study.' },
      { t: 'Sales asks, marketing scrambles', p: 'Finding the right reference for a banking RFP shouldn\'t take a week.' },
      { t: 'Client names are sensitive', p: 'Many clients allow quotes but not logos or names.' },
    ],
    uses: [
      { t: 'Case studies in one link', p: 'Clients answer guided questions, and the AI story builder drafts the case study for approval.' },
      { t: 'Tag by industry and service', p: 'Find "healthcare + cloud migration" stories in seconds.' },
      { t: 'PDFs for RFPs', p: 'Export a branded one-page case study for proposals and bid documents.' },
      { t: 'API and browser extension', p: 'Pull approved stories into your CRM, proposal tool or AI assistant.' },
    ],
    questions: [
      'What business problem led you to look for a partner?',
      'How did the project go, from kickoff to rollout?',
      'What measurable results have you seen since go-live?',
    ],
    example: { label: 'Example case study · Cloud migration', headline: '"Hosting costs down 38% after migration"', before: 'Ageing on-premise servers and frequent downtime during peak hours.', changed: 'A phased move to the cloud over 10 weeks, with zero data loss.', result: 'Hosting costs down 38% and no unplanned downtime since.', quote: 'The handover was the smoothest we\'ve had with any vendor.' },
    faqs: [
      { q: 'Can we hide client names and logos?', a: 'Yes. Show the industry, company size and role instead, with the client\'s approval.' },
      { q: 'Can our sales team access stories?', a: 'Yes. Add team seats, tag stories by industry and service, and share filtered links or PDFs.' },
      { q: 'Does it integrate with our tools?', a: 'Growth and Agency plans include a REST API and an MCP server for AI assistants. A browser extension saves praise from any page.' },
      { q: 'How long does it take to produce a case study?', a: 'Once the client answers (about 5–10 minutes), the draft is ready instantly. Approval is usually the only wait.' },
    ],
  },
  {
    slug: 'freelancers',
    name: 'Freelancers',
    emoji: '🎨',
    title: 'Testimonial Software for Freelancers | ClientTales',
    description: 'Freelance designers, developers and writers: collect client testimonials and show a Wall of Love in your portfolio and proposals. Free plan available.',
    kicker: 'Testimonial software for freelancers',
    h1: 'Win projects with proof, <em>not portfolio PDFs</em>',
    sub: 'Clients hiring a freelancer want one thing: proof that you deliver. ClientTales gives freelance designers, developers, writers and marketers a simple way to collect testimonials and show them everywhere.',
    pains: [
      { t: 'Platforms own your reviews', p: 'Your ratings on freelance marketplaces stay there when you go independent.' },
      { t: 'Asking feels awkward', p: 'Chasing a client for a review after the invoice is paid feels uncomfortable.' },
      { t: 'Portfolios show work, not trust', p: 'Beautiful samples don\'t tell a client you\'re reliable and easy to work with.' },
    ],
    uses: [
      { t: 'A Wall of Love link', p: 'Put one link in your bio, proposals and email signature.' },
      { t: 'Ask with the final invoice', p: 'Add your collection link to your last message or invoice.' },
      { t: 'Import old reviews', p: 'Bring in LinkedIn recommendations and posts that mention you.' },
      { t: 'Free to start', p: '10 stories and one widget on the free plan.' },
    ],
    questions: [
      'Why did you decide to hire a freelancer for this project?',
      'What was it like working together?',
      'What result did the project bring you?',
    ],
    example: { label: 'Example story · Freelance web design', headline: '"Our new site paid for itself in a month"', before: 'An outdated website that embarrassed us in sales calls.', changed: 'A new 6-page site, delivered in three weeks.', result: 'Two new clients mentioned the website in the first month.', quote: 'Clear, fast and genuinely easy to work with.' },
    faqs: [
      { q: 'Is ClientTales free for freelancers?', a: 'Yes. The free plan includes 10 stories, one widget and a hosted Wall of Love page.' },
      { q: 'Can I move my marketplace reviews?', a: 'You can import public reviews and LinkedIn recommendations with a link back to the original.' },
      { q: 'Where should I show testimonials?', a: 'Your portfolio homepage, proposals, LinkedIn and email signature, next to every call to action.' },
      { q: 'Can I use my own domain?', a: 'Custom domains are available on the Growth plan and above.' },
    ],
  },
  {
    slug: 'education',
    name: 'Courses & education',
    emoji: '🎓',
    title: 'Student Testimonial Software for Courses | ClientTales',
    description: 'Collect student testimonials and success stories for online courses, coaching institutes and training programmes. Video, voice and ratings in one place.',
    kicker: 'Student testimonial software for courses',
    h1: 'Answer <em>"Will this work for me?"</em> with real students',
    sub: 'Every prospective student wonders if your course will work for someone like them. ClientTales helps course creators, coaching institutes and training programmes collect student success stories and put them on the sales page.',
    pains: [
      { t: 'Results come after the course', p: 'The job, the rank or the promotion happens months later, after you\'ve lost touch.' },
      { t: 'Students are scattered', p: 'Feedback is spread across WhatsApp groups, comments and DMs.' },
      { t: 'Parents need reassurance too', p: 'For many programmes, parents are part of the buying decision.' },
    ],
    uses: [
      { t: 'Ask at the right milestones', p: 'Request a story at course completion and again after a result.' },
      { t: 'Video stories for sales pages', p: 'Short student videos next to your enrol button.' },
      { t: 'Tag by batch and outcome', p: 'Show stories by course, batch, city or result.' },
      { t: 'Ratings badge', p: 'Show your average rating on course pages and ads.' },
    ],
    questions: [
      'Where were you before joining the course?',
      'Which part of the course helped you most?',
      'What have you achieved since completing it?',
    ],
    example: { label: 'Example story · Data analytics course', headline: '"From support role to data analyst in 5 months"', before: 'Working in customer support with no coding experience.', changed: 'A 12-week course with weekly projects and mentor reviews.', result: 'Hired as a junior data analyst two months after finishing.', quote: 'The projects gave me something real to show in interviews.' },
    faqs: [
      { q: 'How do I collect testimonials from a whole batch?', a: 'Share one link in your batch WhatsApp group or by email. Every response lands in your inbox for approval.' },
      { q: 'Can I show stories on my course platform?', a: 'Yes. Embed widgets on most course platforms and websites with one line of code.' },
      { q: 'Can students submit video?', a: 'Yes. They record on their phone in the browser. Video is included from the Starter plan.' },
      { q: 'What about students under 18?', a: 'Get consent from a parent or guardian before publishing a minor\'s story, and avoid showing full names.' },
    ],
  },
  {
    slug: 'saas',
    name: 'SaaS',
    emoji: '🚀',
    title: 'Testimonial & Review Software for SaaS | ClientTales',
    description: 'SaaS teams: collect customer testimonials and case studies, show a rating badge on pricing pages and track which stories convert. API and MCP included.',
    kicker: 'Testimonial software for SaaS',
    h1: 'Social proof that <em>shows up in your metrics</em>',
    sub: 'For SaaS, testimonials are conversion tools. ClientTales helps product and marketing teams collect customer stories, place them at the moments that matter and measure what they do for sign-ups.',
    pains: [
      { t: 'Proof lives on review sites', p: 'Your best reviews sit on G2 or X, not on the pricing page where people decide.' },
      { t: 'No idea what converts', p: 'You can\'t tell whether testimonials help or just take up space.' },
      { t: 'Case studies are slow', p: 'Getting a customer on a call for a case study takes weeks.' },
    ],
    uses: [
      { t: 'Ask your happiest users', p: 'Use NPS: promoters are invited to share a story automatically.' },
      { t: 'Rating badge on pricing', p: 'Reassure buyers right where they hesitate.' },
      { t: 'Conversion tracking', p: 'Track views, clicks and sign-ups for each widget and story.' },
      { t: 'API and MCP', p: 'Pull approved stories into your app, docs or AI assistant.' },
    ],
    questions: [
      'What were you using before, and why did you switch?',
      'Which feature do you rely on most?',
      'What has changed for your team since you started using us?',
    ],
    example: { label: 'Example story · B2B SaaS', headline: '"We replaced three tools and saved 6 hours a week"', before: 'Data copied between three tools by hand every Friday.', changed: 'One workspace with automated syncs, set up in a day.', result: 'Six hours a week saved across the team.', quote: 'Setup was the easiest part of our quarter.' },
    faqs: [
      { q: 'Can I collect testimonials inside my app?', a: 'Yes. Link to your collection page from your app, or trigger an NPS survey and route promoters to a story request.' },
      { q: 'Can I import reviews from X and other sites?', a: 'X posts import automatically from a link. Other public reviews can be saved with the browser extension.' },
      { q: 'Do widgets slow down my site?', a: 'No. Widgets load after your page content, so they don\'t block rendering.' },
      { q: 'Is there an API?', a: 'Yes. Growth and Agency plans include a REST API and an MCP server for AI assistants.' },
    ],
  },
];
