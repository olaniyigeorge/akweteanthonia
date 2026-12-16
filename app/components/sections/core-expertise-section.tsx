const expertise: [string, string[]][] = [
  [
    "Operations & Coordination",
    [
      "Workflow Management",
      "Task & Project Coordination",
      "Vendor & Team Liaison",
      "Process Improvement",
    ],
  ],
  [
    "Customer Experience",
    [
      "Multichannel Support",
      "Complaint Resolution",
      "Customer Retention",
      "Escalation Management",
    ],
  ],
  [
    "Executive & Admin Support",
    [
      "Calendar & Scheduling",
      "Documentation & Reporting",
      "Meeting Coordination",
      "Team Onboarding",
    ],
  ],
  [
    "Systems & Automation",
    [
      "CRM Administration",
      "Trello & Task Systems",
      "Workflow Automation",
      "SOP Development",
    ],
  ],
];

export function CoreExpertiseSection() {
  return (
    <section className="expertise-frame">
      <div className="section-inner">
        <h2>CORE EXPERTISE</h2>
        <div className="expertise-grid">
          {expertise.map(([title, items]) => (
            <article key={title}>
              <h3>{title}</h3>
              <ul>
                {items.map((item) => (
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
