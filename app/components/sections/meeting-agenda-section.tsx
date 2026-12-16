export function MeetingAgendaSection() {
  return (
    <section className="work-showcase work-showcase-stone">
      <div className="agenda-inner">
        <div className="agenda-copy">
          <h2>MEETING AGENDA</h2>
          <p>
            Prepared and structured professional meeting agendas that support
            effective time management, team collaboration, and productive
            decision-making.
          </p>
        </div>
        <div className="agenda-visual">
          <img
            className="project-screenshot agenda-doc"
            src="/work-meeting-agenda.jpg"
            alt="Team Meeting Agenda document detailing meeting title, attendees, and timed discussion items"
            width={804}
            height={558}
          />
          <a
            className="agenda-view-button"
            href="mailto:akwetekayi@gmail.com?subject=Meeting%20agenda"
          >
            View
          </a>
        </div>
      </div>
    </section>
  );
}
