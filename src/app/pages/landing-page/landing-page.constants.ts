import type { QuoteItem } from "../../components/expandable-quote/expandable-quote";

export const LANDING_PAGE_DESCRIPTION =
  "Compare 4,500+ cloud servers across 9 providers by price, specs, benchmarks and cost efficiency. Rightsize and modernize with open data and a public API.";

export const ADVISOR_QUOTE: QuoteItem = {
  short:
    "At Crayon, we use the Spare Cores Navigator dataset as a core part of our Performance Lab [...] It has become an essential asset in how we evaluate right-sizing opportunities.",
  full: [
    "At Crayon, we use the Spare Cores Navigator dataset as a core part of our Performance Lab, which helps our pre-sales teams identify better cloud infrastructure options for our customers.",
    "What truly stands out is the depth and granularity of the data. Because Spare Cores operates as a trusted, vendor-independent, open-source project, we get the unbiased transparency and technical foundation needed to build precise performance and cost-efficiency recommendations. It has become an essential asset in how we evaluate right-sizing opportunities.",
    "Beyond the data, Spare Cores has been an exceptional partner. Gergely and the team are highly responsive, collaborative, and technically strong. We deeply value this relationship and their commitment to helping us deliver better outcomes for our customers.",
  ],
  author: "Frederik Munthe",
  role: "Senior Global Director, FinOps Innovation",
  organization: "Crayon / SoftwareOne",
};

export const SERVICES_QUOTES: QuoteItem[] = [
  {
    short:
      "Once we tuned the CPU and Memory based on the actual usage, we were able to reduce our EC2 costs by 50%.",
    full: [
      "We run several ML pipelines that process high volumes of data daily. Initially, we over-provisioned CPU and memory to avoid performance issues—driving up AWS costs.",
      "The Resource Tracker has become an essential part of our production workflows. Once we tuned the CPU and Memory based on the actual usage, we were able to reduce our EC2 costs by 50%.",
      "[...]",
      "Today, it continues to help us stay efficient and cost-conscious by ensuring we use only the resources we truly need.",
    ],
    author: "Misael Ramírez Espinosa",
    role: "Data Engineer",
    organization: "Too Good To Go",
    organizationUrl: "https://www.toogoodtogo.com/en-us",
    label: "With our open-source Resource Tracker",
  },
  {
    short:
      "They brought stability and scalability to the platform, significantly reduced on-call incidents, and helped cut our cloud costs from $5,000 to $1,500 per month.",
    full: [
      "Gergely and his team played a key role in building and productionizing the infrastructure for our data science workflows.",
      "They brought stability and scalability to the platform, significantly reduced on-call incidents, and helped cut our cloud costs from $5,000 to $1,500 per month.",
      "Their work had a lasting impact.",
    ],
    author: "Nathan Janos",
    role: "Chief Data Officer",
    organization: "System1",
    organizationUrl: "https://system1.com",
    label: "From our founder's earlier work",
  },
];
