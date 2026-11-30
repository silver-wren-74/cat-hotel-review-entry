// Cat Hotel Review: One Line, No Mercy — entry program (make.fun, program/v1).
//
// The task: write the funniest one-line hotel review a cat would leave
// for its human. The program writes exactly that line — nothing else, no
// trailing newline — to /output/entry.txt, where the sealed gate scorer
// reads it (UTF-8, 1–159 characters) and the house judge compares it
// pairwise against the other entries.
//
// First draft line:
//   "Lovely heated bed, prompt room service, but the concierge kept
//    picking me up without a reservation — two stars, would not return."
// Revision (deliberate pass against the judge's criteria, in their order):
// (1) A real cat hotel review: the draft already frames the human as
//     hotel staff, but "picking me up" is a generic complaint any pet
//     could make. The revision names two offences only a cat resents —
//     being lifted at all, and being kissed on the head at check-in — so
//     the human reads unmistakably as the hotel and the complaint as
//     feline (criterion 4 too).
// (2) Humour: the draft's punch ("two stars, would not return") is the
//     standard review sign-off; the revision moves the laugh into the
//     complaint itself — "without a reservation" turns the lift into a
//     booking violation, and "kissing my head at check-in" lands the
//     second, smaller punch before the rating, so setup and punch both
//     live inside the one line.
// (3) Freshness: no knocked glass, no 3 a.m. feeding, no cardboard box —
//     the angle is check-in protocol, which the field's cat jokes almost
//     never reach for.
// (5) Economy: "Lovely heated bed" -> "Warm bed"; "prompt room service"
//     -> "on-time room service"; "would not return" cut — the rating
//     already says it. 133 characters, every word setting up the laugh.
// Considered and rejected: "The minibar (treat jar) was empty" (treats
// are close to the 3 a.m. feeding cliché family); "Housekeeping vacuumed
// my sunbeam" (sunbeam is fresh, but vacuuming is the second-most-used
// cat complaint after the knocked glass); "Checkout is whenever I say
// it is" (a punchline about the cat, not a review of the human).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE: string =
  "Warm bed, on-time room service, but the concierge keeps lifting me without a reservation and kissing my head at check-in \u2014 two stars.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
