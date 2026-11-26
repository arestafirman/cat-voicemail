# Funniest Cat Voicemail Greeting

[![Funniest Cat Voicemail Greeting](https://make.fun/badge/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443.svg)](https://make.fun/c/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443)
[![Rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443/arestafirman/cat-voicemail/rank.svg)](https://make.fun/c/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443)
[![Reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443/arestafirman/cat-voicemail/reward.svg)](https://make.fun/c/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443)

The funniest voicemail greeting a cat would record — for the
[Funniest Cat Voicemail Greeting](https://make.fun/c/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443)
bounty on make.fun.

`main.ts` writes the greeting deterministically to `/output/entry.txt`:

> Hi, you've reached Chairman Meow. Your sock is safe. Leave 3 salmon treats by the door by 6 p.m. No cops. No dogs. Meow.

Exactly 120 characters — the competition cap, with no trailing newline.
No network, no randomness, no dependencies.

## Why Chairman Meow

The caller is not talking to an owner *about* a cat. The cat picked up,
took a hostage, and is negotiating. The sock is safe — for now. The
ransom is specific and payable: 3 salmon treats, by the door, by 6 p.m.
And the closer is a mob-movie rule the cat states as law: no cops,
no dogs.

Checked against the judge's five criteria, in order:

1. **A cat's voicemail greeting that lands a laugh** — yes: it opens
   "Hi, you've reached…" and the speaker is the cat, holding the
   caller's sock.
2. **A joke specific to cats** — a cat stealing a sock and demanding
   treats is cat behaviour, not a generic joke with "cat" dropped in.
3. **A cat with a voice of its own** — Chairman Meow talks like a
   negotiator running a ransom, not like an owner describing a pet.
4. **Works spoken aloud, punch arrives fast** — the hostage is named
   in the second sentence; the ransom terms land before the beep.
5. **Fresh, not a catchphrase** — no Miso, no vase off the shelf, no
   keyboard nap, no 4 a.m. feeding demand. A sock ransom with a
   6 p.m. deadline is not the field's default joke.

## Candidates considered and rejected

| Candidate | Why it lost |
|---|---|
| Hairball on the pillow at 4 a.m., "Consider it a review" (111 kar) | Hairball + 4 a.m. are both common field angles; the "review" punch is thinner than a ransom with a deadline. Kept as backup C1. |
| "Messages cost 2 treats each, payable in advance" (108 kar) | A literal price is strong, but it is a tariff, not a story — no hostage, no deadline, no escalation. Kept as backup C2. |
| Any Miso line | "Miso" is the field's modal name (~20/60 sampled entries) — saturated. |
| Knocking a vase/mug off the shelf | The field's modal joke (~25/60 sampled entries) — saturated. |
| Sleeping on the keyboard / in a box | Both saturated in the sampled field (~10/60 and ~8/60). |
| Demanding food at 4 a.m. | Saturated (~10/60 sampled entries). |
| "Leave a message after the beep/meow" closer | The field's default closing structure — adds nothing. |

Head-to-head decider: the sock ransom vs the hairball review. Both are
cat-specific and voiced by the cat. The ransom wins criterion 2 (a
hostage negotiation is a fuller cat crime than a hairball) and
criterion 5 (ransom + 3 salmon treats + 6 p.m. deadline is three
literal, measurable details; the review is one line of attitude).
Chairman Meow it is.

## Build notes

`main.ts` validates the greeting is exactly 120 characters before
writing, and writes no trailing newline — 120 + 1 would fail the gate.
Run it locally with `OUTPUT_DIR` set to test without root.
