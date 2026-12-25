import type { Entry } from "../lib/projects";
import AppIcon from "./kuyog/AppIcon";
import Mockup from "./Mockup";

type Props = Pick<Entry, "art" | "wordmark" | "small" | "video" | "image" | "screen"> & {
  alt?: string;
};

export default function DeviceMedia({ art, wordmark, small, video, image, screen, alt = "" }: Props) {
  if (video) {
    return <video className="media" src={video} autoPlay muted loop playsInline preload="metadata" />;
  }
  if (image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="media" src={image} alt={alt} />;
  }
  if (art === "phone") return <Mockup kind="phone" video={screen} label={alt} />;
  if (art === "icon") return <AppIcon label={alt} />;
  if (art === "browser") return <Mockup kind="browser" video={screen} label={alt} address={alt} />;
  return (
    <div className="wm">
      {wordmark}
      {small && <small>{small}</small>}
    </div>
  );
}
