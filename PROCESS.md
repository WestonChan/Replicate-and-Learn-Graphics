# The replicate-and-learn method

These are the general principles for every replicate-and-learn topic, not
just graphics. The graphics-specific choices are at the end.

## Principles

- **Start from scratch, and build up from simple to complex.** Each lesson
  uses only ideas that earlier lessons covered or that a quiz showed are
  already known.
- **Theory over tooling.** Teach the idea (math, diagrams, pseudocode) so
  it carries to any language or tool. Code is the vehicle, not the subject.
- **Show, don't just tell.** Each lesson is something you can see and
  interact with, with the explanation beside it.
- **Verify understanding; don't assume it.** Quizzes and explain-it-back
  questions decide what is known, never self-rating alone.
- **Log everything in the repo.** Quizzes with verbatim answers, the
  learning log, and each lesson's approach and retrospective.
- **No single source.** Research each lesson fresh, pick the best source for
  each idea, compare how others teach it, and reorder for learnability.
- **Adapt.** If an approach isn't working, change it, and record why.

## Each lesson, step by step

### Before

1. **Research the topic.** Look beyond the usual courses: textbooks,
   lecture notes, interactive explainers, talks, and what teachers say about
   common misconceptions. Find:
   - the explanations people say finally made it click,
   - the usual misunderstandings and where learners get stuck,
   - the best visual or interactive demonstration of it.
   Add any new source worth keeping to SOURCES.md.
2. **Choose an approach** and write down why in the lesson's `NOTES.md`,
   for example: intuition first or derivation first, build it and then
   explain it, or predict-then-reveal, and which source leads.
3. **Placement quiz.** Check what is already known (recorded in `quizzes/`)
   and cut anything already solid down to a short recap.

### During

4. **Build it theory first:** the idea, then an interactive demo, then
   "How other sources teach this".
5. **Your turn:** an exercise that makes you produce the idea, not just
   recognise it.

### After

6. **Check quiz:** explain it back, predict what a change will do, or find a
   bug. Recorded in `quizzes/`, with LEARNING_LOG.md updated.
7. **Retrospective** in the lesson's `NOTES.md`: what worked and what
   didn't. If the check quiz shows the idea didn't stick, **change the
   approach** (different source, different explanation, more practice, a
   different demo) instead of repeating the same one, and note what changed.

## In this repo (graphics)

- Lessons run as browser pages; JavaScript is used only so they run there.
- Part 1 uses no graphics libraries or browser drawing calls: the only
  browser call is `putImageData`, which shows our finished pixels.
- Lesson order and sources: [CURRICULUM.md](CURRICULUM.md), [SOURCES.md](SOURCES.md).
