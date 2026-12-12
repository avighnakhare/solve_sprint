export function PostponementBanner() {
  const message = (
    <span className="postponement-banner__item">
      <span className="postponement-banner__text">
        We apologize for the inconvenience, but due to unforeseen circumstances,{" "}
        <strong className="postponement-banner__highlight">
          the SolveSprint event scheduled for Sunday, December 13, 2026 has been
          postponed to January.
        </strong>{" "}
        We will post the new date right here as soon as it is confirmed.
      </span>
      <span className="postponement-banner__sep" aria-hidden="true">
        ·
      </span>
    </span>
  );

  return (
    <aside
      className="postponement-banner"
      aria-label="Event postponement announcement"
    >
      <div className="postponement-banner__inner">
        <div className="postponement-banner__label">
          <span className="postponement-banner__spark" aria-hidden="true">
            ✦
          </span>
          <span>Event Update</span>
        </div>
        <div className="postponement-banner__viewport">
          <div className="postponement-banner__track">
            <div className="postponement-banner__group">
              {message}
              {message}
            </div>
            <div className="postponement-banner__group" aria-hidden="true">
              {message}
              {message}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
