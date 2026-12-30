import { DecorHoist } from "./Decor.jsx";
export default function Why() {
  return (
    <>
      {/* ============ WHY ============ */}
      <section className="section why" id="why" aria-labelledby="why-title">
        <DecorHoist side="left" tone="light" />
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <span className="section-index">05</span>
              <h2 id="why-title" className="section-title" data-split>Why choose <em>BuildNexa</em></h2>
            </div>
            <p className="section-lead" data-reveal>Because one WBS link ties progress to money. That single discipline removes double entry, exposes leakage early and gives owners, project heads and accounts the same number at the same time.</p>
          </div>
      
          <div className="bento">
            <article className="bento__item bento__item--wide" data-reveal data-spot>
              <h3>Connected</h3>
              <p>DPR, procurement, stores, billing and ledger update one another.</p>
              <div className="bento__viz bento__viz--pulse" aria-hidden="true"><i></i><i></i><i></i></div>
            </article>
            <article className="bento__item" data-reveal style={{ "--d": ".08s" }} data-spot>
              <h3>Checked</h3>
              <p>Nine automated checks guard the books every night.</p>
            </article>
            <article className="bento__item" data-reveal style={{ "--d": ".12s" }} data-spot>
              <h3>Configurable</h3>
              <p>Approvals, numbering, tax codes and WBS templates follow your rules.</p>
            </article>
            <article className="bento__item" data-reveal style={{ "--d": ".16s" }} data-spot>
              <h3>Alert</h3>
              <p>Overdue work, low stock and expiring approvals announce themselves.</p>
              <div className="bento__viz bento__viz--speed" aria-hidden="true"><span></span></div>
            </article>
            <article className="bento__item bento__item--dark" data-reveal style={{ "--d": ".2s" }} data-spot>
              <h3>Practical</h3>
              <p>Import your existing Excel DPR trackers, with a preview before anything is created.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
