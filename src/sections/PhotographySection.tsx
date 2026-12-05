import { ArrowLeft, Camera } from "lucide-react";

const topics = [
  "Mobile photography",
  "Landscapes",
  "Architecture",
  "Nature",
  "Astrophotography",
];

export default function PhotographySection() {
  return (
    <section className="section section-photography" id="photography" data-reveal>
      <div className="section-shell photography-shell">
        <div className="photography-coming-grid">
          <div className="photography-coming-copy">
            <div className="photography-status">
              <span aria-hidden="true" />
              Gallery in progress
            </div>
            <p className="photography-eyebrow">
              <Camera size={14} strokeWidth={1.7} />
              08 / Photography
            </p>
            <h2>
              Stories in <span>light.</span>
              <br />
              Coming soon.
            </h2>
            <p className="photography-lede">
              I&apos;m putting together a collection of places, details and night
              skies seen through my lens.
            </p>
            <div className="photography-topics" aria-label="Gallery topics">
              {topics.map((topic) => (
                <span key={topic}>{topic}</span>
              ))}
            </div>
            <a className="photography-home" href="#home">
              <ArrowLeft size={15} />
              Back to home
            </a>
          </div>

          <div className="photography-stage" aria-hidden="true">
            <div className="photography-orbit photography-orbit--outer">
              <span />
            </div>
            <div className="photography-orbit photography-orbit--inner">
              <span />
            </div>
            <div className="photography-lens">
              <Camera size={46} strokeWidth={1} />
            </div>
            <div className="photography-stage-caption">
              <span>Mobile · Camera · Night sky</span>
              <span>Coming soon</span>
            </div>
          </div>
        </div>

        <div className="photography-bottomline">
          <span>Photography &amp; astrophotography</span>
          <span>Collection in progress</span>
        </div>
      </div>
    </section>
  );
}
