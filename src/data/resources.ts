export type ResourceStatus = "available" | "coming-soon" | "in-development";

export interface Resource {
  id: string;
  title: string;
  description: string;
  image: string;
  status: ResourceStatus;
}

export const RESOURCES: Resource[] = [
  {
    id: "fathers-guidebook",
    title: "Father's Guidebook",
    description:
      "A comprehensive guide for fathers leading their sons through the Lazarus journey.",
    image: "/images/fathers-guidebook.png",
    status: "available",
  },
  {
    id: "sons-guidebook",
    title: "Son's Guidebook",
    description:
      "Written for young men, this guidebook walks sons through each pillar of biblical manhood.",
    image: "/images/sons-guidebook.png",
    status: "available",
  },
  {
    id: "field-guide",
    title: "Field Guide",
    description:
      "A practical field companion for fathers and sons on the journey together.",
    image: "/images/field-guide.png",
    status: "available",
  },
  {
    id: "field-companion",
    title: "Field Companion",
    description:
      "A pocket-sized companion resource for daily reflection and application.",
    image: "/images/field-companion.png",
    status: "coming-soon",
  },
  {
    id: "study-series-1",
    title: "Pillar Study Series",
    description:
      "In-depth study guides exploring Courage, Discipline, Faith, and Integrity.",
    image: "/images/four-pillars.png",
    status: "coming-soon",
  },
  {
    id: "mentor-toolkit",
    title: "Mentor Toolkit",
    description:
      "Resources for church leaders and mentors equipping the next generation.",
    image: "/images/your-journey.png",
    status: "in-development",
  },
];

export const STATUS_LABELS: Record<ResourceStatus, string> = {
  available: "Available Now",
  "coming-soon": "Coming Soon",
  "in-development": "In Development",
};
