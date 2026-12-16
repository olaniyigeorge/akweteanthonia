export function ToolsSection() {
  return (
    <section className="tools-frame">
      <div className="tools-inner">
        <h2>TOOLS</h2>
        <div className="tools-showcase-grid">
          <div className="tool-card">
            <img
              src="/tool-m365.jpg"
              alt="Microsoft Office 365"
              width={459}
              height={243}
            />
          </div>
          <div className="tool-card">
            <img src="/tool-slack.jpg" alt="Slack" width={449} height={226} />
          </div>
          <div className="tool-card-pair">
            <img src="/tool-canva.jpg" alt="Canva" width={244} height={248} />
            <img
              src="/tool-pabbly.jpg"
              alt="Pabbly Connect"
              width={240}
              height={242}
            />
          </div>

          <div className="tool-card">
            <img
              src="/tool-google-workspace.jpg"
              alt="Google Workspace"
              width={463}
              height={270}
            />
          </div>
          <div className="tool-card">
            <img src="/tool-notion.jpg" alt="Notion" width={489} height={250} />
          </div>
          <div className="tool-card">
            <img
              src="/tool-ruijie.jpg"
              alt="Ruijie Reyee"
              width={456}
              height={232}
            />
          </div>

          <div className="tool-card">
            <img src="/tool-zoom.jpg" alt="Zoom" width={467} height={249} />
          </div>
          <div className="tool-card">
            <img src="/tool-trello.jpg" alt="Trello" width={458} height={235} />
          </div>
          <div className="tool-card">
            <img
              src="/tool-uisp.jpg"
              alt="UISP Network Management"
              width={409}
              height={234}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
