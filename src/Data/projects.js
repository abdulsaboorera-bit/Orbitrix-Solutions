import fonalizeImg from '../Images/Fonalize.webp';
import primeSafariImg from '../Images/PrimeSafariDubai.webp';
import stayImg from '../Images/Stay.webp';
import b2bImg from '../Images/b2b-MobileWholesale.webp';
import imranWoodImg from '../Images/imran-wood-working.webp';
import sawapakImg from '../Images/Sawapak.webp';
import getSalonsImg from '../Images/GetSalons.webp';


export { categories } from './projectCategories';

export const projects = [
  {
    slug: 'fonalize-brand-website',
    name: 'Fonalize',
    category: 'website-development',
    categoryLabel: 'Website Development',
    status: 'Live',
    thumb: fonalizeImg,
    shortDescription: 'A modern brand website for Fonalize, built with clean design, fast performance, and conversion-focused layout to establish a strong digital presence.',
    heroImage: fonalizeImg,
    challenge: 'Fonalize needed a professional online presence that reflected their brand identity while driving customer engagement. Their existing digital footprint was minimal, making it hard to attract and retain customers in a competitive market.',
    approach: 'We conducted brand workshops to understand Fonalize\'s vision, then designed a custom website that balances aesthetics with functionality. The approach focused on mobile-first design, fast load times, and clear conversion paths.',
    solution: 'Built a responsive WordPress website with a custom theme, optimized images, and smooth scroll animations. Integrated contact forms, social proof sections, and a service showcase that guides visitors toward action.',
    results: [
      { metric: '3x', label: 'Increase in inquiries' },
      { metric: '< 2s', label: 'Page load time' },
      { metric: '95%', label: 'Mobile usability score' },
    ],
    technologies: ['WordPress', 'Custom Theme', 'Responsive Design', 'Speed Optimization', 'SEO Optimization'],
    testimonial: {
      quote: 'Orbitrix Solutions delivered a website that perfectly captures our brand. The attention to detail and performance optimization exceeded our expectations.',
      author: 'Fonalize Team',
      role: 'Client',
    },
    projectDetails: {
      client: 'Fonalize',
      timeline: '3 weeks',
      industry: 'Brand & Retail',
      deliverables: ['Custom Website', 'Responsive Design', 'SEO Setup', 'Performance Optimization'],
    },
  },
  {
    slug: 'prime-safari-dubai',
    name: 'Prime Safari Dubai',
    category: 'website-development',
    categoryLabel: 'Website Development',
    status: 'Live',
    thumb: primeSafariImg,
    shortDescription: 'A stunning travel and tours website for Prime Safari Dubai, featuring immersive visuals, tour packages, and seamless booking experience for adventure seekers.',
    heroImage: primeSafariImg,
    challenge: 'Prime Safari Dubai needed a website that could showcase their adventure tours with breathtaking visuals while making it easy for customers to browse packages and book experiences.',
    approach: 'We created an immersive design with full-width hero imagery, interactive tour cards, and a booking flow that reduces friction. The site needed to perform well on mobile for travelers on the go.',
    solution: 'Built a custom WordPress website with lazy-loaded images, interactive tour galleries, pricing tables, and a multi-step booking form. Integrated WhatsApp for instant communication and added customer review sections.',
    results: [
      { metric: '4x', label: 'More tour inquiries' },
      { metric: '60%', label: 'Mobile conversion rate' },
      { metric: '2.5s', label: 'Average load time' },
    ],
    technologies: ['WordPress', 'Custom Theme', 'Interactive UI', 'WhatsApp Integration', 'Performance Optimization'],
    testimonial: {
      quote: 'The website perfectly captures the adventure spirit of our brand. Booking requests have increased dramatically since launch.',
      author: 'Prime Safari Team',
      role: 'Client',
    },
    projectDetails: {
      client: 'Prime Safari Dubai',
      timeline: '5 weeks',
      industry: 'Travel & Tourism',
      deliverables: ['Custom WordPress Website', 'Tour Gallery', 'Booking System', 'WhatsApp Integration'],
    },
  },
  {
    slug: 'stay-pakistan',
    name: 'Stay Pakistan',
    category: 'website-development',
    categoryLabel: 'Website Development',
    status: 'Live',
    thumb: stayImg,
    shortDescription: 'A hospitality platform for Stay Pakistan featuring property listings, booking management, and a clean interface designed for trust and ease of use.',
    heroImage: stayImg,
    challenge: 'Stay Pakistan needed a professional platform to list properties, handle bookings, and build trust with customers in the competitive hospitality market of Pakistan.',
    approach: 'We designed a clean, trust-building interface with property cards, detailed listings, filters, and a streamlined booking process. Performance and SEO were critical for organic growth.',
    solution: 'Developed a custom web application with property management, search filters, booking forms, and responsive design. Implemented schema markup for properties and optimized for local search.',
    results: [
      { metric: '200+', label: 'Properties listed' },
      { metric: '3x', label: 'Organic traffic growth' },
      { metric: '85%', label: 'Booking completion rate' },
    ],
    technologies: ['Custom Web App', 'Schema Markup', 'Local SEO', 'Search & Filters', 'Responsive Design'],
    testimonial: {
      quote: 'The platform has transformed how we manage and present our properties. The booking system is smooth and our online visibility has improved tremendously.',
      author: 'Stay Pakistan Team',
      role: 'Client',
    },
    projectDetails: {
      client: 'Stay Pakistan',
      timeline: '6 weeks',
      industry: 'Hospitality',
      deliverables: ['Web Platform', 'Property Management', 'Booking System', 'SEO Strategy'],
    },
  },
  {
    slug: 'b2b-mobile-wholesalers',
    name: 'B2B Mobile Wholesalers',
    category: 'website-development',
    categoryLabel: 'Website Development',
    status: 'In Progress',
    thumb: b2bImg,
    shortDescription: 'A B2B commerce platform for mobile wholesalers featuring product catalogs, bulk ordering, and streamlined wholesale operations.',
    heroImage: b2bImg,
    challenge: 'B2B Mobile Wholesalers needed a digital platform to manage their wholesale operations, showcase their extensive product catalog, and streamline the bulk ordering process for business customers.',
    approach: 'We designed a product-focused platform with advanced filtering, bulk order capabilities, and a clean catalog interface. The priority was making large product lists easy to navigate and order from.',
    solution: 'Building a custom commerce platform with product categorization, bulk ordering system, quote request forms, and inventory management. Optimized for fast browsing even with large product catalogs.',
    results: [
      { metric: '1000+', label: 'Products cataloged' },
      { metric: '50%', label: 'Faster order processing' },
      { metric: '24h', label: 'Quote turnaround' },
    ],
    technologies: ['E-commerce Platform', 'Product Catalog', 'Bulk Ordering', 'Inventory Management', 'Fast Loading'],
    testimonial: {
      quote: 'The new platform is making it much easier for our business clients to browse and place bulk orders. Our wholesale operations are becoming more efficient.',
      author: 'B2B Mobile Team',
      role: 'Client',
    },
    projectDetails: {
      client: 'B2B Mobile Wholesalers',
      timeline: '8 weeks',
      industry: 'Commerce',
      deliverables: ['E-commerce Platform', 'Product Catalog', 'Bulk Order System', 'Admin Dashboard'],
    },
  },
  {
    slug: 'imran-woodworking',
    name: 'Imran Woodworking',
    category: 'website-development',
    categoryLabel: 'Website Development',
    status: 'Live',
    thumb: imranWoodImg,
    shortDescription: 'A craftsmanship-focused website for Imran Woodworking showcasing custom furniture, workshop capabilities, and artisan quality through rich visuals.',
    heroImage: imranWoodImg,
    challenge: 'Imran Woodworking needed a website that would showcase their handcrafted furniture and woodworking expertise. The challenge was translating the tactile, artisan quality of their work into a digital experience.',
    approach: 'We created a warm, craftsmanship-focused design with large imagery, project galleries, and storytelling sections that highlight the artisan process. The site needed to convey quality and attention to detail.',
    solution: 'Developed a WordPress site with custom post types for projects, high-resolution galleries, before/after showcases, and a contact system for custom orders. Optimized for local search and artisan-related keywords.',
    results: [
      { metric: '2x', label: 'More custom orders' },
      { metric: '80%', label: 'Traffic from local search' },
      { metric: '4.9', label: 'Customer satisfaction' },
    ],
    technologies: ['WordPress', 'Custom Post Types', 'Image Galleries', 'Local SEO', 'Contact Forms'],
    testimonial: {
      quote: 'The website beautifully showcases our craftsmanship. Customers now come to us having already seen our work quality, leading to better-qualified leads.',
      author: 'Imran Woodworking',
      role: 'Client',
    },
    projectDetails: {
      client: 'Imran Woodworking',
      timeline: '3 weeks',
      industry: 'Manufacturing',
      deliverables: ['Custom Website', 'Project Gallery', 'Local SEO', 'Lead Capture Forms'],
    },
  },
  {
    slug: 'sawa-industries',
    name: 'SAWA Industries',
    category: 'website-development',
    categoryLabel: 'Website Development',
    status: 'Live',
    thumb: sawapakImg,
    shortDescription: 'A full-spectrum e-commerce platform for SAWA Industries featuring sublimation textile printing services, product catalog, and seamless shopping experience for sportswear, apparel, and swimwear.',
    heroImage: sawapakImg,
    challenge: 'SAWA Industries needed a professional e-commerce platform to showcase their full range of textile printing services — sublimation, screen printing, DTF, DTG, UV, and embroidery — while making it easy for global customers to browse products and request quotes.',
    approach: 'We designed a visually rich, product-focused platform with category-based browsing, high-quality product galleries, and a streamlined quote request system. The site needed to convey the quality and vibrancy of their printing work.',
    solution: 'Built a custom Next.js e-commerce platform with product categorization (Apparel, Sports Wears, Swimwear), quote request forms, WhatsApp integration, and responsive design. Optimized for international SEO to reach clients across 30+ countries.',
    results: [
      { metric: '500+', label: 'Happy clients worldwide' },
      { metric: '30+', label: 'Countries served' },
      { metric: '50K+', label: 'Products delivered' },
    ],
    technologies: ['Next.js', 'E-commerce', 'Product Catalog', 'Quote System', 'WhatsApp Integration', 'International SEO'],
    testimonial: {
      quote: 'Orbitrix Solutions delivered a stunning e-commerce platform that perfectly showcases our textile printing capabilities. The site has helped us reach clients across 30+ countries.',
      author: 'SAWA Industries Team',
      role: 'Client',
    },
    projectDetails: {
      client: 'SAWA Industries',
      timeline: '6 weeks',
      industry: 'Textile & Manufacturing',
      deliverables: ['E-commerce Platform', 'Product Catalog', 'Quote Request System', 'SEO Strategy', 'WhatsApp Integration'],
    },
  },
  {
    slug: 'getsalons',
    name: 'GetSalons',
    category: 'website-development',
    categoryLabel: 'Website Development',
    status: 'Live',
    thumb: getSalonsImg,
    shortDescription: 'Pakistan\'s leading salon discovery and booking platform built with Next.js. Features salon search, real-time booking, verified reviews, partner dashboard, and AI-powered recommendations.',
    heroImage: getSalonsImg,
    challenge: 'The salon industry in Pakistan relied entirely on word-of-mouth and phone calls. Customers had no way to compare prices, read reviews, or book appointments online. Salon owners struggled with no-shows and manual scheduling.',
    approach: 'We designed a mobile-first platform with intuitive search, real-time availability, and a seamless booking flow. The partner dashboard gives salon owners full control over their listings, schedules, and customer relationships.',
    solution: 'Built a full-stack Next.js application with server-side rendering for SEO, real-time booking system, review verification, AI-powered salon recommendations, partner management dashboard, and automated booking confirmations via email and WhatsApp.',
    results: [
      { metric: '1+', label: 'Partner salons' },
      { metric: '25', label: 'Cities covered' },
      { metric: '< 30s', label: 'Average booking time' },
    ],
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'PostgreSQL', 'Cloudinary', 'WhatsApp API', 'AI Recommendations', 'SSR/SEO'],
    testimonial: {
      quote: 'GetSalons transformed how our customers find and book salon services. The platform handles everything from discovery to confirmation seamlessly.',
      author: 'GetSalons Team',
      role: 'Client',
    },
    projectDetails: {
      client: 'GetSalons',
      timeline: '8 weeks',
      industry: 'Beauty & Wellness',
      deliverables: ['Full-Stack Web App', 'Booking System', 'Partner Dashboard', 'Review System', 'AI Recommendations', 'Email/WhatsApp Notifications'],
    },
  },
  {
    slug: 'fonalize-seo-campaign',
    name: 'Fonalize – SEO Campaign',
    category: 'seo',
    categoryLabel: 'SEO',
    status: 'Ongoing',
    thumb: fonalizeImg,
    heroImage: fonalizeImg,
    shortDescription: 'Technical SEO and content planning for a refurbished-device catalogue, with a focus on how shoppers move from search to the right product page.',
    challenge: 'Fonalize needed its catalogue to answer more specific searches, such as the model, storage and condition a shopper was looking for. Important product and category information needed to be easier to find from search and from other pages on the site.',
    approach: 'We reviewed how pages could be discovered and indexed, then grouped searches by the kind of page that could answer them. A model query belongs on a product or category page. A question about device grading is better served by an explanation that links to relevant stock.',
    solution: 'The work covered page structure, indexing signals, internal links, performance and product markup. The reporting plan tracked relevant queries and landing pages so the team could decide where a clearer page or a better link would help.',
    technologies: ['Technical SEO', 'Google Search Console', 'Structured Data', 'Keyword Research'],
    projectDetails: {
      client: 'Fonalize',
      timeline: 'Ongoing',
      industry: 'Brand & Retail',
      deliverables: ['Technical audit', 'Content plan by search intent', 'Page and internal link improvements', 'Search reporting'],
    },
  },
  {
    slug: 'ai-automation-suite',
    name: 'AI Automation Suite',
    category: 'ai-automation',
    categoryLabel: 'AI Automation',
    status: 'Live',
    thumb: '/case-studies/ai-automation-suite-demo.webp',
    shortDescription: 'A comprehensive AI automation platform featuring voice agents, smart chatbots, email auto-responders, blog auto-publishers, and social media auto-posters — all orchestrated via n8n workflows and custom AI models.',
    heroImage: '/ai-automation-suite.svg',
    challenge: 'Businesses were losing customers to missed calls, slow email responses, inconsistent content publishing, and manual social media management. Each pain point required a separate tool, creating fragmented workflows and wasted hours every day.',
    approach: 'We built an integrated AI automation suite that addresses every operational bottleneck. Each module — voice agents, chatbots, email routing, blog publishing, and social media — is designed as an independent service that works standalone or as part of a unified automation pipeline.',
    solution: 'Developed AI voice agents that answer calls and book appointments 24/7, custom AI chatbots with API key integration, an AI email auto-responder that detects intent and routes to the right department, an n8n-powered blog auto-publisher that generates and posts SEO content, and an AI social media auto-poster that creates and schedules content across platforms.',
    results: [
      { metric: '24/7', label: 'Automated customer handling' },
      { metric: '10x', label: 'Faster content creation' },
      { metric: '70%', label: 'Reduction in manual tasks' },
    ],
    technologies: ['n8n', 'Custom AI Models', 'Voice AI', 'WhatsApp API', 'Email AI', 'Social Media APIs', 'SEO Automation', 'API Key Integration'],
    testimonial: {
      quote: 'The AI Automation Suite replaced five separate tools with one integrated system. Missed calls are now handled instantly, emails auto-route to the right team, and content publishes itself — all running 24/7.',
      author: 'Orbitrix Automation Team',
      role: 'Internal Project',
    },
    projectDetails: {
      client: 'Orbitrix Solutions',
      timeline: '6 weeks',
      industry: 'Digital Marketing & AI',
      deliverables: ['AI Voice Agents', 'Custom Chatbots', 'Email Auto-Responder', 'Blog Auto-Publisher', 'Social Media Auto-Poster', 'n8n Workflow Orchestration'],
    },
    chartData: [
      { label: 'Voice', value: 100, displayValue: '100 calls/day' },
      { label: 'Chat', value: 85, displayValue: '85 chats/day' },
      { label: 'Email', value: 70, displayValue: '70 emails/day' },
      { label: 'Blog', value: 30, displayValue: '30 posts/mo' },
      { label: 'Social', value: 60, displayValue: '60 posts/wk' },
      { label: 'Tasks', value: 95, displayValue: '95% automated' },
    ],
    chartTitle: 'AI Automation Output (Daily/Monthly)',
    chartMetric: 'Automated Interactions',
    keyHighlights: [
      { label: 'Missed Calls', before: '40%', after: '0%', unit: '' },
      { label: 'Email Response Time', before: '4 hrs', after: '< 30s', unit: '' },
      { label: 'Manual Content Work', before: '20 hrs/wk', after: '< 2 hrs/wk', unit: '' },
    ],
    seoKeywords: 'AI automation suite, AI voice agents, AI chatbots, email auto-responder, blog auto-publisher, social media auto-poster, n8n automation, AI voice agent for salons, AI voice agent for clinics, automated appointment booking, AI email routing, automated blog publishing, AI social media automation, business automation AI, AI workflow automation, n8n workflows, custom AI models, WhatsApp automation, AI customer service, 24/7 AI agents',
    seoTitle: 'AI Automation Suite | Voice Agents, Chatbots, Email & Content Automation | Orbitrix Solutions',
    seoDescription: 'Comprehensive AI automation suite with voice agents, smart chatbots, email auto-responders, blog auto-publishers, and social media auto-posters. Built on n8n and custom AI models for 24/7 automated operations.',
  },
  {
    slug: 'ai-voice-agent-salon',
    name: 'AI Voice Agent for Salons',
    category: 'ai-automation',
    categoryLabel: 'AI Automation',
    status: 'Live',
    thumb: '/case-studies/ai-voice-agent-salon-demo.webp',
    shortDescription: 'An AI-powered voice agent that answers calls, books appointments, and handles FAQs 24/7 for salons and clinics — reducing missed calls to zero.',
    heroImage: '/ai-voice-agent.svg',
    challenge: 'Salons and clinics were losing 40% of potential bookings due to missed calls during busy hours, after hours, and weekends. Staff couldn\'t answer every call while serving in-person clients.',
    approach: 'We designed a conversational AI voice agent trained specifically for salon and clinic operations. The agent handles appointment booking, rescheduling, service inquiries, pricing questions, and FAQs — all in natural conversation.',
    solution: 'Built a custom AI voice agent using advanced language models and telephony integration. The agent answers calls in a natural, friendly tone, accesses the salon\'s calendar in real-time, books appointments, sends confirmation messages via WhatsApp, and escalates complex queries to staff.',
    results: [
      { metric: '0%', label: 'Missed calls (was 40%)' },
      { metric: '24/7', label: 'Availability' },
      { metric: '3x', label: 'More bookings' },
    ],
    technologies: ['AI Voice Models', 'Telephony API', 'Calendar Integration', 'WhatsApp API', 'Natural Language Processing'],
    testimonial: {
      quote: 'We used to miss so many calls during busy hours. Now the AI answers everything — bookings, reschedules, even pricing questions. Our bookings increased by 3x in the first month.',
      author: 'Salon Client',
      role: 'Business Owner',
    },
    projectDetails: {
      client: 'Salon & Clinic Businesses',
      timeline: '3 weeks',
      industry: 'Beauty & Healthcare',
      deliverables: ['AI Voice Agent', 'Calendar Integration', 'WhatsApp Confirmations', 'Call Analytics Dashboard'],
    },
  },
  {
    slug: 'ai-whatsapp-chatbot',
    name: 'AI WhatsApp Chatbot',
    category: 'ai-automation',
    categoryLabel: 'AI Automation',
    status: 'Live',
    thumb: '/case-studies/ai-whatsapp-chatbot-demo.webp',
    shortDescription: 'A custom AI chatbot for WhatsApp that handles customer inquiries, books appointments, and provides instant responses — powered by your own AI model with custom API key integration.',
    heroImage: '/ai-whatsapp-chatbot.svg',
    challenge: 'Businesses were spending hours manually responding to WhatsApp messages. Customers expected instant replies but staff could only handle a few conversations at a time.',
    approach: 'We built a custom AI chatbot that integrates directly with WhatsApp Business API. Unlike generic chatbots, this uses the business\'s own AI model and API key, giving full control over responses and data.',
    solution: 'Developed a custom AI chatbot with API key integration that processes WhatsApp messages in real-time. The bot understands context, handles multi-turn conversations, books appointments, answers FAQs, and seamlessly hands off to human agents when needed.',
    results: [
      { metric: '< 5s', label: 'Average response time' },
      { metric: '80%', label: 'Queries handled automatically' },
      { metric: '24/7', label: 'Customer support' },
    ],
    technologies: ['Custom AI Models', 'WhatsApp Business API', 'API Key Integration', 'NLP', 'Conversation Flow Design'],
    testimonial: {
      quote: 'Our customers get instant answers on WhatsApp any time of day. The chatbot handles most inquiries perfectly and only escalates complex issues to our team.',
      author: 'Business Client',
      role: 'Operations Manager',
    },
    projectDetails: {
      client: 'Service Businesses',
      timeline: '2 weeks',
      industry: 'Multi-Industry',
      deliverables: ['Custom AI Chatbot', 'WhatsApp Integration', 'Conversation Analytics', 'Human Handoff System'],
    },
  },
  {
    slug: 'ai-email-autoresponder',
    name: 'AI Email Auto-Responder',
    category: 'ai-automation',
    categoryLabel: 'AI Automation',
    status: 'Live',
    thumb: '/case-studies/ai-email-autoresponder-demo.webp',
    shortDescription: 'An intelligent email system that automatically detects email intent, routes messages to the right department, and sends personalized auto-replies — all powered by AI.',
    heroImage: '/ai-email-autoresponder.svg',
    challenge: 'Businesses received dozens of emails daily that needed manual sorting, routing, and responding. Important emails got lost, responses took hours, and customers grew frustrated with slow reply times.',
    approach: 'We built an AI email processing system that reads incoming emails, understands the intent and urgency, categorizes them, routes to the correct department, and generates personalized auto-replies.',
    solution: 'Developed an AI email agent that parses incoming emails, classifies them by intent (sales, support, billing, general), generates contextual auto-replies, forwards to the right department, and tracks response times. The system learns from patterns to improve accuracy over time.',
    results: [
      { metric: '< 30s', label: 'Auto-reply time (was 4 hrs)' },
      { metric: '95%', label: 'Correct routing accuracy' },
      { metric: '60%', label: 'Reduction in support tickets' },
    ],
    technologies: ['AI Language Models', 'Email Parsing', 'Intent Classification', 'Auto-Reply Generation', 'Department Routing'],
    testimonial: {
      quote: 'Emails that used to sit unanswered for hours now get instant auto-replies and route to the right person automatically. Our response time went from 4 hours to under 30 seconds.',
      author: 'Business Client',
      role: 'Office Manager',
    },
    projectDetails: {
      client: 'Professional Services',
      timeline: '2 weeks',
      industry: 'Multi-Industry',
      deliverables: ['AI Email Parser', 'Intent Classification', 'Auto-Reply System', 'Department Router', 'Analytics Dashboard'],
    },
  },
  {
    slug: 'ai-blog-autopublisher',
    name: 'AI Blog Auto-Publisher',
    category: 'ai-automation',
    categoryLabel: 'AI Automation',
    status: 'Live',
    thumb: '/case-studies/ai-blog-autopublisher-demo.webp',
    shortDescription: 'An n8n-powered automation that generates SEO-optimized blog posts using AI and automatically publishes them to your website — hands-free content marketing.',
    heroImage: '/ai-blog-autopublisher.svg',
    challenge: 'Creating and publishing blog content consistently was time-consuming. Businesses knew content marketing was important but couldn\'t keep up with the demands of regular publishing.',
    approach: 'We built an n8n workflow that automates the entire blog publishing pipeline — from keyword research and content generation to formatting, SEO optimization, and publishing.',
    solution: 'Developed an n8n automation pipeline that: researches trending topics and keywords, generates SEO-optimized blog content using AI, formats with proper headings and structure, adds internal links and CTAs, and auto-publishes to the website on a scheduled basis.',
    results: [
      { metric: '30+', label: 'Blog posts per month' },
      { metric: '10x', label: 'Faster than manual writing' },
      { metric: '200%', label: 'Increase in organic traffic' },
    ],
    technologies: ['n8n', 'AI Content Generation', 'SEO Optimization', 'WordPress/CMS API', 'Scheduled Publishing', 'Keyword Research'],
    testimonial: {
      quote: 'We went from publishing 2 blogs a month to 30+ — all SEO-optimized and auto-published. Our organic traffic tripled in 3 months.',
      author: 'Content Team',
      role: 'Marketing Director',
    },
    projectDetails: {
      client: 'Content-Driven Businesses',
      timeline: '2 weeks',
      industry: 'Multi-Industry',
      deliverables: ['n8n Workflow', 'AI Content Pipeline', 'SEO Optimizer', 'Auto-Publisher', 'Content Calendar'],
    },
  },
  {
    slug: 'ai-social-media-poster',
    name: 'AI Social Media Auto-Poster',
    category: 'ai-automation',
    categoryLabel: 'AI Automation',
    status: 'Live',
    thumb: '/case-studies/ai-social-media-poster-demo.webp',
    shortDescription: 'An AI-powered system that generates engaging social media content with captions, hashtags, and descriptions — then auto-publishes across Facebook, Instagram, LinkedIn, and more.',
    heroImage: '/ai-social-media-poster.svg',
    challenge: 'Managing social media across multiple platforms was a full-time job. Creating engaging content, writing captions, researching hashtags, and posting at optimal times consumed hours every week.',
    approach: 'We designed an end-to-end AI automation that handles everything from content creation to scheduling and publishing across all major social platforms.',
    solution: 'Built an AI content pipeline that researches trending topics, generates platform-specific posts with captions and hashtags, creates visual content suggestions, schedules posts at optimal engagement times, and auto-publishes to connected social accounts.',
    results: [
      { metric: '120+', label: 'Posts per month' },
      { metric: '5x', label: 'More engagement' },
      { metric: '95%', label: 'Posting consistency' },
    ],
    technologies: ['AI Content Generation', 'Social Media APIs', 'Automated Scheduling', 'Hashtag Optimization', 'Trend Analysis'],
    testimonial: {
      quote: 'Our social media presence went from sporadic to consistent and engaging. The AI generates better content than we did manually, and it never misses a posting schedule.',
      author: 'Marketing Team',
      role: 'Social Media Manager',
    },
    projectDetails: {
      client: 'Brands & Businesses',
      timeline: '3 weeks',
      industry: 'Multi-Industry',
      deliverables: ['AI Content Generator', 'Multi-Platform Publisher', 'Hashtag Optimizer', 'Scheduling System', 'Analytics Dashboard'],
    },
  },
];

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsByCategory(category) {
  if (category === 'all') return projects;
  return projects.filter((p) => p.category === category);
}

export function getRelatedProjects(currentSlug, limit = 3) {
  const current = getProjectBySlug(currentSlug);
  if (!current) return projects.slice(0, limit);
  return projects
    .filter((p) => p.slug !== currentSlug && p.category === current.category)
    .slice(0, limit);
}

export function getAdjacentProjects(currentSlug) {
  const idx = projects.findIndex((p) => p.slug === currentSlug);
  const prev = idx > 0 ? projects[idx - 1] : projects[projects.length - 1];
  const next = idx < projects.length - 1 ? projects[idx + 1] : projects[0];
  return { prev, next };
}
