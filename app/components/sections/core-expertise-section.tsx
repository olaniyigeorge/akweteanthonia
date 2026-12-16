interface ExpertiseCategory {
  title: string;
  accent: "rust" | "dark";
  items: string[];
}

const expertise: ExpertiseCategory[] = [
  {
    title: "Operations &\nCoordination",
    accent: "rust",
    items: [
      "Workflow Management",
      "Task & Project Coordination",
      "Vendor & Team Liaison",
      "Process Improvement",
    ],
  },
  {
    title: "Customer Experience",
    accent: "dark",
    items: [
      "Multichannel Support",
      "Complaint Resolution",
      "Customer Retention",
      "Escalation Management",
    ],
  },
  {
    title: "Executive & Admin\nSupport",
    accent: "dark",
    items: [
      "Calendar & Scheduling",
      "Documentation & Reporting",
      "Meeting Coordination",
      "Team Onboarding",
    ],
  },
  {
    title: "Systems &\nAutomation",
    accent: "rust",
    items: [
      "CRM Administration",
      "Trello & Task Systems",
      "Workflow Automation",
      "SOP Development",
    ],
  },
];

export function CoreExpertiseSection() {
  return (
    <section className="expertise-frame" id="expertise">
      <div className="section-inner">
        <h2>CORE EXPERTISE</h2>
        <div className="expertise-grid">
          {expertise.map((category) => (
            <article
              key={category.title}
              className={`expertise-card expertise-card-${category.accent}`}
            >
              <h3>{category.title}</h3>
              <ul>
                {category.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
