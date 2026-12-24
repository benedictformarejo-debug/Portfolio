export type Part = "monitor" | "pc" | "keyboard" | "mouse" | "router" | "outlet";

export const PARTS: Record<Part, string> = {
  monitor: "Monitor", pc: "Computer", keyboard: "Keyboard", mouse: "Mouse", router: "Router", outlet: "Power plug",
};

export type Ticket = {
  from: string;
  message: string;
  cause: Part;
  clues: Record<Part, string>;
  todo: string; // what to do in the close-up
  thanks: string;
  lesson: string;
};

export const TICKETS: Ticket[] = [
  {
    from: "Front desk", message: "Help, my computer won’t turn on 😭", cause: "outlet",
    clues: {
      monitor: "The monitor is on. It says No signal, so the PC isn’t sending a picture.",
      pc: "You press the power button. No light and no fan, so it isn’t getting power.",
      keyboard: "No lights. It gets its power from the PC.",
      mouse: "Dead too. It also runs off the PC.",
      router: "The router is on, so the office still has power.",
      outlet: "Found it. The plug is halfway out.",
    },
    todo: "Drag the plug into the socket", thanks: "Omg, thank you!! 🙏", lesson: "Check the power first, even when it feels too simple.",
  },
  {
    from: "Accounting", message: "It says my password is wrong. It’s NOT wrong 😤", cause: "keyboard",
    clues: {
      monitor: "Wrong password, three times. They’re sure they typed it right.",
      pc: "The PC is running fine.",
      keyboard: "Found it. There’s a small green light on.",
      mouse: "The cursor moves. The mouse is fine.",
      router: "The internet is fine.",
      outlet: "Plugged in all the way this time.",
    },
    todo: "Tap the key that’s causing it", thanks: "…let’s never talk about this 😅", lesson: "Believe the person, then check what they can’t see.",
  },
  {
    from: "Sales", message: "The internet is gone and my meeting starts in 5 minutes!!", cause: "router",
    clues: {
      monitor: "Every page says No internet, so it isn’t just one website.",
      pc: "The PC is fine. It just can’t get online.",
      keyboard: "Caps Lock is off. Nice try.",
      mouse: "The mouse is fine.",
      router: "Found it. The light is red, so it’s stuck.",
      outlet: "The power is fine.",
    },
    todo: "Hold the button to restart it", thanks: "I’m in! You saved me 🎉", lesson: "Find out how much is broken before you touch anything.",
  },
];
