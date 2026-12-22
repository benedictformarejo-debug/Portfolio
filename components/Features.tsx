import { CalendarDays, ClipboardList, LogIn, MessageCircle, ReceiptText, SlidersHorizontal, TrendingUp } from "lucide-react";

// Pieces of the app at different sizes, drifting past in a loop. `width` is the size on the page,
// `drop` how far each one hangs down, `size` the screenshot's own size and `corner` its rounded corner.
const panels = [
  { name: "Sign in", Icon: LogIn, src: "signin.png", size: [382, 528], corner: 16, width: 236, drop: 96, alt: "Sign in form with email and Google options" },
  { name: "Reservations", Icon: ClipboardList, src: "bookings.png", size: [728, 371], corner: 12, width: 540, drop: 0, alt: "Table of recent bookings with guest, room, amount and status" },
  { name: "Price", Icon: ReceiptText, src: "price.png", size: [474, 610], corner: 20, width: 300, drop: 56, alt: "Booking summary with dates, weekday discount and total" },
  { name: "Messages", Icon: MessageCircle, src: "chat.png", size: [358, 518], corner: 16, width: 258, drop: 0, alt: "A guest asking the front desk about early check-in" },
  { name: "Revenue", Icon: TrendingUp, src: "revenue.png", size: [728, 320], corner: 12, width: 470, drop: 130, alt: "Line chart of revenue over the last six months" },
  { name: "Dates", Icon: CalendarDays, src: "modal.png", size: [760, 641], corner: 20, width: 500, drop: 20, alt: "Calendar for choosing check-in and checkout dates" },
  { name: "Admin tools", Icon: SlidersHorizontal, src: "actions.png", size: [358, 410], corner: 12, width: 220, drop: 110, alt: "Shortcuts to reservations, rooms, users and finance" },
];

export default function Features() {
  return (
    <div className="strip" tabIndex={0} role="region" aria-label="Core features">
      <div className="strip-track">
        {/* The second copy makes the loop seamless. */}
        {[false, true].map((copy) => (
          <div className="strip-set" key={String(copy)} aria-hidden={copy || undefined}>
            {panels.map(({ name, Icon, src, size: [w, h], corner, width, drop, alt }) => (
              <figure key={name} style={{ width: `calc(${width}px * var(--fit))`, marginTop: `calc(${drop}px * var(--fit))` }}>
                <figcaption><Icon size={18} aria-hidden="true" />{name}</figcaption>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/oceano/${src}`} alt={copy ? "" : alt} width={w} height={h} style={{ borderRadius: `calc(${(corner * width) / w + 1}px * var(--fit))` }} />
              </figure>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
