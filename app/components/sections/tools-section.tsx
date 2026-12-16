const tools = [
  "Microsoft Office 365",
  "Slack",
  "Canva",
  "Pabbly Connect",
  "Google Workspace",
  "Notion",
  "Ruijie Reyee",
  "Zoom",
  "Trello",
  "UISP Network Management",
];

export function ToolsSection() {
  return (
    <section className="tools-frame" id="tools">
      <div className="section-inner">
        <h2>TOOLS</h2>
        <div className="tools-pills">
          {tools.map((tool) => (
            <span className="tool-pill" key={tool}>
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
