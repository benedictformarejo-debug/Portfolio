import type { Metadata } from "next";
import Mockup from "../../../components/Mockup";
import TapBook from "../../../components/TapBook";

export const metadata: Metadata = {
  title: "One Tap · Benedict Formarejo",
  description: "What happens after a guest taps Confirm Booking on Oceano Con Vista, one step at a time.",
};

export default function OneTap() {
  return <TapBook sheet={<Mockup kind="phone" video="oceano-tap" />} receipt={<Mockup kind="phone" video="oceano-receipt" />} />;
}
