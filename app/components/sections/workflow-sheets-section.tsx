export function WorkflowSheetsSection() {
  return (
    <section className="work-showcase work-showcase-stone">
      <div className="work-showcase-inner">
        <div className="work-showcase-copy work-showcase-copy-rust work-showcase-copy-narrow">
          <h2 className="work-showcase-title-wrap">
            WORKFLOW AUTOMATION &amp;
            <br />
            PROCESS OPTIMIZATION
          </h2>
          <p>
            Developed a Google Sheets-based payment reminder workflow to notify
            management of upcoming payment deadlines, supporting proactive
            follow-ups and better financial oversight.
          </p>
        </div>
        <div className="work-showcase-visual work-showcase-visual-72">
          <img
            className="project-screenshot"
            src="/work-automation-sheets.jpg"
            alt="Google Sheets payment due notifications workflow showing trigger, date filter, Gmail notification, and payment tracker table"
            width={1380}
            height={600}
          />
        </div>
      </div>
    </section>
  );
}
