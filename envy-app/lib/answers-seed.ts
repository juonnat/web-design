import type { Answer } from "./types";

/*
  Her Answers: her replies, word for word. Do not correct spelling, case or
  punctuation here; this is a reference copy of her own words.
*/
const qa = (id: string, question: string, answer: string): Answer => ({ id, question, answer });

export function seedAnswers(): Answer[] {
  return [
    qa(
      "v3-a1",
      "How can I show you I value us within things I enjoy doing?",
      "including me like if it were to be looking at cars, or anything just grab me a blanket food & snacks im good. vlogging.",
    ),
    qa(
      "v3-a2",
      "Give me 5 things you want to see in the morning waking up.",
      "filled water bottle / soft and patient kisses and hugs / idk anything else (the thought behind it matters)",
    ),
    qa(
      "v3-a3",
      "How do you want me to show up during work hours when we're doing calls, not on break?",
      "being respectful of what i ask while doing calls so nothing interferes with your efforts doing interactive stuff every now and then on our laptops like taking turns writing or a spot the difference game idk / even making faces blowing kisses",
    ),
    qa(
      "v3-a4",
      "Do you want me to express concerns and feelings about planning earlier in the day or later in the day?",
      "it doesn't matter when, it matters if it's unexpected or not, you could pick a time everyday like on our last break but i'd prefer stressors handled to your best unless you can't then i got you",
    ),
    qa(
      "v3-a5",
      "What bedtime routine would you enjoy with no sex?",
      "Eat last meal, shower, self care no matter what it is, tv or a game sleep",
    ),
    qa(
      "v3-a6",
      "How would you want the night of sex and the morning after sex to look?",
      "sex the night of: set up the rooms mood/energy. we get snacks/drinks. we show interest in one another. the morning of, show delicacy, don't say too much let your actions show your love, nothings wrong with saying a meaningful i love you randomly though (if u need more specific lmk)",
    ),
    qa(
      "v3-a7",
      "What if I feel like I need to see more from you in the moment love-wise, how do I communicate that?",
      "say 'love me back or ima play the game you _____' anything humorous i'll love you better",
    ),
    qa(
      "v3-a8",
      "How do I get us from a rough moment where we're bumping heads to me telling you how I feel and us being lovey dovey, like I did in the car today?",
      "Ask me to come to you, 'come here' if you need love/me just look at me if you need a talk you start it and i'll follow, or say can we speak and i'll lead",
    ),
    qa(
      "v3-a9",
      "What aspects of the horse light date did you like and want incorporated into future ones?",
      "how close you wanted me to, how excited you were, very romantic closeness/games. how intimate it was since it was just us two, lots of vlogs",
    ),
    qa(
      "v3-a10",
      "How do I plan cozy days, since it could be a house day with lots of energy or an inside day with barely any?",
      "house day lots of energy can be whatever you want us to do, house day no energy we shower pajamas nap snacks so much love scary movies thriller movies idk.",
    ),
    qa(
      "v3-a11",
      "(her message)",
      "my ideal situation is i voice myself & you receive it redeem it and we move forward while you lead. you're not leading to prove yourself worthy or nothing like that you're leading to show me you don't wanna stay against me, time and time again in the past it would majority of the time feel like you enjoyed you being against me. so you leading is outta love for me, thats all. i wanna communicate > be received > you redeem through an expression of love >> and you lead >> we move forward. if you need the specifics of what those things look like then i got you but it's not about you not knocking on the door it's about one of the easy things being forgotten.",
    ),
  ];
}
