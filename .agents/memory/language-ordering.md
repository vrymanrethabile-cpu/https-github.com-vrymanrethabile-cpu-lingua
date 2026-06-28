---
name: Language ordering and curriculum status
description: How languages are ordered and which have full curriculum
---

Languages are ordered by `id` (insertion order) in `GET /languages`, not alphabetically.

**Why:** The first 10 seeded languages (Spanish, French, Japanese, Mandarin, German, Italian, Portuguese, Korean, Arabic, Russian) have a full 3-month curriculum. Ordering by id keeps them at the top of the language selection page.

**How to apply:**
- `FULL_CURRICULUM_IDS = new Set([1..10])` in the language selection page — update if more curricula are seeded.
- Language selection page splits languages into "Full 3-Month Curriculum" and "Conversation Practice Only" sections.
- 67 world languages total seeded (ids 1–67); only ids 1–10 have seeded lessons/vocab/exercises.
