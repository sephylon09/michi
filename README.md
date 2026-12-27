# Michi

[Start learning](https://sephylon09.github.io/michi/)

Open the site in Safari or Chrome. On iPhone, the Share menu offers **Add to Home Screen** for quick access. You can also open **index.html** on your computer.

Study Japanese, Korean, Mandarin, Spanish, French or Italian with short, self-paced lessons. Each course has six levels and 36 lessons. Beginner lessons introduce writing systems, sounds and spelling. Later lessons cover everyday conversations and grammar.

## Study

- Choose a language in the header and a level on the course banner. Every lesson is open.
- Use the speaker or **Slow** button to hear an example. The device supplies the voice. If a matching voice is unavailable, use the written guide. Some voices may use an online service.
- Move through the cards and take the lesson quiz. Once you have studied other lessons, the quiz also draws up to two earlier cards.
- Open **Practice** to review a random sample, retry mistakes or search studied cards. Use **Save & exit** to pause. Reopen the lesson or quiz to continue.
- In typing exercises, enter the target script or use the onscreen keys. The original Japanese, Korean and Mandarin lessons also accept romanized readings. The Mandarin tone lesson accepts tone marks or numbers from 1 to 5. Include accents in French, Spanish and Italian.

## Explore

- **Vocabulary** offers 86 topics per language. Search a topic or word in English or your target language. Start a set of five, listen and practice typing, then complete a quiz. Adding words here keeps the original six levels intact. Studied words join your notebook and spaced review queue.
- **Stories** lets you choose a route in three stories per language. Each has two endings, a translated hint, speech controls and two comprehension questions. You can finish one route and replay the other.
- **Grammar** introduces four patterns per language with three questions per pattern. Try the sentence first, then reveal the rule. A correct first attempt without a hint earns a point.
- **Travel guide** uses your browser’s built-in language data for maps, money, languages and the calendar. It requires a modern browser with Intl.DisplayNames. Names can vary by browser.
- **Progress** shows completed sets, patterns and story endings separately from the original lesson count.

The 1,720 everyday and specialist English prompts have six sets of translations. That makes 10,320 topic cards across the six languages. These include individual words, conventional expressions and short phrases. Some target words have multiple meanings. The travel guide and original course are counted separately. This is draft learning material that still needs native-speaker review.

In Explore, type what the card shows, including any article. The supplemental cards use the target script and device speech. They have no separate romanization. The original pronunciation guides are unchanged.

## Moving study progress to your phone

1. On the first device, open Settings and choose **Save file**. Keep the JSON file private.
2. Transfer the file to your phone using your preferred method. In Michi, open Settings and choose **Load file**.
3. Review the language and card counts, then choose **Combine progress**. Use **Undo import** immediately if needed.

Transfers include completed activities, studied cards, review schedules, daily counts and scores. Paused sessions, drafted answers and settings stay on their original devices. Imports combine records without adding overlapping totals. Shared study dates use the larger count, completed quizzes use the better score, and local review schedules for already studied cards take priority. A file is a snapshot. There is no automatic synchronization.

## Progress and privacy

Progress is saved in the current browser under `michi.study.v1`. Language histories are separate. Daily goals and streaks count across languages. There is no account or cross-device sync. Clearing site data or closing a private session may remove progress. No learner data is committed to the repository. Local copies use system fonts. The published host may request Nunito from Google Fonts. Device speech services can require internet access.

## Development

The site uses plain HTML, CSS and JavaScript. Open `index.html` locally or serve the directory on a static web server. GitHub Pages serves the root of the main branch. No build step or API keys are required.

Run `node checks.cjs` to exercise the lessons, review logic, persistence, vocabulary data, grammar, stories and grading in a simulated DOM with no extra packages. For the full supplemental walkthrough, set the environment variable `MICHI_FULL` to `1` for that test run. Actual speech availability and layout require a browser.

Each course file contains six arrays of lessons. An item contains the written form, English cue, pronunciation guide and an optional spoken form. Saved card IDs use lesson and item positions. Preserve those positions when extending published courses, or migrate saved data.

The additional decks are stored in `words.js`. Each topic has seven aligned rows in English, Japanese, Korean, Mandarin, Spanish, French and Italian. Treat topic titles, cues and set membership as persistent identifiers. Append new topics without reordering an existing set.

## Practice update

Each course now includes four short conversations. Go to Practice, choose a scene and tap the speaker to repeat a line. A wrong choice can be retried. Your best first-attempt score and unfinished exchanges are saved locally.

Spaced review uses your local calendar. Misses stay due, while correct answers schedule the next review in 1, 3, 7, 14, 30 and eventually 60 days. Early practice does not advance the schedule. Using a hint on a due card schedules it for tomorrow. The review chart shows the next seven days.

Browser storage belongs to the origin and browser profile. This local folder cannot see history from the hosted site. Continue opening the same file in the same browser to keep a local history.
