import type { IconName } from "./icons";

/**
 * Pictures on the cards in "More work". Every picture is a real screen, slide or page.
 * Work without one gets drawn notes instead, never a mocked-up screen.
 */
export type Shot = { src: string; text: string };
export type Note = { icon: IconName; text: string };
export type Pile = {
  /** Width divided by height, the same for every sheet in the pile. */
  ratio: number;
  phone?: boolean;
  credit?: string;
  sheets: (Shot | Note)[];
};

const shots = (name: string, ratio: number, texts: string[], extra?: Partial<Pile>): Pile => ({
  ratio,
  sheets: texts.map((text, i) => ({ src: `/shots/${name}-${i + 1}.webp`, text })),
  ...extra,
});
const notes = (sheets: Note[]): Pile => ({ ratio: 1.35, sheets });

export const piles: Record<string, Pile> = {
  "google-pay-trips": shots(
    "pay-trips",
    0.4726,
    [
      "The home screen, with trip mode turned on",
      "Who owes whom at the end of the trip",
      "Scanning to pay and picking what it's for",
    ],
    { phone: true },
  ),
  "flat-303-pantry": shots("pantry", 1.788, [
    "Every order for the month, and what the flatmate owes",
    "Where the money went, day by day",
    "Typing a shopping list to build the cart",
  ]),
  "guide-mode": shots("guide", 0.8, [
    "Guiding a parent through a video call",
    "Today: the camera points at the ceiling fan",
    "Guide Mode turns itself off on a payment screen",
  ]),
  "cook-of-the-house": shots(
    "cook",
    0.475,
    [
      "The cook's phone, in Hindi, with a voice button",
      "The householder's phone, the usual shop",
      "The limits the householder sets for the cook",
    ],
    { phone: true },
  ),
  "gwalior-sawari": shots("gwalior", 1.45, ["Picking a stop, a time and a vehicle", "The stops across Gwalior"], {
    credit: "Map © OpenStreetMap",
  }),
  chukta: notes([
    { icon: "receipt", text: "Add what you spent" },
    { icon: "iris-scan-target", text: "Or scan a payment screenshot" },
    { icon: "business-cash-scale-balance", text: "See who pays whom" },
  ]),
  skillaxy: shots("skillaxy", 1.6, ["The opening screen", "The map of careers"]),
  "oauth-setup-guides": shots("oauth", 1.6, ["The library of provider guides", "The guide for Google"]),
  "voice-agent": notes([
    { icon: "microphone", text: "faster-whisper writes down what you say" },
    { icon: "microprocessor-computer-chip-processor", text: "A local Ollama model answers" },
    { icon: "speaker", text: "Kokoro reads the answer out" },
  ]),
  "project-chat": shots("project-chat", 1.6, ["The sign-in screen a freelancer sees"]),
  "fridge-chef": shots("fridge", 1.6, ["The opening screen", "Adding what's in the fridge"]),

  trendtreasure: notes([
    { icon: "moving-walkway-luggage-1", text: "Onboarding for logistics partners" },
    { icon: "mobile-shopping-shop-basket", text: "Onboarding for shoppers" },
    { icon: "shop-like", text: "Onboarding for store owners" },
  ]),
  "urban-company": shots("urban", 1.5, ["Wireframes for booking a cook", "Scoring three ideas"]),
  zepto: shots("zepto", 1.475, [
    "The cover",
    "Wireframes for splitting an order",
    "Wireframes for tracking who owes what",
  ]),
  swiggy: shots("swiggy", 1.44, ["Wireframes for the food section", "Scoring five ideas", "AI search results"]),
  rapido: shots("rapido", 1.44, ["What metro tickets could earn", "How success would be measured"]),
  makemytrip: shots("mmt", 1.5, [
    "Results for a plain-English hotel search",
    "Scoring three ideas",
    "Wireframe of the hotel section",
  ]),

  irctc: shots("irctc", 1.905, ["The cover", "The shorter sign-up", "Today's sign-up form"]),
  "whatsapp-payments": shots("whatsapp", 1.781, [
    "Paying a share inside a group chat",
    "Three features to add",
    "The cover",
  ]),
  "amazon-prime": shots("prime", 1.781, [
    "Prime next to Netflix and Disney+ Hotstar",
    "The streaming plans compared",
    "The cover",
  ]),
  "linkedin-changes": shots("linkedin", 1.781, ["Three suggestions", "The change to expect from each", "The cover"]),
};
