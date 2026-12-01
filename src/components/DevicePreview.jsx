// A laptop, a tablet and a phone showing BuildNexa, with a site engineer standing beside them.
// The screens are actual BuildNexa screenshots (company names, GSTINs and org name replaced with
// placeholder data): buildnexa-previewsite.webp on the laptop and (cropped) on the tablet,
// buildnexa-previewsite-mobile.webp (the app's own mobile layout) on the phone.
// engineer.webp is a stock photo with its background removed (credit in README.md).
// Styles: device-preview.css. Everything is positioned in percentages of one box, so the whole
// group scales together and all three devices stay visible at every width.

export default function DevicePreview() {
  return (
    <figure className="dp" aria-label="BuildNexa on a laptop, tablet and phone">
      <span className="dp__glow" aria-hidden="true" />

      <img
        className="dp__engineer" loading="lazy" decoding="async"
        src="/assets/img/engineer.webp"
        srcSet="/assets/img/engineer-420.webp 420w, /assets/img/engineer.webp 681w"
        sizes="(max-width: 640px) 70vw, 420px"
        width="681" height="1016"
        alt="Site engineer in a red hard hat, facing the camera and smiling"
      />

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
