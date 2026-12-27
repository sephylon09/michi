# Michi

[Start learning](https://sephylon09.github.io/michi/)

Study Japanese, Korean, Mandarin, Spanish, French or Italian with short, self-paced lessons. Each course has six levels and 36 lessons. Beginner lessons introduce writing systems, sounds and spelling. Later lessons cover everyday conversations and grammar.

## Study

- Choose a language in the header and a level on the course banner. Every lesson is open.
- Use the speaker or **Slow** button to hear an example. The device supplies the voice. If a matching voice is unavailable, use the written guide. Some voices may use an online service.
- Move through the cards and take the lesson quiz. Once you have studied other lessons, the quiz also draws up to two earlier cards.
- Open **Practice** to review a random sample, retry mistakes or search studied cards. Use **Save & exit** to pause. Reopen the lesson or quiz to continue.
- In typing exercises, enter the target script or use the onscreen keys. Japanese, Korean and Mandarin also accept romanized readings. The Mandarin tone lesson accepts tone marks or numbers from 1 to 5. Include accents in French, Spanish and Italian.

## Progress and privacy

Progress is saved in the current browser under `michi.study.v1`. Language histories are separate. Daily goals and streaks count across languages. There is no account or cross-device sync. Clearing site data or closing a private session may remove progress. No learner data is committed to the repository. The page requests Nunito from Google Fonts, with a system font fallback.

## Development

The site uses plain HTML, CSS and JavaScript. Open `index.html` locally or serve the directory on a static web server. GitHub Pages serves the root of the main branch. No build step or API keys are required.

Run `node checks.cjs` to exercise the lessons, review logic, persistence and grading in a simulated DOM with no extra packages. Actual speech availability and layout require a browser.

Each course file contains six arrays of lessons. An item contains the written form, English cue, pronunciation guide and an optional spoken form. Saved card IDs use lesson and item positions. Preserve those positions when extending published courses, or migrate saved data.
