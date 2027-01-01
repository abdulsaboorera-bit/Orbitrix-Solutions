const planningNotes = {
  'fonalize-brand-website': {
    title: 'Helping a shopper choose between similar phones',
    context: 'Two refurbished phones can look identical in a photo. A shopper needs to understand what differs between them and how to ask about the exact one they are considering. Choose a pair that customers often confuse and work backwards from their questions.',
    checks: [
      ['Compare the details', 'Put the model, storage and condition near the main photo. Ask someone unfamiliar with the stock to explain the difference using only the two pages on a phone.'],
      ['Keep the product attached', 'Try asking a question from one of those pages. The receiving team should be able to identify the model and selected option without asking the customer to send a screenshot.'],
    ],
    link: ['ecommerce-development', 'Planning a product catalogue'],
  },
  'prime-safari-dubai': {
    title: 'From a tour photo to a clear reservation',
    context: 'A guest may start with a picture of an activity and end up asking about pickup, duration and group size. The useful test is whether they can answer those questions and still find the trip that caught their eye.',
    checks: [
      ['Try comparing two departures', 'Put the pickup window, expected return and activities together. Let a visitor move between departures without losing the day or party size they selected.'],
      ['Read the first WhatsApp message', 'Check whether the agent can identify the tour and date. If a pickup needs approval, make the difference between an enquiry and a confirmed reservation clear before the visitor closes the page.'],
    ],
    link: ['wordpress-development', 'Building editable tour pages'],
  },
  'stay-pakistan': {
    title: 'What happens when the dates change?',
    context: 'Finding a suitable stay can take several visits. A guest might share a property with family, change the dates and come back to compare it with another option. Testing that second visit can uncover issues a single search misses.',
    checks: [
      ['Revisit a saved link', 'Open a shared listing on a different phone. Check that a visitor can identify the property, adjust dates and return to results without losing their area or guest count.'],
      ['Review the owner’s view', 'Ask the owner to close one night for maintenance. Repeat the search for a stay spanning that date and check how the site explains the conflict and suggests alternatives.'],
    ],
    link: ['react-development', 'Planning an interactive search experience'],
  },
  'b2b-mobile-wholesalers': {
    title: 'Reviewing a bulk request before it goes to sales',
    context: 'A trade buyer might request several storage sizes of the same model in one order. A useful first version should let the buyer check the list and help the sales team respond to one line without losing the rest.',
    checks: [
      ['Use a mixed order', 'Prepare a sample list with similar models and different quantities. Change one row, remove another and compare the final request with the sales notification line by line.'],
      ['Make substitutions explicit', 'If one variant is unavailable, show how the salesperson can suggest an alternative and record the buyer’s decision. Keep the original request visible for reference.'],
    ],
    link: ['ecommerce-development', 'Designing a trade ordering process'],
  },
  'imran-woodworking': {
    title: 'Turning inspiration into a custom brief',
    context: 'A visitor may like the finish of one cabinet and the layout of another. A gallery becomes much more useful when the maker can see which details prompted the enquiry and what needs to change for the new space.',
    checks: [
      ['Caption the craft', 'Choose a wide shot for context and a close-up for joinery or finish. Add the material and a short note about the constraint the piece was designed around.'],
      ['Try a request from the gallery', 'Carry the reference piece into the form and ask which feature the visitor wants to keep. Rough dimensions and the room type can be enough to start a conversation.'],
    ],
    link: ['wordpress-development', 'Building an editable gallery'],
  },
  'sawa-industries': {
    title: 'Getting a usable apparel enquiry',
    context: 'A buyer sourcing team clothing might know the garment style and deadline before they have final artwork or a size breakdown. A rigid form can stop that conversation before a manufacturer has a chance to help.',
    checks: [
      ['Separate essentials from decisions', 'Start with garment type, intended use, approximate quantity and destination. Let buyers flag that artwork or sizing is still in progress instead of supplying a guess.'],
      ['Compare contact routes', 'Start the same enquiry through the website and WhatsApp. Can the receiving team identify the garment, printing preference and next question from either message?'],
    ],
    link: ['ecommerce-development', 'Planning made-to-order enquiries'],
  },
  getsalons: {
    title: 'Finding a slot that fits the whole appointment',
    context: 'A free start time can be misleading when the chosen service takes longer than the gap in a stylist’s calendar. Try a short and a long service against the same diary before settling on the booking screen.',
    checks: [
      ['Work from the full duration', 'Include the time a stylist needs to prepare and reset. Change the service after choosing a slot and check that the calendar offers a valid new time.'],
      ['Change the appointment', 'Move a visit from the staff calendar. Open the customer confirmation and compare the updated stylist, branch and time. Verify that the old slot is available again.'],
    ],
    link: ['react-development', 'Designing a booking application'],
  },
  'fonalize-seo-campaign': {
    title: 'Reading a change in product search traffic',
    context: 'Search traffic can shift when a popular model goes out of stock, a category is renamed or an article starts appearing for a new question. Separate those changes before judging whether a page edit helped.',
    checks: [
      ['Group similar searches', 'Compare people looking for a particular model with those researching how refurbished phones are graded. Each group needs a different landing page and a different next action.'],
      ['Keep a change log', 'Record edits, redirects and stock changes alongside search and enquiry trends. Revisit comparable periods and flag other explanations before attributing a change to the campaign.'],
    ],
    link: ['seo-services', 'Planning a search review'],
  },
  'ai-automation-suite': {
    title: 'Choosing a first workflow to test',
    context: 'A demonstration can show how several tools fit together. For a live pilot, start with a small, repeatable task where someone can check the output before it affects a customer.',
    checks: [
      ['Choose examples with exceptions', 'Take a routine question, an incomplete request and one that belongs with a colleague. Agree what a good response would look like in each case before connecting any live accounts.'],
      ['Name the reviewer', 'Decide who checks uncertain outputs, pauses the workflow and picks up missed jobs. Practise switching back to the manual process using fictional messages.'],
    ],
    link: ['ai-automation-services', 'Planning a supervised pilot'],
  },
  'ai-voice-agent-salon': {
    title: 'When a caller changes their mind',
    context: 'A caller asks for Friday, corrects it to Saturday and mentions a particular stylist just before confirming. A useful rehearsal includes corrections, background noise and a pause while the caller checks their diary.',
    checks: [
      ['Read back the final choice', 'Make sure the caller hears the service, stylist, day and time together. A correction should trigger a fresh availability check before any reservation is made.'],
      ['Test a dropped call', 'Disconnect after the calendar accepts the booking. When the customer calls back, check how staff can verify the original visit and avoid booking a second appointment.'],
    ],
    link: ['ai-automation-services', 'Planning voice and booking workflows'],
  },
  'ai-whatsapp-chatbot': {
    title: 'Knowing when to bring in a colleague',
    context: 'A person asking about opening times may follow up with a complaint about yesterday’s visit. The second message changes what the customer needs, even though the conversation is already underway.',
    checks: [
      ['Agree a stopping point', 'List the topics that require staff judgement. Test a direct request for a person and an indirect sign of frustration. Make sure the visitor gets a clear handover message.'],
      ['Review the staff screen', 'A colleague needs enough context to pick up the conversation without asking the customer to start again. Check that automated replies pause while the colleague is responding.'],
    ],
    link: ['ai-automation-services', 'Planning a customer support assistant'],
  },
  'ai-email-autoresponder': {
    title: 'Sorting an email with two requests',
    context: 'One message might ask for a copy of a document and report a problem with an order. A single category can hide the second request or send two colleagues into the same conversation.',
    checks: [
      ['Choose a primary owner', 'Use sample messages with overlapping topics. Agree who responds to the customer and how a colleague sees the part they need to investigate.'],
      ['Check replies in the same thread', 'Send a follow-up with the missing reference. Confirm it reaches the existing owner, keeps the earlier context and avoids a second introductory reply.'],
    ],
    link: ['n8n-automation', 'Connecting email and internal tools'],
  },
  'ai-blog-autopublisher': {
    title: 'Giving editors the final say',
    context: 'A workflow can prepare an article and place it in a publishing queue. An editor still needs to know where the information came from, which statements need checking and how to hold a draft back.',
    checks: [
      ['Review a deliberately incomplete draft', 'Leave out a source and add a link to a page that has moved. Confirm a reviewer can identify both problems, return the draft and see who is responsible for the revision.'],
      ['Pause a scheduled article', 'Change a draft after approval. Test that the revised version waits for another review and that retrying a failed publish cannot create a second copy.'],
    ],
    link: ['n8n-automation', 'Planning editorial workflows'],
  },
  'ai-social-media-poster': {
    title: 'When only one channel publishes',
    context: 'A campaign is scheduled for several accounts. One post goes live, another is rejected and a third is waiting. A useful status view lets the person on duty see exactly what still needs attention.',
    checks: [
      ['Review each preview', 'Check the first line, image crop, destination link and account name for every channel. Give the reviewer a way to approve one version while holding another for changes.'],
      ['Retry only the failed post', 'Rehearse a connection failure with a test account. Confirm that the successful posts keep their original links and that a colleague can resolve the remaining item independently.'],
    ],
    link: ['social-media-account-management', 'Planning a social publishing calendar'],
  },
};

export default planningNotes;
