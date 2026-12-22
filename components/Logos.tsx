import type { IconType } from "react-icons";
import { AiFillOpenAI } from "react-icons/ai";
import { SiClaude, SiGooglegemini } from "react-icons/si";

type Logo = { name: string; Icon: IconType; bg: string; color: string };

export const AI: Logo[] = [
  { name: "Claude", Icon: SiClaude, bg: "#D97757", color: "#ffffff" },
  { name: "ChatGPT", Icon: AiFillOpenAI, bg: "#ffffff", color: "#000000" },
  { name: "Gemini", Icon: SiGooglegemini, bg: "#ffffff", color: "#4285F4" },
];

// App-icon tiles that sit inline with text, slightly tilted; they straighten on hover.
export default function Logos({ items }: { items: Logo[] }) {
  return (
    <span className="logos">
      {items.map(({ name, Icon, bg, color }) => (
        <span key={name} className="logo" role="img" aria-label={name} title={name} style={{ background: bg }}>
          <Icon color={color} aria-hidden="true" />
        </span>
      ))}
    </span>
  );
}
