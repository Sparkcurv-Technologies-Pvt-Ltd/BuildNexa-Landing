import { DecorCrane, DecorNetwork } from "./Decor.jsx";
export default function Solutions() {
  return (
    <>
      {/* ============ SOLUTIONS ============ */}
      <section className="section solutions" id="solutions" aria-labelledby="solutions-title">
        <DecorNetwork side="right" />
        <DecorCrane side="left" />
        <div className="container">
          <div className="section-head">
            <span className="section-index">03</span>
            <p className="eyebrow" data-reveal>How it connects</p>
            <h2 id="solutions-title" className="section-title" data-split>The links that keep <em>every number honest.</em></h2>
          </div>
      
          <div className="solutions__layout">
            <div className="solutions__steps">
              <article className="sol-step is-active" data-step="0">
                <span className="sol-step__k">01 — Materials</span>
                <h3>Purchase order to progress</h3>
                <p>PO and GRN lines carry a WBS item, so ordered and received quantities fill the Materials DPR automatically. Cancel a document and the figures recalculate.</p>
              </article>
              <article className="sol-step" data-step="1">
                <span className="sol-step__k">02 — Subcontracts</span>
                <h3>Measured work to service bill</h3>
                <p>Work orders carry WBS items too. A JMR, capped at the work order quantity plus ten percent, becomes a service bill that books cost, splits retention and TDS, and moves the Construction DPR.</p>
              </article>
              <article className="sol-step" data-step="2">
                <span className="sol-step__k">03 — Control</span>
                <h3>Daily posting to clean close</h3>
                <p>Nine nightly integrity checks test journals, stock, GRIR, receivables, payables and duplicate postings. Errors surface the next morning, not at audit.</p>
              </article>
            </div>
      
            <div className="solutions__stage" aria-hidden="true">
              <div className="console">
                <div className="console__bar"><i></i><i></i><i></i><span>buildnexa / materials-dpr</span></div>
                <div className="console__body">
                  {/* state 0 */}
                  <div className="cstate is-active" data-state="0">
                    <div className="cstate__row">
                      <div className="kpi"><span>Qty ordered</span><b>1,240 t</b></div>
                      <div className="kpi"><span>Qty received</span><b>980 t</b></div>
                      <div className="kpi kpi--blue"><span>Pending</span><b>260 t</b></div>
                    </div>
                    <div className="chart">
                      <svg viewBox="0 0 300 120" preserveAspectRatio="none">
                        <path className="chart__area" d="M0 110 L30 95 L60 98 L90 80 L120 84 L150 62 L180 66 L210 45 L240 50 L270 30 L300 26 L300 120 L0 120Z"/>
                        <path className="chart__line" d="M0 110 L30 95 L60 98 L90 80 L120 84 L150 62 L180 66 L210 45 L240 50 L270 30 L300 26"/>
                        <path className="chart__line chart__line--muted" d="M0 112 L30 104 L60 100 L90 94 L120 90 L150 84 L180 78 L210 72 L240 68 L270 60 L300 56"/>
                      </svg>
                    </div>
                  </div>
                  {/* state 1 */}
                  <div className="cstate" data-state="1">
                    <div className="flow">
                      <div className="flow__node is-done"><b>Service requisition</b><span>Site</span></div>
                      <div className="flow__link"></div>
                      <div className="flow__node is-done"><b>Work order</b><span>Procurement</span></div>
                      <div className="flow__link"></div>
                      <div className="flow__node is-now"><b>Contractor JMR</b><span>Site</span></div>
                      <div className="flow__link flow__link--wait"></div>
                      <div className="flow__node"><b>Service bill</b><span>Accounts</span></div>
                    </div>
                    <div className="cstate__note"><span className="status-dot"></span> JMR within work-order quantity + 10%</div>
                  </div>
                  {/* state 2 */}
                  <div className="cstate" data-state="2">
                    <div className="sites">
                      <div className="site"><span>Journal balance</span><div className="meter"><span style={{ "--w": "100%" }}></span></div></div>
                      <div className="site"><span>Stock ties to ledger</span><div className="meter"><span style={{ "--w": "100%" }}></span></div></div>
                      <div className="site"><span>GRIR clearing</span><div className="meter"><span style={{ "--w": "100%" }}></span></div></div>
                      <div className="site"><span>No posting after period lock</span><div className="meter"><span style={{ "--w": "100%" }}></span></div></div>
                      <div className="site"><span>AR / AP control tie-out</span><div className="meter"><span style={{ "--w": "100%" }}></span></div></div>
                    </div>
                    <div className="cstate__note"><span className="status-dot"></span> Nightly integrity check · all passed</div>
                  </div>
                </div>
              </div>
              <div className="stage-orbit" data-parallax="-0.12"></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
