import type { Metadata } from "next";
import { SiExpo, SiReact, SiTypescript } from "react-icons/si";
import ColorTrip from "../../../components/kuyog/ColorTrip";
import PhotoDraw from "../../../components/kuyog/PhotoDraw";
import { places } from "../../../components/kuyog/places";
import PlaceSearch from "../../../components/kuyog/PlaceSearch";
import Wordmark from "../../../components/kuyog/Wordmark";
import Mockup from "../../../components/Mockup";
import "../../../components/kuyog/kuyog.css";

export const metadata: Metadata = {
  title: "Kuyog · Benedict Formarejo",
  description: "A trip planner that turns a barkada’s “drawing lang” into a real trip.",
};

const steps = [
  { video: "kuyog-friends", title: "Bring the barkada", text: "Add everyone, then tick each friend who says yes.", label: "The friends list for a Baguio trip" },
  { video: "kuyog-vote", title: "Vote on dates", text: "Longer bars mean more people are free. The best match is picked for you.", label: "A calendar with February 19 to 21 as the best match" },
  { video: "kuyog-places", title: "Choose where to stay", text: "One vote each. The favorite is easy to see.", label: "Three places to stay with their votes" },
  { video: "kuyog-trip", title: "See what’s left", text: "The photo fills with color as you go, and one tap reminds whoever is late.", label: "The Siargao trip with three of four steps done" },
];

const colors = [["Night", "#14213d"], ["Moonlight", "#c9dcff"], ["Mist", "#f3f6fb"], ["Coral", "#ff7f6b"]];

const tiles = [
  { name: "React Native", Icon: SiReact, bg: "#20232a", color: "#61DAFB" },
  { name: "Expo", Icon: SiExpo, bg: "#ffffff", color: "#000020" },
  { name: "TypeScript", Icon: SiTypescript, bg: "#3178C6", color: "#ffffff" },
];

export default function Kuyog() {
  return (
    <div className="page">
      <div className="kg-hero">
        <Mockup kind="phone" video="kuyog-trips" label="The Trips screen, with a real photo of Siargao on the main card" />
        <Mockup kind="phone"><div className="kg-open"><Wordmark id="kg-open" label="Kuyog’s opening screen" /></div></Mockup>
        <Mockup kind="phone" video="kuyog-ambag" label="The Ambag screen, where three friends still owe 1,000 pesos each" />
      </div>

      <div className="narrow">
        <h1 className="kg-title"><Wordmark id="kg-title" label="Kuyog" /></h1>
        <p className="subt">A trip planner for barkadas, and my first mobile app</p>
        <hr className="divider" />
        <p className="intro">
          In the Philippines, a trip that never happens is “drawing lang”, just a drawing. Kuyog, Bisaya
          for going together, helps a group of friends agree on dates, pick a place and settle
          the ambag, everyone’s share of the costs, so the trip actually happens.
        </p>
        <div className="meta">
          <div><h3>Type</h3><p>Mobile app for iPhone and Android</p></div>
          <div><h3>Role</h3><p>Idea, design direction and testing, built together with Claude</p></div>
          <div><h3>Status</h3><p>Still building. Not in the app stores yet</p></div>
        </div>
      </div>

      <div className="center">
        <h2>From drawing to real trip</h2>
        <p>Every trip starts as a pencil sketch of the place. Each finished step brings back more of the real photo. Tap the steps.</p>
      </div>
      <ColorTrip />

      <div className="center">
        <h2>Search it, and you can already see it</h2>
        <p>Type a place and real photos show up right away, even with no signal. It knows nicknames too, so try “elyu” or “bora”.</p>
      </div>
      <PlaceSearch />

      <div className="center">
        <h2>Your photos can be drawings too</h2>
        <p>Pick a photo and the app sketches it right on your phone, so it never gets uploaded. Drag the pencil.</p>
      </div>
      <PhotoDraw />

      <div className="center">
        <h2>Four small steps instead of 300 messages</h2>
        <p>A group chat is good for hyping up a trip. Kuyog is for deciding it.</p>
      </div>
      <ol className="kg-steps4">
        {steps.map(({ video, title, text, label }) => (
          <li key={video}><Mockup kind="phone" video={video} label={label} /><h3>{title}</h3><p>{text}</p></li>
        ))}
      </ol>

      <div className="kg-row">
        <div>
          <h2>No more awkward “uy, yung ambag mo”</h2>
          <p>Add what you paid for. Kuyog splits it evenly, shows who still owes you, and writes the reminder so you don’t have to. It looks good at night too.</p>
        </div>
        <Mockup kind="phone" video="kuyog-ambag-dark" label="The Ambag screen in dark mode" />
      </div>

      <div className="kg-brand">
        <Wordmark id="kg-brand" />
        <div>
          <h2>A name that holds on</h2>
          <p>The tail of the y reaches under the o and becomes the g, so the letters travel together. Those same last letters make the smiley on the app icon.</p>
          <ul>{colors.map(([name, color]) => <li key={name}><i style={{ background: color }} />{name}</li>)}</ul>
        </div>
      </div>

      <div className="two">
        <div>
          <span className="label">Built with</span>
          <h2>One codebase for iPhone and Android</h2>
          <p>I already knew React from the web, so I chose React Native with Expo. The new part was the phone itself: screens that slide, light vibrations, the photo picker and saving without internet.</p>
        </div>
        <div className="tiles">
          {tiles.map(({ name, Icon, bg, color }) => <b key={name} title={name} style={{ background: bg }}><Icon size={52} color={color} aria-label={name} /></b>)}
        </div>
      </div>

      <div className="insight">
        <span className="label">Behind it</span>
        <h2>Small choices that keep it simple</h2>
        <div className="three">
          <div><h3>The picture is the progress bar</h3><p>You can tell how close a trip is without reading a number.</p></div>
          <div><h3>Saved on your phone</h3><p>No account and no sign-up. For now, one person keeps the plan for the group.</p></div>
          <div><h3>Next: everyone on their own phone</h3><p>Invites and shared voting, so each friend can join the same trip.</p></div>
        </div>
      </div>
      <p className="mini-note" style={{ marginTop: 48 }}>Friends, trips and amounts are sample data.</p>
      <details className="kg-credits">
        <summary>Photo credits</summary>
        <p>Free photos from Wikimedia Commons, cropped and also turned into drawings. Each drawing has the same license as its photo.</p>
        <ul>
          {places.map(({ name, by, license, licenseUrl, page }) => (
            <li key={name}>
              <a href={page} target="_blank" rel="noopener noreferrer">{name}</a> by {by},{" "}
              {licenseUrl ? <a href={licenseUrl} target="_blank" rel="noopener noreferrer">{license}</a> : license}
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
