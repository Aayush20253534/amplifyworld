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
    description: "Local SEO, Google Business Profile and useful search content for Prayagraj businesses. Learn how we review visibility and enquiries.",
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
    description: "Build a responsive, search-friendly website for your business. Explore custom website development and discuss your project scope.",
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
    slug: "paid-ads-lead-generation", name: "Meta Ads, Google Ads and lead generation", title: "Performance Marketing Agency for Measurable Growth", seoTitle: "Performance Marketing Company in Delhi NCR",
    description: "Plan paid campaigns around qualified leads, sales and acquisition costs. Explore performance marketing for growing businesses.",
    introduction: "As a performance marketing company in Delhi NCR, AmplifyWorld helps you use paid ads to reach buyers and track leads and sales. Google Search reaches people who already need your service. Meta Ads can show your offer to new buyers on Facebook and Instagram. We plan each test around your goals, budget and sales team.",
    work: [
      ["Define a lead before spending", "We agree what a qualified enquiry looks like, where it should arrive, who responds and how sales outcomes will be recorded."],
      ["Build the offer and test it", "For Google Ads we group related search terms, review irrelevant searches and match the landing page to intent. For Meta we test distinct creative messages against the same business objective."],
      ["Report beyond the first click", "We track clicks, real chats, good leads and booked calls as separate steps. Your report shows what the ads cost and what they achieved. Fees and ad spend are listed on their own."],
      ["How to choose the best performance marketing company", "Ask how the agency tracks leads, sales and return on ad spend (ROAS). Check its work and how it tests new ads. You should know who owns the ad accounts, what each report shows and what the fees cover."]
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
    description: "Build your social media presence with a content plan, original creative and audience insights. Explore social media marketing services.",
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
    description: "Explore custom CRM and workflow automation for businesses. Organise leads, staff handoffs and reporting around your sales process.",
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
{"slug":"seo","name":"SEO services","title":"SEO Services for Startups, Ecommerce and Businesses","seoTitle":"SEO Company in Delhi NCR | SEO Services","description":"Improve organic visibility through technical SEO, keyword research, on-page optimisation and useful content. Discuss an SEO plan.","introduction":"AmplifyWorld is an SEO company in Delhi NCR. We help buyers find your website when they search for the products or services you sell. We start with a site audit, a keyword plan and a review of the pages Google can find. Then we fix site issues and build useful content.","work":[["SEO audit and keyword strategy","Check which pages Google knows about and what people search for. Group those search terms by the needs of the buyer. Give each key topic a clear page."],["On-page SEO and content","Write clear titles and headings. Answer the questions buyers ask. Link to useful pages on your site and describe meaningful images. Use keywords where they fit naturally."],["Technical SEO and indexability","Check page links, redirects and mobile loading. Use the right canonical URL for each page. Make sure Google can find your key service and product pages. Add structured data that matches the facts on the site."],["Content and reporting","Track search views, clicks and leads where the data is available. For online stores, focus on products and categories. For service firms, make it clear what you do and how buyers can get in touch."]],"example":["SEO for a growing website","A first audit can reveal duplicate page topics, missing service information and navigation gaps. Fix these before producing large amounts of content and compare search and enquiry outcomes against a baseline."],"faqs":[["How do I choose a top SEO company?","Look for clear audit findings, useful content, real project examples and reports from Search Console. Ask how the team measures leads and what it will do each month. Avoid anyone who promises a guaranteed first-place rank."],["What is the difference between SEO and local SEO?","SEO helps people find your site in search. Local SEO helps people find businesses in the areas where they need a service."],["Do you guarantee first-page rankings?","No. Search engines control rankings. We prioritize improvements and measure results."],["Do you also support AEO and GEO?","Yes. Useful answer-focused content and clear entity information support discovery, but citations are not guaranteed."]]},
{"slug":"app-development","name":"Mobile app development","title":"Mobile App Development Company","seoTitle":"Mobile App Development Company","description":"Plan a mobile app around user needs, essential features and business goals. Explore app development services and discuss project scope.","introduction":"AmplifyWorld can discuss mobile app development services for business and startup needs. We start with user requirements, device and platform expectations, integrations and operational constraints before agreeing whether a mobile web app, cross-platform app or another implementation is appropriate.","work":[["App discovery and planning","Define the problem, essential journeys, platform requirements and success measures. Decide which features belong in the first release."],["Design and development scope","Plan interfaces, accessibility, data storage, authentication and API integrations. Android, iOS and native platform requirements are assessed before making commitments."],["Testing and launch","Agree acceptance criteria and test supported devices, permissions, failure cases and data handling. Store submission responsibilities and approval risks are agreed separately."],["Maintenance and ongoing costs","Document hosting, updates, dependencies, support and data ownership. Distinguish implementation from recurring infrastructure and maintenance."]],"example":["A business workflow on mobile","If staff need to record leads or attendance on phones, start with a short task flow, secure user roles and reliable record history. A mobile-friendly web app may be enough; native device features should be justified."],"faqs":[["Can you build Android and iOS apps?","We assess required features, platform and distribution during discovery before confirming delivery scope."],["What affects app development costs?","Features, design complexity, backend integrations, platform choice, testing and support are key factors."],["Can I start with a prototype?","Yes. We can discuss an initial prototype and phased scope."]]}
];

const guideForService: Record<ServiceId, string> = {
  performance: "paid-ads-lead-generation", local: "seo-local-search", website: "website-development",
  "seo-geo": "seo", "agentic-ai": "crm-ai-automation", social: "social-media-video"
};

export function servicePath(id: ServiceId) {
  return "/services/" + guideForService[id];
}
