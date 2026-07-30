/** Domain taxonomy + domain-specific questions for the Start a Build brief. */

export type Question = {
  id: string;
  label: string;
  type: "text" | "textarea" | "select" | "multi";
  options?: string[];
  required?: boolean;
};

export type DomainSpec = {
  id: string;
  label: string;
  blurb: string;
  questions: Question[];
};

export const DOMAINS: DomainSpec[] = [
  {
    id: "software",
    label: "Intelligent Software",
    blurb: "Platforms, web & mobile products, data systems.",
    questions: [
      { id: "product_type", label: "Product type", type: "select", required: true, options: ["Web platform", "Mobile app", "Internal tool", "API / backend service", "Data platform"] },
      { id: "users", label: "Who are the primary users, and roughly how many?", type: "text" },
      { id: "integrations", label: "Systems it must integrate with", type: "multi", options: ["ERP", "CRM", "Payments", "Auth / SSO", "IoT telemetry", "Third-party APIs", "None yet"] },
      { id: "compliance", label: "Compliance or data-residency constraints", type: "text" },
    ],
  },
  {
    id: "ai",
    label: "AI Systems",
    blurb: "Models, agents, vision, forecasting, decision engines.",
    questions: [
      { id: "ai_type", label: "Type of AI capability", type: "multi", required: true, options: ["Computer vision", "NLP / LLM agents", "Forecasting", "Recommendation", "Anomaly detection", "Speech / audio"] },
      { id: "data_state", label: "Data readiness", type: "select", required: true, options: ["Labelled dataset ready", "Raw data, unlabelled", "Data collection not started", "Synthetic / simulated data"] },
      { id: "deployment", label: "Where must inference run?", type: "select", options: ["Cloud", "On-premise", "Edge device", "Hybrid"] },
      { id: "accuracy", label: "Accuracy / latency targets", type: "text" },
    ],
  },
  {
    id: "robotics",
    label: "Robotics",
    blurb: "Autonomous platforms, manipulators, perception stacks.",
    questions: [
      { id: "platform", label: "Robot platform", type: "select", required: true, options: ["Mobile robot / AMR", "Robotic arm / manipulator", "Drone / UAV", "Custom mechanism", "Undecided"] },
      { id: "environment", label: "Operating environment", type: "select", options: ["Indoor structured", "Indoor unstructured", "Outdoor", "Hazardous / industrial"] },
      { id: "autonomy", label: "Required autonomy level", type: "select", options: ["Teleoperated", "Assisted", "Semi-autonomous", "Fully autonomous"] },
      { id: "payload", label: "Payload, reach, speed or duty-cycle requirements", type: "text" },
    ],
  },
  {
    id: "automation",
    label: "Automation Solutions",
    blurb: "Industrial lines, process automation, control systems.",
    questions: [
      { id: "process", label: "Process to automate", type: "textarea", required: true },
      { id: "current", label: "How is it done today?", type: "select", options: ["Fully manual", "Partly automated", "Legacy system to replace", "Greenfield"] },
      { id: "control", label: "Control stack in place", type: "multi", options: ["PLC", "SCADA", "MES / ERP", "Custom controller", "None"] },
      { id: "throughput", label: "Throughput / cycle-time targets", type: "text" },
    ],
  },
  {
    id: "embedded",
    label: "Embedded Hardware",
    blurb: "Boards, firmware, sensing, connected devices.",
    questions: [
      { id: "stage", label: "Current stage", type: "select", required: true, options: ["Concept", "Proof of concept", "Prototype", "Design for manufacture", "Production revision"] },
      { id: "connectivity", label: "Connectivity", type: "multi", options: ["Wi-Fi", "BLE", "Cellular / LTE", "LoRa", "Ethernet", "Offline"] },
      { id: "power", label: "Power budget & form factor constraints", type: "text" },
      { id: "volume", label: "Expected production volume", type: "select", options: ["< 100 units", "100 – 1,000", "1,000 – 10,000", "10,000+"] },
    ],
  },
];

export const BUDGETS = ["< ₹5L", "₹5L – ₹25L", "₹25L – ₹1Cr", "₹1Cr – ₹5Cr", "₹5Cr+", "Not defined yet"];
export const TIMELINES = ["ASAP", "1 – 3 months", "3 – 6 months", "6 – 12 months", "Exploratory"];
export const URGENCY = ["Scoping", "Budget approved", "Vendor selection", "Critical / blocked"];
export const STATUSES = ["new", "reviewing", "scoped", "proposal_sent", "won", "archived"];
