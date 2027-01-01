const serviceDetailsContent = {
  'ecommerce-development': {
    toolAdvice: 'Use WooCommerce for the catalogue and order records when your team already manages the site in WordPress. Before adding a stock connection, agree which system decides how many units can be sold. We can test that decision by placing a sample order and then cancelling it.',
    lead: 'We build online stores around the way you handle stock, pack orders and answer product questions. We can also improve one part of an existing checkout.',
    examples: [
      'A WooCommerce catalogue with size guides, variant photos and filters that reflect how shoppers describe your products.',
      'A checkout that explains collection points, delivery options and what happens after an order is placed.',
      'A trade enquiry form for made-to-order products, with the selected item and quantity attached.',
    ],
    startWith: 'Choose a popular product and one that’s awkward to sell. Bring photos, a sample stock sheet and a recent customer question. Remove any personal details first.',
    tools: ['WooCommerce', 'WordPress', 'REST APIs', 'Webhooks', 'n8n'],
    process: [
      ['Walk through an order', 'Start on a phone, choose a product, then follow the order through the inbox and into packing. We mark where your team has to check another system.'],
      ['Build a small catalogue', 'We use a handful of real products to settle filters, product fields and delivery rules before importing the rest. Your team tries adding an item.'],
      ['Rehearse dispatch', 'We place test orders, check notifications, cancel an order and trace stock changes. Together we document who handles an exception.'],
    ],
  },
  'website-redesign': {
    toolAdvice: 'Search Console helps identify older pages people still visit. Analytics can show which routes lead to a completed enquiry. We put both alongside feedback from your staff before deciding whether to change a template, rewrite a page or keep it as it is.',
    lead: 'A redesign starts with the pages people already use. We keep useful content and familiar links, then rebuild the parts that make it hard to find an answer or get in touch.',
    examples: [
      'A clearer menu for a business that has added services over several years.',
      'A mobile enquiry flow that keeps the selected service attached as the visitor moves between pages.',
      'A new set of editable page layouts with a plan for moving existing articles and downloads.',
    ],
    startWith: 'Send your current address, a page you’re proud of and one customers regularly ask you to explain. Recent search reports or anonymised support questions help us see which journeys matter most.',
    tools: ['WordPress', 'React', 'Google Search Console', 'Google Analytics 4'],
    process: [
      ['Take stock', 'We inventory the pages, downloads and forms. Your team identifies what must stay, what needs updating and which old pages can be retired.'],
      ['Try one journey', 'We write and design a representative page, connect it to an enquiry and test it on a small screen. This gives everyone something concrete to review.'],
      ['Move and verify', 'We move approved content in batches, check old links and test forms on a preview site. After launch we look for missing pages and changes in enquiry patterns.'],
    ],
  },
  'website-maintenance': {
    toolAdvice: 'Git records code changes. Your host’s backup system may handle uploaded files and database records separately. We check what each one covers and document how to recover the site without losing new enquiries or orders.',
    lead: 'Keep the parts of your site that people rely on working between launches. We can look after updates, investigate broken forms and help your team plan changes safely.',
    examples: [
      'A routine for checking WordPress updates against the pages, forms and extensions your business depends on.',
      'An investigation into an intermittent booking failure, from the submit button through to the staff inbox.',
      'A maintenance record that explains what changed, what was tested and what needs a decision.',
    ],
    startWith: 'Share the public site address, the task that’s failing and when you last saw it work. A screenshot with personal details hidden is useful. Keep passwords and private records out of your message.',
    tools: ['WordPress', 'WooCommerce', 'Git', 'Lighthouse', 'Google Search Console'],
    process: [
      ['Identify the essentials', 'We list the pages and integrations that must keep working, confirm who owns the accounts and agree how to report urgent problems.'],
      ['Make a reversible change', 'We check the backup and recovery options, reproduce the problem and try a small change on a separate copy where possible.'],
      ['Check the whole journey', 'We repeat the customer task on the live site, confirm the expected result with your team and record what to watch next.'],
    ],
  },
  'wordpress-development': {
    toolAdvice: 'For a site with regular updates, we start inside the editor. A reusable block might be enough for opening hours. A directory with hundreds of entries needs structured fields and filters. We’ll try a typical edit with your team before deciding which parts need custom code.',
    lead: 'Get a website your team can update. We build new WordPress sites, redesign existing ones, and set up WooCommerce stores.',
    examples: ['A site your staff can update without editing code', 'An online store with a product catalog and checkout', 'A redesign that accounts for existing pages and links'],
    tools: ['WordPress', 'WooCommerce', 'Custom themes', 'Google Search Console'],
    startWith: 'Send your current URL, the pages you need, and examples of content your team updates regularly.',
    process: [
      ['Plan the pages', 'We review the site and agree on what stays, what moves, and what needs to be built.'],
      ['Build and review', 'We set up the theme and content in a staging environment so your team can try it before launch.'],
      ['Test and hand over', 'We check forms or checkout, test on mobile, and show your team how to make everyday changes.'],
    ],
  },
  'react-development': {
    toolAdvice: 'Start with the data a screen needs. For a booking calendar we look at availability, permissions and how a failed save is reported. A sample API response lets us build those states in React while the backend team works on the connection.',
    lead: 'Build a web app around the way people use it, from customer portals and booking flows to internal dashboards.',
    examples: ['A customer portal with different account permissions', 'A dashboard that pulls data from existing systems', 'A booking flow with live availability'],
    tools: ['React', 'Next.js', 'TypeScript', 'REST APIs'],
    startWith: 'Tell us who will use the app, the first task they need to complete, and the systems it needs to connect to.',
    process: [
      ['Map the core task', 'We identify the first user journey and agree on what belongs in the initial release.'],
      ['Build in stages', 'We share working screens early, then connect the data and APIs as the flows come together.'],
      ['Prepare for launch', 'We test the main journeys, review performance, and document how to run and update the app.'],
    ],
  },
  'seo-services': {
    toolAdvice: 'Search Console gives us a starting list of queries and landing pages. A site crawl can reveal broken paths to those pages. We compare the findings with analytics and enquiries so the first fixes address something customers actually use.',
    lead: 'Help people find the right pages on your site. We review what Google can index, the searches you appear for, and what visitors do after they arrive.',
    examples: ['Fix indexing or redirect issues after a redesign', 'Improve service pages for the searches customers actually use', 'Set up reporting for inquiries and other useful actions'],
    tools: ['Google Search Console', 'Google Analytics 4', 'Screaming Frog', 'Ahrefs'],
    startWith: 'Send your URL, the places you serve, and the services or products you most want people to find.',
    process: [
      ['Check the starting point', 'We review indexing, site structure, key pages, and the search data you already have.'],
      ['Work through priorities', 'We separate technical fixes from content updates and agree on what to tackle first.'],
      ['Review progress', 'We compare changes in visibility, useful traffic, and inquiries across the pages we worked on.'],
    ],
  },
  'ai-ads-marketing': {
    toolAdvice: 'Before testing another advert, we trace one conversion through the website and advertising account. Reloading a confirmation page should never count as another enquiry. Your team can then compare the recorded actions with actual conversations.',
    lead: 'Improve paid campaigns with clear conversion tracking, better tests, and automation where it saves time.',
    examples: ['Find which campaigns bring in qualified inquiries', 'Test new ad copy or creative against a baseline', 'Set up budget and bidding rules with review points'],
    tools: ['Google Ads', 'Meta Ads Manager', 'Google Analytics 4', 'Google Tag Manager'],
    startWith: 'Bring your current ad platforms, any campaigns you have already tried, and how you decide whether a lead is worth following up.',
    process: [
      ['Check what counts as a conversion', 'We review the campaigns, landing pages, and the events that feed into reporting.'],
      ['Run focused tests', 'We agree on a budget, change one useful variable at a time, and document what we are testing.'],
      ['Review and adjust', 'We compare spend, inquiries, and lead quality, then decide which tests to continue.'],
    ],
  },
  'digital-marketing': {
    toolAdvice: 'A shared campaign name connects the email, advert and landing page in reports. We agree which action counts as a useful response and how the colleague handling it can record the outcome. That makes the next review a decision about what to try again.',
    lead: 'Connect your website, campaigns, and follow-up so you can see which channels bring in the customers you want.',
    examples: ['Improve a landing page that receives paid traffic', 'Plan an email follow-up for new inquiries', 'Build reporting around leads or sales instead of clicks alone'],
    tools: ['Google Analytics 4', 'Google Tag Manager', 'Email platforms', 'Campaign reporting'],
    startWith: 'Tell us where customers come from today, what a good inquiry looks like, and which channels you already use.',
    process: [
      ['Review the customer journey', 'We follow the path from discovery to inquiry and look for places people drop off.'],
      ['Choose what to improve', 'We agree on the changes that fit your team, budget, and available content.'],
      ['Measure and refine', 'We review what led to inquiries or sales and use that to plan the next round.'],
    ],
  },
  'social-media-account-management': {
    toolAdvice: 'A calendar records who is preparing, checking and publishing each post. Platform tools help us schedule approved versions and review replies. When a customer asks a product question in the comments, the person managing the account needs a current answer and someone to call.',
    lead: 'Make it easier to publish regularly, keep the right people involved in approvals, and respond when customers reach out.',
    examples: ['A publishing calendar built around launches and seasonal work', 'A repeatable review and approval process for posts', 'Reporting on the conversations and inquiries posts generate'],
    tools: ['Meta Business Suite', 'Platform analytics', 'Content calendars', 'Creative briefs'],
    startWith: 'Share your current accounts, the people you want to reach, and who signs off on posts.',
    process: [
      ['Review the accounts', 'We look at the channels, audience, and existing content to see what is worth building on.'],
      ['Plan and approve', 'We draft a calendar, agree on who reviews content, and prepare posts for the selected channels.'],
      ['Publish and review', 'We track responses and use what we learn to shape the following month’s content.'],
    ],
  },
  'ai-automation-services': {
    toolAdvice: 'We start by separating the parts that need interpretation from those that need a definite answer. An assistant can identify a request for Tuesday afternoon. The booking system must confirm that a place exists before the customer hears that it’s booked.',
    lead: 'Give routine calls, messages, and inbox tasks a clear path, with a way to hand more complicated requests to your team.',
    examples: ['Answer common questions on WhatsApp', 'Check availability and send appointment confirmations', 'Sort incoming email and pass it to the right person'],
    tools: ['n8n', 'Calendars and booking APIs', 'WhatsApp integrations', 'Voice and language model APIs'],
    startWith: 'Pick one task that repeats often. Bring a few representative examples with customer details removed and show us how your team handles exceptions.',
    process: [
      ['Map the conversation', 'We agree on what the automation can answer, what it can do, and when it should ask a person for help.'],
      ['Test with examples', 'We test routine and unusual requests before connecting the workflow to live channels.'],
      ['Launch with a fallback', 'We review the handoff, document what to watch, and adjust the workflow as new cases appear.'],
    ],
  },
  'n8n-automation': {
    toolAdvice: 'A webhook can start a workflow as soon as a form is submitted. If a tool only supports scheduled exports, we can process records in batches instead. In both cases, we need a stable reference so a retry can identify an existing record.',
    lead: 'Connect the apps your team already uses. We build n8n workflows for tasks like lead routing, syncing records, and scheduled updates.',
    examples: ['Send website inquiries to the correct CRM owner', 'Keep records in sync between two tools', 'Send a notification when a scheduled workflow fails'],
    tools: ['n8n', 'Webhooks', 'REST APIs', 'CRM and spreadsheet integrations'],
    startWith: 'List the apps involved and walk us through what triggers the work, what gets copied, and what can go wrong.',
    process: [
      ['Trace the manual workflow', 'We identify the trigger, required fields, and decisions someone makes today.'],
      ['Build with exception handling', 'We connect the apps and test missing data, repeated events, and unavailable services.'],
      ['Document and hand over', 'We show your team how to check runs, respond to alerts, and request future changes.'],
    ],
  },
};

export default serviceDetailsContent;
