export type Entry = {
  slug: string;
  name: string;
  sub: string;
  year?: string;
  group: "featured" | "craft" | "beyond";
  art: "phone" | "browser" | "wordmark" | "icon";
  wordmark?: string;
  small?: string;
  ratio?: string; // card aspect ratio, e.g. "4/3"
  col?: 0 | 1 | 2; // column on the home grid
  intro: string;
  tint?: string; // thumbnail gradient for the "beyond" row
  video?: string; // e.g. "/videos/oceano.mp4"
  screen?: string; // clip played inside the device frame: a file name in public/videos, without .mp4
  image?: string; // e.g. "/images/oceano.png"
};

export const entries: Entry[] = [
  {
    slug: "oceano-con-vista",
    name: "Oceano Con Vista",
    sub: "Resort booking app",
    year: "Capstone",
    group: "featured",
    art: "browser",
    screen: "oceano-hero",
    ratio: "4/3",
    col: 0,
    intro:
      "A resort booking platform where guests reserve rooms, staff answer questions in real time, and admins see how the resort is doing.",
  },
  {
    slug: "kuyog",
    name: "Kuyog",
    sub: "Trip planner app",
    year: "In progress",
    group: "craft",
    art: "icon",
    ratio: "14/9",
    col: 1,
    intro: "A trip planner that turns a barkada’s “drawing lang” into a real trip.",
  },
  {
    slug: "shookt",
    name: "Shookt",
    sub: "Live earthquake site",
    year: "In progress",
    group: "craft",
    art: "browser",
    screen: "shookt",
    ratio: "4/3",
    col: 2,
    intro: "A website that answers “Did you feel that?” with live earthquake data for the Philippines.",
  },
  {
    slug: "expense-tracker",
    name: "Expense Tracker",
    sub: "Web app",
    group: "craft",
    art: "wordmark",
    wordmark: "Expense Tracker",
    ratio: "4/3",
    col: 0,
    intro:
      "A web app for tracking where your money goes, built to make logging an expense quick.",
  },
  {
    slug: "face-attendance",
    name: "Face Recognition Attendance",
    sub: "Senior high capstone",
    group: "craft",
    art: "wordmark",
    wordmark: "FaceTrack",
    small: "Attendance",
    ratio: "4/3.4",
    col: 1,
    intro:
      "My senior high capstone: an attendance system that recognizes faces to record who is present.",
  },
  {
    slug: "one-tap",
    name: "One Tap",
    sub: "How a booking works",
    group: "beyond",
    art: "wordmark",
    wordmark: "One tap",
    tint: "linear-gradient(160deg,#fdba74,#f472b6)",
    intro: "What happens after a guest taps Confirm Booking on Oceano Con Vista, told by scrolling.",
  },
  {
    slug: "it-support",
    name: "Fix It",
    sub: "IT support at MotorTrade",
    group: "beyond",
    art: "wordmark",
    wordmark: "Fix It",
    small: "IT support",
    tint: "linear-gradient(160deg,#7dd3fc,#a5b4fc)",
    intro:
      "My first real IT work: as an assistant at MotorTrade during senior high school, I fixed broken PCs and helped staff with keyboard, mouse and internet problems.",
  },
  {
    slug: "tiny-arcade",
    name: "Tiny Arcade",
    sub: "Three mini games",
    group: "beyond",
    art: "wordmark",
    wordmark: "Arcade",
    tint: "linear-gradient(160deg,#86efac,#38bdf8)",
    intro: "Three small games with sounds made in code: stack the blocks, test your reactions and match the pairs.",
  },
];

export const findEntry = (slug: string) => entries.find((e) => e.slug === slug);
