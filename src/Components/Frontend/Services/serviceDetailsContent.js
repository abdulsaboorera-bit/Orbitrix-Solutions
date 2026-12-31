const serviceDetailsContent = {
  'wordpress-development': {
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
