import { DecorBeam } from "./Decor.jsx";
import DevicePreview from "./DevicePreview.jsx";

export default function Cta() {
  return (
    <>
      {/* ============ CTA ============ */}
      <section className="cta" aria-labelledby="cta-title">
        <DecorBeam edge="top" />
        <div className="lamp" aria-hidden="true" data-inview><div className="lamp__glow"></div><div className="lamp__cone"></div><div className="lamp__line"></div></div>
        <div className="cta__rings" aria-hidden="true" data-parallax="0.1"><i></i><i></i><i></i><i></i></div>
        <div className="cta__marquee" aria-hidden="true">
          <div className="cta__marquee-track"><span>Let's build — Let's build — Let's build — Let's build — </span><span>Let's build — Let's build — Let's build — Let's build — </span></div>
        </div>
        <div className="container cta__content">
          <h2 id="cta-title" className="cta__title" data-split>Have something ambitious in mind? <em>Let us engineer it together.</em> <span className="emoji" aria-hidden="true">🤝</span></h2>
          <p className="cta__lead" data-reveal>See BuildNexa on your own projects, in a walkthrough built around how your teams work today.</p>

          <DevicePreview />

          <div className="cta__actions" data-reveal style={{ "--d": ".3s" }}>
            <a href="#contact" className="btn btn--primary btn--xl" data-magnetic><span>Book my walkthrough</span><svg className="btn__icon" aria-hidden="true"><use href="#i-arrow"/></svg></a>
            <a href="mailto:hello@buildnexa.io" className="cta__mail">hello@buildnexa.io</a>
          </div>
        </div>
      </section>
    </>
  );
}
