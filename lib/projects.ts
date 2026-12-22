export type Entry = {
  slug: string;
  name: string;
  sub: string;
  year?: string;
  group: "featured" | "craft" | "beyond";
  art: "phone" | "browser" | "wordmark";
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
    art: "phone",
    screen: "oceano-hero-phone",
    ratio: "4/5",
    col: 0,
    intro:
      "A resort booking platform where guests reserve rooms, staff answer questions in real time, and admins see how the resort is doing.",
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
    slug: "dealdough",
    name: "DealDOUGH",
    sub: "Web",
    group: "craft",
    art: "wordmark",
    wordmark: "DealDOUGH",
    ratio: "4/3.4",
    col: 1,
    intro: "A web project I built while learning full-stack development.",
  },
  {
    slug: "disaster-info",
    name: "Disaster Info App",
    sub: "Information app",
    group: "craft",
    art: "browser",
    ratio: "4/3",
    col: 1,
    intro:
      "An app that puts disaster information in one place so people can find it quickly.",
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
    col: 2,
    intro:
      "My senior high capstone: an attendance system that recognizes faces to record who is present.",
  },
  {
    slug: "scroll-animations",
    name: "Scroll Animations",
    sub: "Motion experiment",
    group: "beyond",
    art: "wordmark",
    wordmark: "Scroll",
    small: "motion",
    tint: "linear-gradient(160deg,#fdba74,#f472b6)",
    intro:
      "Experiments with scroll-driven motion, like a hero section where the sun moves as you scroll.",
  },
  {
    slug: "it-support",
    image: "/motortrade.png",
    name: "IT Support",
    sub: "MotorTrade",
    group: "beyond",
    art: "wordmark",
    wordmark: "IT Support",
    small: "MotorTrade",
    tint: "linear-gradient(160deg,#7dd3fc,#a5b4fc)",
    intro:
      "My first real IT work: as an assistant at MotorTrade during senior high school, I fixed broken PCs and helped staff with keyboard, mouse and internet problems.",
  },
  {
    slug: "ui-experiments",
    name: "UI Experiments",
    sub: "Interface details",
    group: "beyond",
    art: "wordmark",
    wordmark: "UI",
    small: "experiments",
    tint: "linear-gradient(160deg,#86efac,#38bdf8)",
    intro:
      "Small interface experiments I build to practice the details, like date pickers, chat and charts.",
  },
];

export const findEntry = (slug: string) => entries.find((e) => e.slug === slug);
