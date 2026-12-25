import type { Metadata } from "next";
import Mockup from "../../../components/Mockup";
import BreakIt from "../../../components/shookt/BreakIt";
import Logo from "../../../components/shookt/Logo";
import Strength from "../../../components/shookt/Strength";
import { wavePath } from "../../../components/shookt/wave";
import "../../../components/shookt/shookt.css";

export const metadata: Metadata = {
  title: "Shookt · Benedict Formarejo",
  description: "A website that answers “Did you feel that?” with live earthquake data for the Philippines.",
};

export default function Shookt() {
  return (
    <div className="page sk">
      <div className="sk-top">
        <div className="sk-name">
          <h1><Logo /></h1>
          <svg className="sk-line" viewBox="0 -100 1000 200" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d={wavePath(1000, 90)} /></svg>
        </div>
        <p>Did you feel that? A website that answers right away.</p>
      </div>
      <div className="sk-window">
        <Mockup kind="browser" address="Shookt" video="shookt" label="Shookt showing the latest earthquake, then a pen drawing two weeks of shaking" />
      </div>

      <div className="narrow">
        <p className="intro">
          When the ground moves, people want to know one thing first: was that an earthquake? Shookt opens with
          the answer in one sentence: how strong it was, where, when, and how far from you. Then it shows the
          map, the quakes before it, and what to do in the next one.
        </p>
        <div className="meta">
          <div><h3>Type</h3><p>Website for phones and computers</p></div>
          <div><h3>Role</h3><p>Idea, design choices and testing, built together with Claude</p></div>
          <div><h3>Status</h3><p>First version works with live data. Not online yet</p></div>
        </div>
      </div>

      <section>
        <div className="sk-ask">
          <h2>How strong is a 5.3?</h2>
          <p>The numbers look close together, but they aren’t. Each whole step up means waves 10 times bigger and about 32 times more energy. Drag to feel the difference.</p>
        </div>
        <Strength />
      </section>

      <section>
        <div className="sk-ask">
          <h2>Why draw it with a pen?</h2>
          <p>A list tells you what happened. The paper shows the rhythm: two quakes ten minutes apart on December 15, then a quiet week, then the 5.3 in red.</p>
        </div>
        <figure className="sk-paper">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/shookt/paper.jpg" alt="Fourteen lines, one per day from December 12 to 25. The pen jumps at each earthquake, and the last jump is red." width="1480" height="1216" loading="lazy" />
        </figure>
        <p className="sk-note">Drawn from each quake’s time and strength, magnitude 4 and up. These are not real seismograph recordings.</p>
      </section>

      <section>
        <div className="sk-ask">
          <h2>What if it breaks?</h2>
          <p>A shake can take the internet down with it. So I planned what the site says when it has no answer. Pick a problem to see the real message.</p>
        </div>
        <BreakIt />
      </section>

      <section>
        <div className="sk-ask">
          <h2>Wasn’t there already one?</h2>
          <p>Yes. I first called this Lindol, Filipino for earthquake, then found sites with that name doing a similar job with far more data. So I changed the name and kept mine simple: one clear answer first.</p>
        </div>
        <dl className="sk-facts">
          <div><dt>The two o’s</dt><dd>The first is you, the second is the quake. Its ripple reaches you and you wobble.</dd></div>
          <div><dt>It can’t predict</dt><dd>It shows quakes that already happened. New ones can take minutes or longer to appear.</dd></div>
          <div><dt>Where the data comes from</dt><dd>Live from the <a href="https://earthquake.usgs.gov/" target="_blank" rel="noopener noreferrer">U.S. Geological Survey</a>, checked again every minute. <a href="https://earthquake.phivolcs.dost.gov.ph/" target="_blank" rel="noopener noreferrer">PHIVOLCS</a> is the official source here.</dd></div>
          <div><dt>Your location stays with you</dt><dd>Pick a city or use your location. Either way, it’s saved only in your browser.</dd></div>
          <div><dt>Built with</dt><dd>Next.js, React and TypeScript. The map and the pen are drawn in code, without a map library.</dd></div>
          <div><dt>Next</dt><dd>Test it on real phones, then put it online.</dd></div>
        </dl>
      </section>
    </div>
  );
}
