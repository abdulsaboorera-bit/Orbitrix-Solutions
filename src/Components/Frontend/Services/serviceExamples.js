// Illustrative briefs for visitors comparing services, separate from client case studies.
const serviceExamples = {
  'wordpress-development': {
    title: 'An online store that’s easy to keep current',
    situation: 'Imagine you sell furniture in several finishes. A popular table sells out in oak, but walnut is still available. Your team needs to change one option without taking the whole product offline or calling a developer.',
    approach: 'We’d set up each finish as a separate variation in WooCommerce, then design a product page that shows the right photo, description and availability as the shopper switches finishes. The same choice carries through to the basket and the order email.',
    decision: 'If staff manage stock in a separate system, we agree which system owns the quantity and how frequently the store updates. A smaller catalog may only need a straightforward editor and a low-stock alert.',
    checks: ['Can an editor change a finish, description and photo without touching the layout?', 'What does a shopper see if the last item sells while it’s in their basket?', 'Can existing customers still find a product from an older shared link?'],
    handover: 'A product template, a test order to walk through, and instructions for everyday changes. We can also map old product URLs to their replacements when a redesign changes the catalog.',
  },
  'react-development': {
    title: 'A booking calendar for customers and staff',
    situation: 'A customer is about to confirm a morning appointment. At the same moment, someone on the phone asks a receptionist for that slot. Both people need an accurate answer before they make plans.',
    approach: 'We’d start with one task, booking an available appointment. React handles the calendar and feedback on screen. The booking service checks the slot again before it saves the reservation, so the two screens can’t confirm the same appointment.',
    decision: 'It may be enough to connect your existing scheduling service. A custom backend makes more sense when you have rules for rooms, equipment or staff that the current system can’t represent.',
    checks: ['Does a customer who loses a slot keep the details they already entered?', 'Can a keyboard user choose a date and time?', 'Do staff and customers see only the records their roles allow?'],
    handover: 'A working booking journey, a description of how the app connects to the scheduling service, and a test plan that covers failed requests, cancellations and two people choosing the same slot.',
  },
  'seo-services': {
    title: 'Finding out why inquiries fell after a redesign',
    situation: 'A business has just moved to a new site. The home page still appears in Google, but calls about one of its most popular services have slowed down. Writing more articles might miss the cause.',
    approach: 'We’d compare the old and new service pages, review Google Search Console for changes in clicks and impressions, and check where old links take visitors. We’d also try the phone link and form on mobile to see whether people can still make contact.',
    decision: 'If an old address now leads to an error, we’d restore the page or redirect it to the closest match. If visits are steady but calls have fallen, the next step is to inspect the page and its tracking before changing keywords.',
    checks: ['Can search engines reach the intended version of each page?', 'Do old links take visitors directly to the right service?', 'Can the team distinguish a completed inquiry from a click on a button?'],
    handover: 'A prioritized list of fixes with the affected URLs, the reason for each change and an agreed date to review search visibility and actual inquiries. No ranking position can be guaranteed.',
  },
  'ai-ads-marketing': {
    title: 'Deciding which ads are worth funding',
    situation: 'Two ads bring in a similar number of forms. One attracts people ready to book, while the other attracts people looking for work. A dashboard that counts every form equally hides the difference.',
    approach: 'We’d agree on what counts as a relevant inquiry, check the conversion event and compare the search terms, ads and landing pages. Then we’d change one thing at a time, such as the offer in the headline or the area the campaign covers.',
    decision: 'Automated bidding needs a useful signal. If there are very few confirmed leads, we’d collect a baseline and review inquiries manually before using the data to adjust spending.',
    checks: ['Is each submission counted once, even after a page refresh?', 'Are test forms and duplicate contacts excluded from the review?', 'Who can approve a change to the budget or audience?'],
    handover: 'A campaign plan with a spending limit, the variations being tested, and a record of which ads produced relevant conversations. We agree on when to pause a test or consider a larger budget.',
  },
  'digital-marketing': {
    title: 'Launching a new service to an existing audience',
    situation: 'A training business is opening weekend classes. Its regular customers know the weekday schedule, but new visitors keep asking about the dates, location and experience they need.',
    approach: 'We’d build a single page that answers those questions and lets people register interest. An email to existing customers and a small social campaign can each link to that page, with tracking that distinguishes one source from the other.',
    decision: 'If most visitors check the dates and leave, we’d review the schedule and the next step with you. If few people arrive, we’d look at the audience and message before changing the page.',
    checks: ['Does the offer match across the email, social post and landing page?', 'Can a visitor tell what will happen when they register?', 'Who follows up, and how do they mark a place as booked?'],
    handover: 'A launch calendar, channel-specific messages, a landing page outline and a way to compare sign-ups with confirmed bookings. That gives your team a starting point for the next class.',
  },
  'social-media-account-management': {
    title: 'Keeping a busy team’s social accounts up to date',
    situation: 'A restaurant wants to share its lunch specials, but the menu changes and the person who approves posts is often on the floor. A full month of scheduled posts could easily advertise a dish that’s sold out.',
    approach: 'We’d separate posts that can be prepared ahead of time from updates that need confirmation on the day. The calendar lists the photo, copy, channel and person who signs off. Staff can flag changes in one place.',
    decision: 'We’d agree which questions can be answered from an approved reply and which should go straight to the restaurant. Booking changes and complaints need someone with access to the details.',
    checks: ['Can a manager pause a scheduled post when the menu changes?', 'Are opening hours and booking links consistent on each profile?', 'Does the team know who handles unanswered messages?'],
    handover: 'An editorial calendar, approved reply examples, escalation contacts and a review of the posts that led to menu views, calls or booking requests.',
  },
  'ai-automation-services': {
    title: 'An inbox assistant that knows when to ask for help',
    situation: 'A customer asks whether you’re open on Saturday. Another asks for a refund on a specific order. Both messages reach the same inbox, but only one can be answered from the public information on your site.',
    approach: 'We’d start with a small set of approved topics and examples of past questions with personal details removed. The assistant can draft a reply from your published hours and pass an order issue to a member of staff with the original message.',
    decision: 'During a trial, staff review drafts before anything is sent. You decide which routine replies can go out automatically, which always need approval and what the customer sees if the answer is unclear.',
    checks: ['What happens when two sources give different opening hours?', 'Can the customer ask for a person at any point?', 'Can a staff member correct an outdated answer and test it again?'],
    handover: 'An approved knowledge source, sample conversations, a handoff procedure and a way to review missed questions. We can start with draft replies only and widen the scope after your team has tried them.',
  },
  'n8n-automation': {
    title: 'Getting a quote request from the website to sales',
    situation: 'A visitor fills out a form. Someone has to copy the details into a spreadsheet, check for an existing customer and tell the right person to call. A missed email can delay the whole process.',
    approach: 'An n8n workflow can check the required fields, look up the customer and create a task for the correct team. We’d give each submission a reference so that retrying a failed step doesn’t create another task or send the customer two messages.',
    decision: 'We’d agree what should happen when a destination is offline. Some steps can safely retry. A record with missing information may need to wait in a review queue with a named owner.',
    checks: ['Does a repeat submission create a duplicate customer?', 'Can the team tell which step stopped and why?', 'Can someone safely replay the failed step after restoring access?'],
    handover: 'A workflow diagram, a list of connected accounts and instructions for monitoring, pausing and restarting the process. Credentials stay in the configured connection settings.',
  },
};

export default serviceExamples;
