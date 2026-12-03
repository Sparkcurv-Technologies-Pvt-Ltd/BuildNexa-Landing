// A laptop, a tablet and a phone showing BuildNexa.
// The screens are actual BuildNexa screenshots of the Project 360 overview, one per device:
// buildnexa-previewsite.webp (laptop, 1366 px wide), buildnexa-previewsite-tablet.webp (tablet,
// 1280 px wide, shown cropped to the tablet's 4:3 screen) and buildnexa-previewsite-mobile.webp
// (the app's own mobile layout on a phone).
// Styles: device-preview.css. Everything is positioned in percentages of one box, so the whole
// group scales together and all three devices stay visible at every width.

export default function DevicePreview() {
  return (
    <figure className="dp" aria-label="BuildNexa on a laptop, tablet and phone">
      <span className="dp__glow" aria-hidden="true" />

      <div className="dp__laptop">
        <div className="dp__lid">
          <img
            className="dp__shot" loading="lazy" decoding="async"
            src="/assets/img/buildnexa-previewsite.webp"
            width="1366" height="679"
            alt="BuildNexa on a laptop: the Project 360 overview with its sidebar, progress, key metrics and quick actions"
          />
        </div>
        <div className="dp__base" aria-hidden="true" />
      </div>

      <div className="dp__tablet">
        <img
          className="dp__shot" loading="lazy" decoding="async"
          src="/assets/img/buildnexa-previewsite-tablet.webp"
          width="1280" height="644"
          alt="BuildNexa on a tablet: the Project 360 overview"
        />
      </div>

      <div className="dp__phone">
        <img
          className="dp__shot" loading="lazy" decoding="async"
          src="/assets/img/buildnexa-previewsite-mobile.webp"
          width="600" height="1304"
          alt="BuildNexa's mobile layout on a phone"
        />
      </div>
    </figure>
  );
}
