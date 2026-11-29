import type { ServiceId } from "@amplifyworld/shared";

export type ServiceGuide = {
  slug: string;
  name: string;
  title: string;
  description: string;
  introduction: string;
  work: [string, string][];
  example: [string, string];
  faqs: [string, string][];
};

export const serviceGuides: ServiceGuide[] = [
  {
    slug: "seo-local-search", name: "SEO and local search", title: "SEO & Local SEO Services in Prayagraj",
    description: "Technical SEO, Google Business Profile and answer-focused content for Prayagraj businesses. See what we review and how we measure enquiries.",
    introduction: "A customer searching for a nearby clinic needs the right location, appointment details and a working contact option. A buyer comparing suppliers needs a page that explains the service. We work on both journeys and measure them separately.",
    work: [
      ["Find what customers can already see", "We review Search Console queries, indexed URLs, mobile pages and the business profile. We check which search terms bring people to a booking or enquiry page."],
      ["Repair the route to an enquiry", "We resolve conflicting page addresses, link services to their relevant pages, and check the phone, directions and appointment links your team relies on."],
      ["Answer the questions buyers ask", "For AEO and GEO work we turn recurring questions into concise, sourced answers. We identify the business and the service consistently and record where search assistants actually cite the site."]
    ],
    example: ["For a clinic with multiple practitioners", "List each verified specialty, appointment method and opening schedule where a patient can find them. Measure calls and booking requests separately. A directions tap helps assess local interest, while a booked appointment requires confirmation at reception."],
    faqs: [
      ["Can you improve an existing Google Business Profile?", "Yes. With manager access, we check its category, contact information, service area, services and website link against the business’s real operation. The owner handles any verification Google requests."],
      ["Does AI search need a separate version of my site?", "We use the same accessible service pages for readers and search systems. Specific answers, accurate facts and clear sources support discovery. Whether an AI product cites a page remains its own decision."],
      ["How will I know if SEO generates business?", "We compare non-branded queries, organic landing pages and lead records. A qualified lead is an enquiry your team confirms fits the service, area and project scope."]
    ]
  },
  {
    slug: "website-development", name: "Website design and development", title: "Website Design & Development in Prayagraj",
    description: "Custom websites for Prayagraj businesses, from mobile restaurant menus to hotel enquiry pages. Review scope, handover and conversion checks.",
    introduction: "A hotel guest may open your website from Maps on a phone and go straight to the rooms, tariff information or booking link. We plan navigation around what a customer needs to do before choosing a layout or technology.",
    work: [
      ["Plan the important pages", "We agree on the audience, service or product information, photographs, booking or enquiry system, and who will keep each item current."],
      ["Build and test the customer journey", "We build responsive pages, compress and size imagery, and check navigation with a keyboard and on a phone. When a form is in scope, we test its errors, delivery and confirmation."],
      ["Hand over a site your team can operate", "We document the editing process, domain and hosting responsibilities, contact destinations and measurement. Booking integrations, ongoing hosting and maintenance are scoped separately."]
    ],
    example: ["For a hotel with a rooftop restaurant", "Room availability, restaurant tables and event enquiries need different information and destinations. Give each a clear entry point, show current photographs and route each request to the team that can fulfil it."],
    faqs: [
      ["Can my business keep its existing domain?", "Yes, when your team controls the domain. During a redesign we inventory important URLs and agree redirects before the new site replaces the old one."],
      ["Can a menu or catalogue work without downloading a PDF?", "Yes. A readable mobile page can show the current menu or categories. A downloadable copy can remain available for people who need it."],
      ["What affects the website quote?", "The page count, content preparation, integrations, editing access and ongoing support determine the scope. We agree those items and third-party charges before the build."]
    ]
  },
  {
    slug: "paid-ads-lead-generation", name: "Meta Ads, Google Ads and lead generation", title: "Meta Ads, Google Ads & Lead Generation in Prayagraj",
    description: "Facebook, Instagram and Google Search campaigns for Prayagraj businesses, with creative testing, enquiry routing and lead-quality reporting.",
    introduction: "Google Search can reach someone already asking for your service. Instagram and Facebook can introduce an offer through a reel, image or message. We choose the channel around the offer, your service radius and the team answering enquiries.",
    work: [
      ["Define a lead before spending", "We agree what a qualified enquiry looks like, where it should arrive, who responds and how sales outcomes will be recorded."],
      ["Build the offer and test it", "For Google Ads we group related search terms, review irrelevant searches and match the landing page to intent. For Meta we test distinct creative messages against the same business objective."],
      ["Report beyond the first click", "We distinguish click-to-message starts, genuine conversations, qualified leads and appointments. The agreed media budget and agency work appear as separate items in the proposal."]
    ],
    example: ["For a real estate site visit", "Start with the project location, property type and an approved price range. A WhatsApp enquiry gives the team an opportunity to ask about budget and timing. The sales record should show whether a site visit was scheduled and attended."],
    faqs: [
      ["Should a local business start with Meta Ads or Google Ads?", "Search works when people already look for the offer. Meta can demonstrate something visual, such as a store collection or a venue. We use the available budget, demand and sales follow-up to choose a first test."],
      ["Will every WhatsApp click become a lead?", "A click opens the destination. A contact becomes a lead when the person actually sends an enquiry. Your team then checks fit and records the next step."],
      ["Is ad spend included in the service fee?", "The proposal itemizes campaign management, any production work and the media budget. Campaigns launch against the budget you approve."]
    ]
  },
  {
    slug: "social-media-video", name: "Social media, branding and video", title: "Social Media Marketing & Video Production in Prayagraj",
    description: "On-location reels, brand creative and social media management for shops, cafés and venues in Prayagraj. See how a shoot becomes a publishing plan.",
    introduction: "A café opening its evening service needs different footage from a clothing store announcing new stock. We plan shoots around the offer, the people available and what a customer should do after seeing the post.",
    work: [
      ["Build a practical content plan", "We agree the offers, brand voice, platforms, approvals and publishing dates. A calendar identifies which content needs a shoot and which can use existing approved material."],
      ["Produce the assets", "We plan shot lists, edit vertical video, prepare post designs and captions, and confirm usage permissions for people or third-party material before publication."],
      ["Connect content to the shop floor", "Use the correct outlet, bookable time, product category and point of contact. We review enquiries, reservations or store responses alongside reach and engagement."]
    ],
    example: ["For a Prayagraj retail store", "A new-season reel can show the fit and fabric, identify the outlet carrying the stock and direct buyers to its WhatsApp number. Record requests about sizing and availability so the next shoot answers real buying questions."],
    faqs: [
      ["Can you handle both shooting and posting?", "Yes. On-location production, editing, design, publishing and community management can be scoped together. Shoot dates and the number of assets are agreed in advance."],
      ["What should a restaurant prepare for a shoot?", "Choose dishes the kitchen can serve consistently, confirm the reservation contact and decide when staff and tables are available. Share approved menu details before the captions are written."],
      ["Can brand design be included?", "Yes. Specify whether you need campaign artwork, social templates or a wider identity project. Print production and paid media are separate scope decisions."]
    ]
  },
  {
    slug: "crm-ai-automation", name: "CRM, custom software and AI automation", title: "CRM Development & AI Automation in Prayagraj",
    description: "Custom CRM and workflow automation for Prayagraj businesses. Plan lead ownership, staff handoffs and reporting around an actual operating process.",
    introduction: "When enquiries arrive by WhatsApp, phone and web, two team members can reply to the same person while another lead waits. We start with one workflow and agree who owns each step before designing custom software.",
    work: [
      ["Map the current process", "We document sources, staff roles, required fields, allowed data access and the point where a human makes a decision. The first version can focus on one team and one measurable delay."],
      ["Build the workflow and the handoff", "A CRM can assign leads, record follow-ups and distinguish enquiries that are open, qualified or closed. A website assistant can answer approved questions and pass exceptions to a person."],
      ["Validate with staff", "We test sample records, duplicate submissions, failed integrations and user permissions. The handover covers maintenance, hosting responsibilities and recovery when an integration is unavailable."]
    ],
    example: ["For a venue receiving event enquiries", "Record the event date, guest range and contact owner once. Let the team track a visit or quotation and flag enquiries awaiting a response. Staff still confirm availability and commercial terms."],
    faqs: [
      ["Do I need a new CRM to automate follow-ups?", "Sometimes the existing system can handle the work. We review its permissions, fields and available integrations before proposing a replacement."],
      ["What information can an AI assistant use?", "Use owner-approved service details, opening information and policies. Escalate uncertain answers, account-specific decisions and sensitive enquiries to staff."],
      ["How is a software project priced?", "We scope the users, workflows, integrations, implementation and ongoing hosting. The quote identifies both one-time work and recurring costs."]
    ]
  }
];

const guideForService: Record<ServiceId, string> = {
  performance: "paid-ads-lead-generation", local: "seo-local-search", website: "website-development",
  "seo-geo": "seo-local-search", "agentic-ai": "crm-ai-automation", social: "social-media-video"
};

export function servicePath(id: ServiceId) {
  return "/services/" + guideForService[id];
}
