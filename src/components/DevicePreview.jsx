// A laptop, a tablet and a phone showing BuildNexa.
// The screens are actual BuildNexa screenshots (company names, GSTINs and org name replaced with
// placeholder data): buildnexa-previewsite.webp on the laptop and (cropped) on the tablet,
// buildnexa-previewsite-mobile.webp (the app's own mobile layout) on the phone.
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
            width="1365" height="680"
            alt="BuildNexa on a laptop: the Companies screen with its sidebar, summary cards and list"
          />
        </div>
        <div className="dp__base" aria-hidden="true" />
      </div>

      <div className="dp__tablet">
        <img
          className="dp__shot" loading="lazy" decoding="async"
          src="/assets/img/buildnexa-previewsite.webp"
          width="1365" height="680"
          alt="BuildNexa on a tablet"
        />
      </div>

      <div className="dp__phone">
        <img
          className="dp__shot" loading="lazy" decoding="async"
          src="/assets/img/buildnexa-previewsite-mobile.webp"
          width="251" height="540"
          alt="BuildNexa's mobile layout on a phone"
        />
      </div>
    </figure>
  );
}
