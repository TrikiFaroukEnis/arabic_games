# Arabic Games

The active game is [index.html](./index.html).

## Letter matching

The active island activities use the following rules:

| Activity | Matching mode |
| --- | --- |
| Letter recognition (including detective), picture and letter, memory, word train, and word building | Exact written form |
| Pirate battle when the target is alif | Alif family: ا، أ، إ، آ |
| Pirate battle when the target is ت in "contains" rounds | Ta family: ت، ة |
| Pirate battle when the target is ت in "starts with" rounds | Exact written form |
| Pirate battle for other letters | Exact written form |

The detective activity currently has no alif questions. The picture-and-letter
quiz includes an example for each alif form. The pirate
game displays the accepted forms and names them in its spoken instruction. The
ta family is an explicit recognition mode; it does not make ت and ة
interchangeable in spelling or exact-form activities. Matching uses NFC and
ignores short vowel marks, but spelling and display retain the original written
forms. Other letters are not folded into the alif family.

When a word contains **ؤ** or **ئ**, letter-form instructions and tooltips name
them **همزة على واو** and **همزة على نبرة**, respectively. Whole words keep
their original spelling when sent to speech synthesis; exact matching does not
equate these forms with **و** or **ي**.

## Deployment and migration

Keep [arabic-letter-policy.js](./arabic-letter-policy.js) and
[word-data.js](./word-data.js) next to [index.html](./index.html)
when copying or publishing the game. Load the letter policy first, then the
master dataset, then the game script. Deploy all three together; the game
requires the dataset and fails explicitly for invalid data or unknown IDs.
Existing `jh` local-storage data is
unchanged; previous stars and completions are retained and are not recalculated.
Speech wording is tested, but pronunciation still depends on the device voice
and requires listening review.

## Canonical word dataset

[word-data.js](./word-data.js) is the single production vocabulary source for
the active island: **130 unique records**, comprising **111 vocabulary words,
10 number words, and 9 color names**. Retired pages are not migrated.

Every record returned by `ArabicWordData.get(id)` or exposed in
`ArabicWordData.words` contains:

| Field | Meaning / allowed values |
| --- | --- |
| `id` | Stable ASCII semantic ID, independent of spelling and array position |
| `displayText` | NFC Arabic spelling without short vowel marks; plain display and matching |
| `vocalizedText` | NFC vocalized spelling; reading and spelling displays |
| `pronunciationText` | NFC vocalized word submitted to speech synthesis |
| `pronunciationModel` | Draft phonemic IPA model, described below; not used by gameplay speech |
| `emoji` | Existing in-game picture placeholder; may not match the recommended replacement |
| `category` | `animals`, `food`, `people`, `objects`, `nature`, `body`, `transport`, `clothing`, `concepts`, `numbers`, `colors` |
| `stage` | Provisional `A` discover (4–5), `B` connect (5–6), `C` read/distinguish (6–7) |
| `learningObjectives` | Nonempty unique objective IDs, derived from word forms and activity references |
| `exactLetters` | Unique written letters in first-occurrence order, with hamza, maddah and ta marbuta preserved |
| `containsHamza` | Includes `ء`, `أ`, `إ`, `آ`, `ؤ`, or `ئ` |
| `containsTaMarbuta` | Contains `ة`; never inferred from `ت` or `ه` |
| `imageStatus` | `emoji-placeholder`, `replacement-needed`, or `reviewed` |
| `reviewStatus` | `pending`, `approved`, or `needs-correction` |
| `imageRecommendation` | Optional `{ type, description }` specifying an unimplemented replacement: `illustration` or `color-swatch` |

Objective IDs: `word-recognition`, `exact-letter-matching`,
`initial-letter-recognition`, `word-spelling`, `alif-family-recognition`,
`ta-family-recognition`, `hamza-form-recognition`, `counting`,
`color-recognition`. These indicate supported learning opportunities, not
certified learning outcomes or completion records.

Existing vocalized alphabet examples and train words take precedence when
merging repeated words. The other vocalizations and all stage/category
assignments are drafts. **All 130 records remain `pending`.** Ten image
associations are marked `replacement-needed`: إبريق، صقر، كتاب، غسالة، آدم،
اسم، أب، أم، وردي، and لؤلؤ. Their recommendations describe the desired artwork or
swatch; they are not image assets and have not been visually reviewed.
The remaining images are `emoji-placeholder`. Existing imagery is preserved,
not visually certified. Riddle wording follows the pedagogical review, with a
clarified apple clue; answers and game mechanics remain unchanged. In
particular, `ذُرَةٌ` is retained.
Synthesized audio still needs human listening review.

### Pronunciation model

Each record has an immutable `pronunciationModel` with five fields:

| Field | Type and meaning |
| --- | --- |
| `vocalizedForm` | String equal to the record's NFC `vocalizedText` |
| `pausePronunciation` | String in broad IPA for the word spoken in isolation with a pausal ending |
| `connectedPronunciation` | String in broad IPA for the word immediately after the conjunction **وَ** |
| `syllables` | Array of IPA strings forming the **pausal** pronunciation, without slashes or separators |
| `pronunciationNotes` | Array of Arabic strings explaining the context, ending, and relevant written forms |

For example, بَطَّةٌ has `pausePronunciation: "/batˤ.tˤah/"`,
`connectedPronunciation: "/wa.batˤ.tˤa.tun/"`, and
`syllables: ["batˤ", "tˤah"]`. The slashes indicate broad phonemic IPA,
periods separate syllables, `ː` marks a long vowel, and stress is not marked.
For connected forms, the leading `/wa/` is the preceding conjunction, not
part of the word. The model retains the final vowel or tanwin written in the
record; that grammatical ending can differ in another sentence.

The notes explain the distinction between long alif and initial hamzat
al-wasl; the latter's initial vowel is pronounced at the start but drops after
**وَ** (for example, اِسْمٌ: `/ʔism/` and `/was.mun/`). **أ** and **إ**
retain the hamza sound, **آ** is represented by `/ʔaː/`, and the carriers
**ؤ** and **ئ** represent `/ʔ/`. For **ة**, the model uses `/h/` in pause
and `/t/` in connection; actual pausal speech may vary. Production word
**لُؤْلُؤٌ** provides medial and final **ؤ** examples. Its oyster emoji is
only a placeholder, not a reviewed pearl illustration. The word can appear
in the existing pirate activity, which does not directly assess **ؤ** as a
target; random selection does not guarantee exposure.

Initial ؤ does not occur in standard Arabic words and is therefore not a
curriculum objective. This refers to word-initial position, not contextual
glyph shape. A production example alone does not establish mastery of hamza
forms, connected speech, vowel length, or diacritic recognition.

These are drafts based on the existing vocalized forms, not certified
pronunciations or recordings. Educator review and listening tests are needed,
including for syllable divisions and device-dependent speech. The models do
not alter speech: the games continue to use `pronunciationText`.

The game still displays the existing emoji placeholders; the recommendations do
not replace them on screen. For وردي the existing color game already uses the
pink swatch in `colorWords`. Separate illustration creation and UI integration
are needed before the other replacements are visible. Do not mark an image
`reviewed` until its actual rendering has been checked by an educator.

### Migration strategy

1. Edit each word only in the master seed list. Do not rename stable IDs when
   correcting spelling. Derived letter lists and flags update automatically.
   `pronunciationText` defaults explicitly to the vocalized spelling; a reviewed
   seed may override it. When adding a word or changing its vocalization, also
   update its manually curated pause and connected entries in
   `pronunciationForms`. Pausal syllables are derived from the pause entry, and
   notes from the written and vocalized forms. `imageRecommendation` describes
   a replacement without claiming an asset exists. Seeds may explicitly set the
   two review statuses after human review.
2. Activity manifests reference IDs: `alphabet`, `pirateWordIds`,
   `wordTrainIds`, `alifPictureIds`, `numberWordIds`, `colorWords`, and `riddles`.
   Do not sort them: alphabet order preserves saved `seen` indices, while
   train/number order preserves activity behavior. Riddles now reference word
   IDs rather than fragile alphabet indices.
3. The game derives its existing UI adapters from these references. Plain
   pirate words, number/color labels, vocalized letter/train examples, emojis,
   riddle answers, 14 games and unlock thresholds are preserved. Speech uses
   canonical `pronunciationText`, including newly drafted vowel marks.
4. Stage metadata is advisory only. It does not change star-based unlocking,
   rounds, stored progress, or the approved matching modes. No storage migration
   or progress reset is needed.
5. Run the tests below before deploying. Historical vocabulary snapshots in
   tests are regression fixtures, not competing production datasets.

### Validation rules

`ArabicWordData.validate(dataset)` runs at module load and throws a descriptive
error on invalid data. It enforces required fields, unique IDs and exact display
spellings, Arabic-only NFC display text without tatweel, vocalized/pronunciation
base-spelling agreement, recognized metadata values, unique objectives, and
computed letter/flag consistency. It rejects missing/duplicate activity
references, incorrect alphabet associations, missing alif-picture forms,
missing playable **ؤ** coverage with a hamza-form recognition objective,
incomplete five-word train or ten-number coverage, invalid color references/hex
values, and riddles without an alphabet answer. Alphabet and alif-picture
examples must include `initial-letter-recognition`. A `replacement-needed` image
must have a nonempty recommendation with a recognized type; a `color-swatch`
recommendation is valid only for a color record. Recommendations cannot be
attached to an `emoji-placeholder` status. Pronunciation validation checks the
five-field model, IPA syllable structure, written ending, connected/pausal
consistency, and required form-specific notes. The tests independently
cross-check the current vocabulary's IPA phonemes against its written
vocalizations; this is not a general Arabic pronunciation engine.

Normalization removes only the supported vowel marks after NFC. **It never
merges ا/أ/إ/آ, ؤ/و, ئ/ي or ة/ت/ه in storage or exact matching.** Family matching
remains an explicitly announced activity mode. Structural validation cannot
certify full harakat correctness, pronunciation, image relevance or age
appropriateness; those require educator review before marking a record approved.

## Tests

With Node.js 20 or later and Chrome or Edge installed:

```powershell
node --test tests\alif-policy.test.js tests\word-data.test.js tests\alif-integration.test.js
```

Set `CHROME_PATH` to the browser executable if it is not found automatically.
The integration test uses a loopback-only server and an isolated temporary
browser profile. Riddle tests compare all current alphabet distractors against
reviewed clue traits; revise that review fixture whenever riddles or alphabet
examples change. This check is not a substitute for educator review.
