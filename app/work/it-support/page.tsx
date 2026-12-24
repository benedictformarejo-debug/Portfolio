import type { Metadata } from "next";
import SoundSwitch from "../../../components/arcade/SoundSwitch";
import Crimp from "../../../components/fixit/Crimp";
import FixIt from "../../../components/fixit/FixIt";
import "../../../components/cards.css";
import "../../../components/fixit/fixit.css";
import "../../../components/fixit/crimp.css";

export const metadata: Metadata = {
  title: "Fix It · Benedict Formarejo",
  description: "Solve three office tech problems, then read about my IT support work immersion at MotorTrade.",
};

export default function ItSupport() {
  return (
    <div className="page">
      <div className="arc-top">
        <div><h1 className="title">Fix It</h1><p className="subt">Someone needs IT support. Today, that’s you.</p></div>
        <SoundSwitch />
      </div>
      <div className="play"><FixIt /></div>
      <section className="real" id="real-job">
        <h2>I did this for real.</h2>
        <p className="real-role">IT Support, MotorTrade <span>Senior high work immersion</span></p>
        <p>I fixed broken PCs and helped staff with keyboard, mouse and internet problems.</p>
        <div className="real-task">
          <b>60<small>sec</small></b>
          <p>Our final task was to crimp a network cable in 60 seconds.</p>
        </div>
      </section>
      <div className="crimp play"><Crimp /></div>
      <p className="mini-note fx-note">The three tickets are made up. The job and the 60 seconds were real.</p>
    </div>
  );
}
