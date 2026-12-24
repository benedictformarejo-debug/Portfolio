"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Bike, Coffee, Gamepad2, Headphones, Pizza, Rocket, RotateCcw } from "lucide-react";
import { saveBest, useSaved } from "./saved";
import { sounds } from "./sound";

const FACES = [
  { Icon: Gamepad2, name: "Gamepad", color: "#5f6fe8" }, { Icon: Coffee, name: "Coffee", color: "#b7723c" }, { Icon: Headphones, name: "Headphones", color: "#d6489a" },
  { Icon: Rocket, name: "Rocket", color: "#e8593b" }, { Icon: Pizza, name: "Pizza", color: "#d99012" }, { Icon: Bike, name: "Bike", color: "#1f9d6b" },
];
const PAIRS = FACES.length, CARDS = Array.from({ length: PAIRS * 2 }, (_, i) => i % PAIRS);
function shuffle(cards: number[]) {
  const deck = [...cards];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export default function Memory() {
  const [deck, setDeck] = useState<number[] | null>(null); // dealt on the first tap
  const [open, setOpen] = useState<number[]>([]); // the one or two cards being compared
  const [found, setFound] = useState<number[]>([]); // faces already matched
  const [moves, setMoves] = useState(0);
  const best = useSaved("memory");
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const won = found.length === PAIRS;

  const flip = (i: number) => {
    const cards = deck ?? shuffle(CARDS);
    if (!deck) setDeck(cards);
    if (open.includes(i) || found.includes(cards[i])) return;
    window.clearTimeout(timer.current);
    sounds.flip();
    if (open.length !== 1) return setOpen([i]); // a third tap closes the last two right away
    const turns = moves + 1;
    setMoves(turns);
    setOpen([open[0], i]);
    if (cards[open[0]] === cards[i]) {
      const all = [...found, cards[i]];
      setFound(all);
      setOpen([]);
      if (all.length === PAIRS) {
        saveBest("memory", turns, true);
        timer.current = window.setTimeout(sounds.win, 260);
      } else timer.current = window.setTimeout(() => sounds.match(all.length), 160);
    } else {
      timer.current = window.setTimeout(() => { setOpen([]); sounds.miss(); }, 850);
    }
  };
  const again = () => {
    window.clearTimeout(timer.current);
    sounds.tap();
    setOpen([]);
    setFound([]);
    setMoves(0);
    timer.current = window.setTimeout(() => setDeck(null), 420); // once every card has turned over
  };

  return (
    <section className="play-card arc-memory" aria-label="Memory">
      <header>
        <div><h2>Memory</h2><p role="status">{won ? `All matched in ${moves} moves` : moves ? `${moves} ${moves === 1 ? "move" : "moves"}` : best ? `Best ${best} moves` : "Find the pairs"}</p></div>
        <button type="button" className="me-again" aria-label="New game" onClick={again}><RotateCcw /></button>
      </header>
      <div className="me-grid" data-won={won}>
        {CARDS.map((_, i) => {
          const face = deck?.[i], matched = face !== undefined && found.includes(face), up = matched || open.includes(i);
          const { Icon, name, color } = FACES[face ?? 0];
          return (
            <button key={i} type="button" className="me-card" data-up={up} data-found={matched} aria-label={up ? `${name}${matched ? ", matched" : ""}` : `Card ${i + 1}, face down`} style={{ "--c": color, "--i": i } as CSSProperties} onClick={() => flip(i)}>
              <span className="me-flip"><i className="me-back" /><i className="me-face">{face !== undefined && <Icon />}</i></span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
