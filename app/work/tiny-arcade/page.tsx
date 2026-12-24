import type { Metadata } from "next";
import Memory from "../../../components/arcade/Memory";
import Reaction from "../../../components/arcade/Reaction";
import SoundSwitch from "../../../components/arcade/SoundSwitch";
import Stack from "../../../components/arcade/Stack";
import "../../../components/cards.css";
import "../../../components/arcade/arcade.css";

export const metadata: Metadata = {
  title: "Tiny Arcade · Benedict Formarejo",
  description: "Three small games: stack the blocks, test your reactions and match the pairs.",
};

export default function TinyArcade() {
  return (
    <div className="page">
      <div className="arc-top">
        <div><h1 className="title">Tiny Arcade</h1><p className="subt">Three small games. Beat your best.</p></div>
        <SoundSwitch />
      </div>
      <div className="play">
        <Stack />
        <Reaction />
        <Memory />
      </div>
    </div>
  );
}
