import "./styles/ticket2026.css";

export const Ticket2026 = () => {
  return (
    <div className="ticket-page">
      <div className="ticket-wrapper">
        <div className="ticket">
          <div className="ticket-left">
            <span className="label">ADMIT ONE</span>
            <h1>2026</h1>
            <p className="small">Valid for unlimited love, laughs &amp; memories</p>
          </div>

          <div className="ticket-divider" />

          <div className="ticket-right">
            <p className="title">Ticket to</p>
            <h2>Us</h2>

            <div className="details">
              <p><strong>Destination:</strong> Wherever we are together</p>
              <p><strong>Seat:</strong> By my side</p>
              <p><strong>Valid Until:</strong> Forever (renewed daily)</p>
            </div>

            <p className="note">
              No expiry. No conditions.
              Just you, me, and whatever comes next.
            </p>
          </div>
        </div>

        <p className="footer-text">
          Here’s to everything we haven’t done yet 🤍
        </p>
      </div>
    </div>
  );
};
