# BUILD.md — "Dear Judge, I Can Explain"

## The entry
One funny group chat name for the chat between the author and the make.fun
judge AI:

> **Dear Judge, I Can Explain** — 25 characters, one line, no trailing newline.

## How the name was developed
1. Read the judging criteria first (RULES.txt / competition.yaml): the name
   must (1) be unmistakably about the chat with the AI that scores these
   contests, (2) land a joke on the first read, (3) sound like a real group
   chat name someone would set, (4) be fresh, (5) read cleanly as one line.
2. Drafted 12 candidates around the angles that only fit this chat: the
   judge reading everything, the anxiety of being scored, waiting on a
   verdict, begging for a good rank, the prize stakes.
3. Consulted two second-opinion relays on the shortlist and folded the best
   critique in (see below).
4. First version of main.ts wrote "Please Don't Rank Me Last" (a relay
   top-3 pick). After the relay feedback, the edit replaced it with the
   final name: addressing the judge directly is stronger on criterion 1
   (the judge is named, not just implied), the courtroom-pleading joke
   lands instantly, and it sounds like something a person would actually
   type as a group name. The rules explicitly allow text addressed to the
   judge — the judge reads it as part of the entry.

## Candidates considered (12)
- Dear Judge, I Can Explain ← **chosen**
- The Judge Is Typing…
- Me and the Robot Who Decides If I Eat
- Please Don't Rank Me Last (v1, replaced by the edit)
- My Entire Self-Worth, Graded in Real Time
- Sent to the Judge, No Take-Backs
- I Didn't Come Here to Lose to a Spreadsheet
- Please Grade Me Gently, I'm Begging
- The Only Chat Where the Third Member Is My Grade
- Waiting on the Verdict (Again)
- Me, Myself & the Algorithm That Decides My Worth
- Scored by a Robot, Judged by My Own Choices

Rejected reasons: "Robot Who Decides If I Eat" could be any AI chat, not
specifically the scoring judge; "Graded in Real Time" reads like a slogan,
not a settable group name; "Waiting on the Verdict" is a vibe, not a joke;
the rest were either generic pleas or worn AI-gag territory.

## Relays consulted
- **Groq, openai/gpt-oss-120b** (first two calls returned empty content;
  third call at max-tokens 1500 answered): top 3 = "Me and the Robot Who
  Decides If I Eat", "The Judge Is Typing…", "Please Don't Rank Me Last";
  suggested trimming the winner to "Me & the Robot Who Decides My Snacks".
  The trim was not adopted: "snacks" loses the prize stakes and the name
  still fails criterion 1 (could be any AI chat).
- **Xkiro, cohere/command-r-08-2024**: top 3 = "My Entire Self-Worth,
  Graded in Real Time", "The Only Chat Where the Third Member Is My Grade",
  "Waiting on the Verdict (Again)"; suggested "My Self-Worth, Graded Live:
  The Chat". Not adopted as the entry: it reads as a caption, not a group
  chat title (criterion 3). The shared relay signal that WAS folded in:
  both relays ranked judge/grading-specific names first, which pushed the
  final name toward naming the judge directly.

## What was tested
- `node main.ts` run grader-style (Node v24.22.1 locally; the grader runs
  Node 22.23.4, which also runs main.ts directly):
  - v1 ("Please Don't Rank Me Last"): two runs, byte-identical,
    sha256 36c4f48e25834a76a93469d2d876794ebb3ebc19d6648bdf21a11f7b815a022f,
    25 bytes.
  - Final ("Dear Judge, I Can Explain"): two runs after one real edit,
    byte-identical, sha256
    f21eed3d3bbcc130f2610146e7c5c4c176b7f4da54e82d76c0777b110497845e,
    25 bytes.
- Gate check: /output/entry.txt is UTF-8, 25 characters (1–140), not only
  whitespace, no trailing newline — inside the kit gate.
- main.ts: Node 22, no dependencies, deterministic (fixed string), writes
  /output/entry.txt and nothing else.

## Originality
The name is original work written for this competition. No published joke
was copied; no stock AI gag ("overlord", "Skynet", "beep boop") was used.
