import type { ServiceId } from "@amplifyworld/shared";

export type ServiceGuide = {
  slug: string;
  name: string;
  title: string;
  seoTitle?: string;
  description: string;
  introduction: string;
  work: [string, string][];
  example: [string, string];
  faqs: [string, string][];
};

export const serviceGuides: ServiceGuide[] = [
  {
    slug: "seo-local-search", name: "SEO and local search", title: "Local SEO Agency for Prayagraj Businesses", seoTitle: "Local SEO Agency in Prayagraj",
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
    slug: "website-development", name: "Website design and development", title: "Website Development Company for Growing Businesses", seoTitle: "Website Development Company",
    description: "Build a responsive, search-friendly website aligned with your business goals. Explore custom website development and discuss your project requirements.",
    introduction: "As a website development company, we design around the action your customer needs to take. For example, a hotel guest may open your website from Maps on a phone and go straight to the rooms, tariff information or booking link. We plan navigation around what a customer needs to do before choosing a layout or technology.",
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
    slug: "paid-ads-lead-generation", name: "Meta Ads, Google Ads and lead generation", title: "Performance Marketing Agency for Measurable Growth", seoTitle: "Performance Marketing Agency",
    description: "Plan and optimise paid campaigns around measurable leads, sales and acquisition costs. Explore performance marketing services for growing businesses.",
    introduction: "As a performance marketing agency, we connect paid media with conversion tracking and qualified customer outcomes. Google Search can reach someone already asking for your service. Instagram and Facebook can introduce an offer through a reel, image or message. We choose the channel around the offer, your service radius and the team answering enquiries.",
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
    slug: "social-media-video", name: "Social media, branding and video", title: "Social Media Marketing Agency for Growing Brands", seoTitle: "Social Media Marketing Agency",
    description: "Build a relevant social presence through content strategy, creative campaigns and audience insights. Explore social media marketing for your business.",
    introduction: "Our social media marketing services connect strategy, content creation, publishing and measurement. A café opening its evening service needs different footage from a clothing store announcing new stock. We plan shoots around the offer, the people available and what a customer should do after seeing the post.",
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
    slug: "crm-ai-automation", name: "CRM, custom software and AI automation", title: "CRM Development & AI Automation for Businesses", seoTitle: "CRM Development & AI Automation",
    description: "Custom CRM and workflow automation for growing businesses. Plan lead ownership, staff handoffs and reporting around an actual operating process.",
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
  },
{"slug":"seo","name":"SEO services","title":"SEO Services for Startups, Ecommerce and Businesses","seoTitle":"SEO Services for Businesses","description":"Improve organic visibility with technical SEO, keyword research, on-page optimisation and content strategy. Discuss an SEO plan for your business.","introduction":"Our SEO services help businesses improve organic search visibility by connecting the technical foundation of a site with content that answers buyer questions. We start by reviewing indexed pages, search demand, site navigation and conversion paths, then assign relevant keyword topics to distinct pages.","work":[["SEO audit and keyword strategy","Review Search Console data, indexed pages and customer intent. Create a page-level keyword map, separating informational research from commercial and transactional searches."],["On-page SEO and content","Improve titles, main headings, introductions, image descriptions, internal links and supporting content. Avoid forcing repeated phrases; each page should address a clear user need."],["Technical SEO and indexability","Review canonical URLs, redirects, crawlability, mobile layout, page loading and structured data. Ensure important service and product pages can be discovered through internal links."],["Content and reporting","Review search impressions, organic clicks, landing-page performance and qualified enquiries where measurable. For ecommerce, prioritize categories and products; for service companies, clarify capabilities and enquiry routes."]],"example":["SEO for a growing website","A first audit can reveal duplicate page topics, missing service information and navigation gaps. Fix these before producing large amounts of content and compare search and enquiry outcomes against a baseline."],"faqs":[["What is the difference between SEO and local SEO?","General SEO improves organic visibility across relevant search topics. Local SEO focuses on location-specific needs and eligible business profiles."],["Do you guarantee first-page rankings?","No. Search engines control rankings. We prioritize improvements and measure results."],["Do you also support AEO and GEO?","Yes. Useful answer-focused content and clear entity information support discovery, but citations are not guaranteed."]]},
{"slug":"app-development","name":"Mobile app development","title":"Mobile App Development Company","seoTitle":"Mobile App Development Company","description":"Plan a mobile app around user journeys, core functionality and business requirements. Explore app development services and discuss your project scope.","introduction":"AmplifyWorld can discuss mobile app development services for business and startup needs. We start with user requirements, device and platform expectations, integrations and operational constraints before agreeing whether a mobile web app, cross-platform app or another implementation is appropriate.","work":[["App discovery and planning","Define the problem, essential journeys, platform requirements and success measures. Decide which features belong in the first release."],["Design and development scope","Plan interfaces, accessibility, data storage, authentication and API integrations. Android, iOS and native platform requirements are assessed before making commitments."],["Testing and launch","Agree acceptance criteria and test supported devices, permissions, failure cases and data handling. Store submission responsibilities and approval risks are agreed separately."],["Maintenance and ongoing costs","Document hosting, updates, dependencies, support and data ownership. Distinguish implementation from recurring infrastructure and maintenance."]],"example":["A business workflow on mobile","If staff need to record leads or attendance on phones, start with a short task flow, secure user roles and reliable record history. A mobile-friendly web app may be enough; native device features should be justified."],"faqs":[["Can you build Android and iOS apps?","We assess required features, platform and distribution during discovery before confirming delivery scope."],["What affects app development costs?","Features, design complexity, backend integrations, platform choice, testing and support are key factors."],["Can I start with a prototype?","Yes. We can discuss an initial prototype and phased scope."]]}
];

const guideForService: Record<ServiceId, string> = {
  performance: "paid-ads-lead-generation", local: "seo-local-search", website: "website-development",
  "seo-geo": "seo", "agentic-ai": "crm-ai-automation", social: "social-media-video"
};

export function servicePath(id: ServiceId) {
  return "/services/" + guideForService[id];
}
