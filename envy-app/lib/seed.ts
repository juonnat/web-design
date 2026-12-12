import type { AppData, DateIdea, Item, Love, Reminder, Situation } from "./types";

// Seed ids are fixed strings so "reset to starting content" is deterministic
// and today's checkmarks survive a reload.
const items = (prefix: string, texts: string[]): Item[] =>
  texts.map((text, i) => ({ id: `${prefix}-${i + 1}`, text }));

const WATER = "Fill her water bottle with something different";

export function seedData(): AppData {
  return {
    version: 1,
    routine: {
      weekday: {
        morning: items("wd-m", [
          "Get up before she does",
          "Set up both our work environments",
          "Take the morning call in bed so she can lay on me",
          "Set up both toothbrushes (if we agreed last night)",
          WATER,
        ]),
        afternoon: items("wd-a", [
          "Show interest and love while she's working",
          "No calls after the alarm",
          "Plan the break before she has to",
        ]),
        evening: items("wd-e", [
          "If she's tired: nap together",
          "If she's hungry: food first",
          "Have a cozy plan ready",
          "Have a bigger backup plan ready",
        ]),
        night: items("wd-n", [
          "Agree on tomorrow's toothbrush setup",
          "Wind down together, no stressors",
        ]),
      },
      weekend: {
        morning: items("we-m", [
          "No stressors, no rushing. It's our time",
          WATER,
          "Romanticize the day",
        ]),
        afternoon: items("we-a", [
          "Make tonight's plan",
          "Have a backup plan ready",
        ]),
        evening: items("we-e", [
          "Make the afternoon's plan happen",
          "Keep it romantic",
        ]),
        night: items("we-n", [
          "Our nighttime routine",
          "Agree on tomorrow's toothbrush setup",
        ]),
      },
    },

    situations: situations(),

    checklist: items("cl", [
      "Ask how she slept",
      "Ask what she learned today",
      "Show affection she didn't have to start",
      "Make her laugh",
      "Be present, phone down",
      "Take a picture or video of us",
    ]),

    reminders: reminders(),

    drinks: items("dr", [
      "Lemon and cucumber",
      "Strawberry and basil",
      "Iced green tea",
      "Orange slices and mint",
      "Frozen berries as ice cubes",
      "Coconut water",
      "Watermelon chunks",
      "Peach iced tea",
      "Lime and a little honey",
      "Pineapple and mint",
    ]),

    dates: dates(),

    loves: loves(),

    checks: { date: "", done: [] },
  };
}

function situations(): Situation[] {
  const s = (id: string, title: string, subtitle: string, steps: string[]): Situation => ({
    id,
    title,
    subtitle,
    steps: items(`${id}-s`, steps),
  });
  return [
    s("hungry", "She's hungry, cold or tired", "She gets moody. Fix it first.", [
      "Don't take the mood personally. It's her body talking.",
      "Hungry: get her food or a snack she likes right now. Cake pops, never cookies.",
      "Cold: blanket, hoodie, heat up, warm her hands in yours.",
      "Tired: offer a nap, dim things down, take something off her plate.",
      "Fix it before you bring up anything else.",
      "Check in after: “Feeling better?”",
    ]),
    s("argued", "We just argued", "Take the initiative. Come back first.", [
      "Don't wait for her to come to you.",
      "Come back into the room.",
      "Sit close and lower your voice.",
      "If you're hurt, say it plainly: “That hurt me, and I want us to be okay.”",
      "Listen to her side before you defend yours.",
      "Decide together what happens next.",
      "End with affection she didn't have to start.",
    ]),
    s("heated", "I'm getting heated", "Calm down before you say anything.", [
      "Stop talking, even mid-sentence.",
      "Say: “I need a minute so I don't say this wrong.”",
      "Breathe in for 4, hold for 4, out for 6. Five times.",
      "Cold water on your hands or face.",
      "Ask yourself what you actually need her to understand.",
      "Come back within 20 minutes. Don't leave it hanging.",
    ]),
    s("stressed", "I'm stressed from outside stuff", "Keep it out of our time. That's her boundary.", [
      "Name it to yourself: this isn't about her.",
      "Leave it at the door. Phone down, work closed.",
      "If you need to vent, ask first and keep it short.",
      "Don't let it set the mood for the evening.",
      "Go back to the plan you made for the two of you.",
    ]),
    s("upset", "She's upset", "Hug first. Talk after.", [
      "Hug her before you say anything.",
      "Don't fix and don't explain. Just hold her.",
      "Ask: “Do you want to talk about it, or just be close?”",
      "Check whether she's hungry, cold or tired.",
      "Stay present. Phone away.",
    ]),
    s("goodbyes", "Before work, breaks, stores, the car", "The small moments, every time.", [
      "Kiss her bye before work.",
      "Kiss her bye before every break.",
      "Open her door.",
      "Offer to drive.",
      "Going into a store? Ask if she wants anything.",
    ]),
  ];
}

function reminders(): Reminder[] {
  return [
    {
      id: "r-anniversary",
      title: "Monthly anniversary",
      note: "Plan something for us today.",
      repeat: "monthly",
      day: 25,
      time: "09:00",
      headsUpDays: 1,
    },
    {
      id: "r-birthday",
      title: "Envy's birthday",
      note: "Her birthday is February 28.",
      repeat: "yearly",
      month: 2,
      day: 28,
      time: "09:00",
      headsUpDays: 7,
    },
    {
      id: "r-water",
      title: "Fill her water bottle",
      note: "Something different each time. Today's idea is in the Envy app.",
      repeat: "daily",
      time: "07:30",
      headsUpDays: 0,
    },
    {
      id: "r-note",
      title: "Secret note on her desk",
      note: "Leave it before she starts work.",
      repeat: "weekly",
      weekday: 1,
      time: "07:45",
      headsUpDays: 0,
    },
  ];
}

function dates(): DateIdea[] {
  const d = (id: string, tier: DateIdea["tier"], idea: string, dress: DateIdea["dress"], backup: string): DateIdea => ({
    id,
    tier,
    idea,
    dress,
    backup,
  });
  return [
    d("d-f1", "free", "Conspiracy night: pick a rabbit hole, make tea, debate it on the floor under blankets", "Comfy",
      "Put on a documentary about it and pause to argue."),
    d("d-f2", "free", "Sunset walk somewhere we've never been, phones away except for pictures", "Casual cute",
      "Raining? Watch the sunset from the car with the heat on."),
    d("d-f3", "free", "Blanket-fort picnic in the living room", "Comfy",
      "Picnic on the bed with whatever's in the kitchen."),
    d("d-f4", "free", "Photo walk: we each take ten pictures of the other, then pick favorites", "Casual cute",
      "Do it at home in the room with the best light."),

    d("d-l1", "low", "Cake pop night: buy a kit and decorate them together", "Comfy",
      "Store's out? Bakery cake pops and a movie."),
    d("d-l2", "low", "Print twenty of our photos at Walmart and build a wall of them together", "Casual cute",
      "Order online for pickup tomorrow and make tonight about choosing them."),
    d("d-l3", "low", "Takeout from a cuisine neither of us has tried, eaten somewhere pretty", "Casual cute",
      "Cook a recipe from that country together instead."),
    d("d-l4", "low", "Thrift store challenge: $10 each to find the other an outfit", "Casual cute",
      "Style each other from our own closets."),

    d("d-h1", "high", "Dinner somewhere with candles and a view", "Dressed up",
      "Have a second restaurant nearby picked out already."),
    d("d-h2", "high", "Pottery or painting class together", "Casual cute",
      "At-home painting kit and a bottle of something nice."),
    d("d-h3", "high", "One night in a town we've never been to", "Casual cute",
      "Book a hotel close to home and treat it like a trip."),
    d("d-h4", "high", "Spa day for two", "Comfy",
      "Home spa: face masks, candles, massages."),
  ];
}

function loves(): Love[] {
  const l = (id: string, text: string, note = ""): Love => ({ id, text, note });
  return [
    l("l1", "Passionate conversations", "Conspiracies especially."),
    l("l2", "Romance I plan myself", "Flowers, love letters, secret notes on her desk before work, Walmart photo prints, sending her things for us to try together."),
    l("l3", "Feeling desired, and me being present"),
    l("l4", "Deciding things together"),
    l("l5", "Me noticing when she's hungry, tired or uncomfortable", "And fixing it first."),
    l("l6", "Me taking initiative"),
    l("l7", "Affection beyond kisses and hugs, that she didn't have to start"),
    l("l8", "New and creative things together"),
    l("l9", "Curious check-ins", "How'd you sleep? What'd you learn?"),
    l("l10", "Me being myself and making her laugh"),
    l("l11", "Peace"),
    l("l12", "Snacks she likes", "Loves cake pops. Does NOT like cookies."),
    l("l13", "Me offering to drive"),
    l("l14", "Pictures and videos"),
    l("l15", "Hugs when she's upset"),
    l("l16", "Me trusting her"),
  ];
}
