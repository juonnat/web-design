import { seedAnswers } from "./answers-seed";
import { seedOverwhelm } from "./overwhelm-seed";
import type { AppData, DateIdea, Item, Love, Reminder, Situation } from "./types";

// Seed ids are fixed strings so "reset to starting content" is deterministic,
// today's checkmarks survive a reload, and migrate() in store.ts can tell which
// built-in items a phone already has. Content added after the first release
// uses ids starting with "v<N>-", where N is the CONTENT_VERSION that introduced
// it (v2-, v3-, ...); never renumber an existing id.

/** Bump when new built-in content is added, so existing phones receive it once. */
export const CONTENT_VERSION = 4;

const it = (id: string, text: string): Item => ({ id, text });
const items = (prefix: string, texts: string[]): Item[] =>
  texts.map((text, i) => it(`${prefix}-${i + 1}`, text));

const WATER = "Fill her water bottle with something different";
const WAKE = "When she wakes: soft, patient kisses and hugs. The thought behind it matters most";

export function seedData(): AppData {
  return {
    version: 1,
    contentVersion: CONTENT_VERSION,
    routine: {
      weekday: {
        morning: [
          ...items("wd-m", [
            "Get up before she does",
            "Set up both our work environments",
            "Take the morning call in bed so she can lay on me",
            "Set up both toothbrushes (if we agreed last night)",
            WATER,
          ]),
          it("v2-wd-m-wake", WAKE),
        ],
        afternoon: [
          ...items("wd-a", [
            "Show interest and love while she's working",
            "No calls after the alarm",
            "Plan the break before she has to",
          ]),
          it("v2-wd-a-calls", "On her calls: respect what she asks, so nothing gets in the way of my efforts to do interactive things with her"),
          it("v2-wd-a-laptops", "Now and then, something on our laptops: take turns writing, spot the difference, or just make faces and blow kisses"),
          it("v2-wd-a-lastbreak", "Last break: our set time for any concerns about plans"),
        ],
        evening: items("wd-e", [
          "If she's tired: nap together",
          "If she's hungry: food first",
          "Have a cozy plan ready",
          "Have a bigger backup plan ready",
        ]),
        night: [
          it("v2-wd-n-meal", "Last meal"),
          it("v2-wd-n-shower", "Shower"),
          it("v2-wd-n-care", "Self care"),
          it("wd-n-1", "Agree on tomorrow's toothbrush setup"),
          it("wd-n-2", "Wind down together, no stressors"),
          it("v2-wd-n-tv", "TV or a game"),
          it("v2-wd-n-sleep", "Sleep"),
        ],
      },
      weekend: {
        morning: [
          ...items("we-m", [
            "No stressors, no rushing. It's our time",
            WATER,
            "Romanticize the day",
          ]),
          it("v2-we-m-wake", WAKE),
        ],
        afternoon: items("we-a", ["Make tonight's plan", "Have a backup plan ready"]),
        evening: items("we-e", ["Make the afternoon's plan happen", "Keep it romantic"]),
        night: [
          it("v2-we-n-meal", "Last meal"),
          it("v2-we-n-shower", "Shower"),
          it("v2-we-n-care", "Self care"),
          it("we-n-2", "Agree on tomorrow's toothbrush setup"),
          it("v2-we-n-tv", "TV or a game"),
          it("v2-we-n-sleep", "Sleep"),
        ],
      },
    },

    situations: situations(),
    guide: guide(),
    dateNotes: dateNotes(),
    answers: seedAnswers(),
    overwhelm: seedOverwhelm(),

    checklist: [
      ...items("cl", [
        "Ask how she slept",
        "Ask what she learned today",
        "Show affection she didn't have to start",
        "Make her laugh",
        "Be present, phone down",
        "Take a picture or video of us",
      ]),
      it("v2-cl-reassure", "Remind her: “I'm not playing with you at all, I love you.”"),
    ],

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

const note = (id: string, title: string, subtitle: string, steps: string[], quote?: string): Situation => ({
  id,
  title,
  subtitle,
  steps: items(`${id}-s`, steps),
  ...(quote ? { quote } : {}),
});

function situations(): Situation[] {
  return [
    note("hungry", "She's hungry, cold or tired", "She gets moody. Fix it first.", [
      "Don't take the mood personally. It's her body talking.",
      "Hungry: get her food or a snack she likes right now. Cake pops, never cookies.",
      "Cold: blanket, hoodie, heat up, warm her hands in yours.",
      "Tired: offer a nap, dim things down, take something off her plate.",
      "Fix it before you bring up anything else.",
      "Check in after: “Feeling better?”",
    ]),
    note("argued", "We just argued", "Take the initiative. Come back first.", [
      "Don't wait for her to come to you.",
      "Come back into the room.",
      "Sit close and lower your voice.",
      "If you're hurt, say it plainly: “That hurt me, and I want us to be okay.”",
      "Listen to her side before you defend yours.",
      "Decide together what happens next.",
      "End with affection she didn't have to start.",
    ]),
    note("v2-bumped", "We bumped heads", "How I bring us back close.", [
      "If I need her: I ask her to come to me. \u201cCome here.\u201d",
      "If I need love, or her: I just look at her.",
      "If I need a talk: I start it, and she'll follow.",
      "Or I say \u201ccan we speak\u201d, and she'll lead.",
    ]),
    note("heated", "I'm getting heated", "Calm down before you say anything.", [
      "Stop talking, even mid-sentence.",
      "Say: “I need a minute so I don't say this wrong.”",
      "Breathe in for 4, hold for 4, out for 6. Five times.",
      "Cold water on your hands or face.",
      "Ask yourself what you actually need her to understand.",
      "Come back within 20 minutes. Don't leave it hanging.",
    ]),
    note("stressed", "I'm stressed from outside stuff", "Keep it out of our time. That's her boundary.", [
      "Name it to yourself: this isn't about her.",
      "Leave it at the door. Phone down, work closed.",
      "If you need to vent, ask first and keep it short.",
      "Don't let it set the mood for the evening.",
      "Go back to the plan you made for the two of you.",
    ]),
    note("v2-concern", "I need to raise a concern about plans", "It's not the timing. It's whether it's unexpected.", [
      "Timing doesn't matter. What matters is whether it's unexpected.",
      "Bring it up at our set time each day, like our last break.",
      "Handle my stressors myself first.",
      "If I can't, she's got me.",
    ]),
    note("v2-needlove", "I need more love from her", "Ask playfully. She'll love me better.", [
      "Say something playful, like “love me back or ima play the game you ___”.",
      "Anything humorous works.",
      "She'll love me better.",
    ]),
    note("upset", "She's upset", "Hug first. Talk after.", [
      "Hug her before you say anything.",
      "Don't fix and don't explain. Just hold her.",
      "Ask: “Do you want to talk about it, or just be close?”",
      "Check whether she's hungry, cold or tired.",
      "Stay present. Phone away.",
    ]),
    note("goodbyes", "Before work, breaks, stores, the car", "The small moments, every time.", [
      "Kiss her bye before work.",
      "Kiss her bye before every break.",
      "Open her door.",
      "Offer to drive.",
      "Going into a store? Ask if she wants anything.",
    ]),
  ];
}

/** Things she's told me, kept as reference rather than as situations to react to. */
function guide(): Situation[] {
  return [
    note("v2-g-reassure", "Reassure her", "Remind her, often.", [], "I'm not playing with you at all, I love you."),
    note(
      "v2-g-conflict",
      "Her ideal conflict flow",
      "It's about the easy things not being forgotten.",
      ["She voices herself.", "I receive it.", "I redeem it through an expression of love.", "I lead.", "We move forward."],
      "I'm not leading to prove I'm worthy. I'm leading to show her I'm not against her, out of love.",
    ),
    note("v2-g-mornings", "Her mornings", "What she wants to see when she wakes.", [
      "Her water bottle, filled.",
      "Soft, patient kisses and hugs.",
      "The thought behind it matters most.",
    ]),
    note("v2-g-work", "Her work hours", "On calls, not on break.", [
      "Respect what she asks while she's on calls, so nothing interferes with my efforts to do interactive things with her.",
      "Every now and then, do something interactive on our laptops: take turns writing, or a spot-the-difference game.",
      "Or just make faces and blow kisses.",
    ]),
    note("v2-g-mything", "When I'm doing my thing", "Include her.", [
      "Looking at cars, vlogging, anything I enjoy: bring her into it.",
      "She just needs a blanket, food and snacks, and she's good.",
    ]),
    note("v2-g-intimate", "Intimate nights", "I set the mood.", [
      "Set the room's mood and energy.",
      "We get snacks and drinks.",
      "Show interest in each other.",
    ]),
    note("v2-g-after", "The morning after", "Gentle. Let actions say it.", [
      "Be gentle.",
      "Don't say too much. Let actions show love.",
      "A meaningful, random “I love you” is always welcome.",
    ]),
    note("v2-g-standards", "Our standards", "Always.", [
      "Never force or rush.",
      "Be prepared and considerate.",
      "Be considerate about how I finish. Never on her.",
      "Never make her feel dirty.",
    ]),
  ];
}

/** What worked on past dates, to carry into future ones. Shown on Date Ideas. */
function dateNotes(): Situation[] {
  return [
    note("v2-dn-horse", "The horse light date", "What she loved. Bring it to future dates.", [
      "How close I wanted her.",
      "How excited I was.",
      "Romantic closeness and games.",
      "How intimate it felt, just us two.",
      "Lots of vlogs.",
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
    d("v2-d-house-low", "free", "Low-energy house day: shower, pajamas, a nap, snacks, so much love, and scary or thriller movies", "Comfy",
      "Feeling livelier? Turn it into a high-energy house day."),
    d("v2-d-house-high", "free", "High-energy house day: whatever I plan for us", "Comfy",
      "Low on energy? Switch to a low-energy house day."),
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
