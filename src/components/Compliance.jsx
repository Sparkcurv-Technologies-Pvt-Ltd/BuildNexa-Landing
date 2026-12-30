export default function Compliance() {
  return (
    <>
      {/* ============ INDIA BAND ============ */}
      <section className="local" aria-labelledby="local-title">
        <div className="container">
          <div className="local__inner" data-reveal>
            <div className="local__col">
              <h2 id="local-title" className="local__title">Built for how contracting works here. <em>Compliance and billing, handled natively.</em></h2>
              <p className="local__lead">RA bills, retention, GST, TDS and an auditor who wants Tally. BuildNexa was built in this grammar, not translated into it.</p>
            </div>
            <ul className="points points--two">
              <li><b>RA billing</b><span>Contract value multiplied by cumulative percentage complete, less amounts already billed.</span></li>
              <li><b>Tax</b><span>GST tax codes and a TDS register for 194C, 194I, 194J and 194Q, with retention and TDS defaults per client.</span></li>
              <li><b>Control</b><span>Statutory approval expiry alerts, period lock, year end and a complete audit log.</span></li>
              <li><b>Familiar tools</b><span>Tally compatible XML export, Excel workbook import, CSV export, WhatsApp reminders and email approvals.</span></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
