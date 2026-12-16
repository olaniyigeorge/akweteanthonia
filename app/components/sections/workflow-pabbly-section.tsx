export function WorkflowPabblySection() {
  return (
    <section className="work-showcase work-showcase-cream">
      <div className="work-showcase-inner">
        <div className="work-showcase-copy work-showcase-copy-rust work-showcase-copy-narrow">
          <h2 className="work-showcase-title-wrap">
            WORKFLOW AUTOMATION &amp;
            <br />
            PROCESS OPTIMIZATION
          </h2>
          <p>
            Automated ticket creation between Chatwoot and Trello, using Pabbly
            Connect. Allowing support conversations tagged &ldquo;Create
            Ticket&rdquo; to automatically generate Trello cards for tracking
            and follow-up.
          </p>
        </div>
        <div className="work-showcase-visual work-showcase-visual-78">
          <img
            className="project-screenshot"
            src="/work-automation-pabbly.jpg"
            alt="Pabbly Connect automation workflow linking Chatwoot conversations tagged Create Ticket to automatic Trello card creation"
            width={1469}
            height={543}
          />
        </div>
      </div>
    </section>
  );
}
