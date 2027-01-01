export const websiteCaptures = {
  'fonalize-brand-website': {
    width: 1176, height: 860,
    caption: 'The original Fonalize storefront shows phone categories and featured products together.',
  },
  'prime-safari-dubai': {
    width: 1903, height: 874,
    caption: 'The original tour catalogue shows trip cards alongside filters for narrowing the list.',
  },
  'stay-pakistan': {
    width: 1900, height: 872,
    caption: 'The original desktop search places the destination, property type and dates in a single row.',
  },
  'b2b-mobile-wholesalers': {
    width: 1912, height: 900,
    caption: 'The original desktop capture gives trade buyers a starting point for browsing device categories.',
    extra: ['b2b-mobile-wholesalers', 'Current mobile phones wholesale page', 'The current public category page groups the trade offer and the next steps for buyers. The site may have changed since the original build.', 1440, 940],
  },
  'imran-woodworking': {
    width: 1904, height: 902,
    caption: 'The original website leads with finished woodwork and a clear route to an enquiry.',
  },
  'sawa-industries': {
    width: 1920, height: 801,
    caption: 'The original SAWA Industries homepage introduces the printing services behind its apparel range.',
    extra: ['sawa-industries', 'Current product catalogue', 'The current shop gives buyers a place to browse product categories before opening a specific garment.', 1440, 940],
  },
  getsalons: {
    width: 1280, height: 889,
    caption: 'The original homepage brings service and location search into the first screen.',
    extra: ['getsalons', 'Current mobile site', 'Visitors on the current mobile site can begin a local salon search using the service and city fields.', 1170, 1992],
  },
};

export const automationCaptures = {
  'ai-automation-suite': ['Social publishing workflow demonstration', 'This part of the Orbitrix demo shows how an idea moves through research, content generation and channel-specific publishing.'],
  'ai-voice-agent-salon': ['Salon call demonstration', 'A fictional caller requests a salon appointment. The demo shows the availability check and confirmation steps.'],
  'ai-whatsapp-chatbot': ['WhatsApp booking demonstration', 'A fictional conversation shows the assistant collecting booking details and handing them into the workflow.'],
  'ai-email-autoresponder': ['Inbox routing demonstration', 'An example email is sorted and routed to the relevant team using the intent of the request.'],
  'ai-blog-autopublisher': ['Editorial pipeline demonstration', 'The example follows a topic through draft creation, formatting and the publishing queue.'],
  'ai-social-media-poster': ['Social publishing demonstration', 'The example follows a campaign idea through channel-specific drafts, scheduling and publication.'],
};

export function hasCaseStudyGallery(slug) {
  return Object.hasOwn(websiteCaptures, slug) || Object.hasOwn(automationCaptures, slug);
}
