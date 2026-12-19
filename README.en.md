# Atril – sheet music stand

**English** · [Español](README.md)

*Atril* is Spanish for *music stand*. It is a sheet music reader for tablets, made for practising: it shows the score, marks the beats with a cursor that moves across it, has a metronome, and can listen to your instrument and move on when you play the written note.

**Open the app: https://saxfriend.github.io/Atril/**

> **Work in progress.** The app works and can be used, but it is not finished: it will keep changing, bugs may appear and some features are still being tested.
>
> It has been tested with the **alto saxophone**, on an Android tablet with Chrome. Since December 2026 you can also choose soprano and tenor saxophone, B♭ clarinet, B♭ trumpet and flute; these are newly added and have not yet been tested with the real instrument. If you play one of them, tell us how it goes in [Issues](https://github.com/SAXfriend/Atril/issues).

## Language

The app is available in **English** and **Spanish**. It starts in your device's language (English if your device is in a language other than these two). To change it, open the library (the three-line button, top left) and pick it under **Language · Idioma**. The app remembers your choice.

## What's new

- **December 2026 · Several parts.** The app opens a MusicXML with all the parts of a piece (quartet, duo with piano, full score). You choose the part you are studying, only that one is drawn, and the **Other parts** button plays the rest while you play.
- **December 2026 · Screen always on.** The screen no longer turns off while the app is open, whether it is playing or you are just reading the score.
- **December 2026 · Cursor with three positions.** The **Cursor** button lets you see the line and the bar background, only the bar background, or nothing.
- **December 2026 · Loop.** New **Loop** button: it repeats a passage between two bars and, if you want, raises the tempo on every lap. With **Check** on, it only raises it when the lap went well at the chosen level.
- **December 2026 · English.** The app and this documentation are available in English. The language is chosen in the library.
- **December 2026 · Tuner for playing (separate app).** A light tuner for your phone to keep beside you while you play: at a glance it tells you whether each note is in tune, sharp or flat, and it has a dial for tuning up. It is at https://saxfriend.github.io/Atril/afinador/ (for now in Spanish only). Prototype, being tested.
- **December 2026 · Check levels.** **Check** has five levels, from Beginner to Demanding, which set how early or late an entry may be and from what deviation tuning is flagged. Marks stay on screen after stopping.
- **December 2026 · Check.** New **Check** button: the app listens while you play with the metronome and marks under each note whether it was right, a different note, not played, early or late, and how the tuning was on long notes. Newly added, not yet tested with a real instrument.
- **December 2026 · More instruments and compressed MusicXML.** Instrument selector in the library (soprano, alto and tenor saxophone, B♭ clarinet, B♭ trumpet and flute) and support for `.mxl` files.
- **December 2026 · Jumps.** The app follows D.C., D.S., coda and Fine.

## What it does

- **Reads MusicXML**, including compressed (`.mxl`), and draws the score to fit the screen width, with zoom.
- **Shows PDFs** like a normal reader, turning pages by tapping the screen or with a Bluetooth pedal.
- **Cursor**: a bar moves across the score note by note and turns systems and pages on its own.
- **Metronome**: a click on each beat with an accent on the first, a rhythm click on every note entry, and a count-in bar before starting.
- **Melody**: it can play the part so you can hear how it sounds, already transposed to your instrument's real pitch.
- **Several parts**: with a score that has all the parts, you choose yours and hear the others while you play.
- **Several instruments**: choose yours and the app hears and plays the notes at their real (concert) pitch.
- **Wait mode**: it listens to your instrument through the microphone and the cursor only moves on when you play the written note. It shows which note it expects, which one it hears and how far in tune it is.
- **Check**: it listens while you play in time and marks on the score what you actually played.
- **Loop**: repeats a passage between two bars and raises the tempo little by little.
- **Follows the form of the piece**: repeats, 1st and 2nd endings, D.C., D.S., coda and Fine.
- **Screen always on**: while the app is open, the tablet does not turn the screen off.
- **Library**: keeps your scores on the device and works offline once installed.

## Install on the tablet

1. Open https://saxfriend.github.io/Atril/ in Chrome.
2. In Chrome's menu (the three dots), choose **Add to Home screen** or **Install app**.
3. Open it from the new icon. From then on it works like an app and needs no connection.

It can also be used on a computer, by opening the same address in the browser.

## Quick start

1. **Choose your instrument.** Tap the three-line button (top left) to open the library and select it under **Instrument**. You only need to do this once: the app remembers it.
2. **Add a score.** In the same library, tap **Add scores**. Choose the MusicXML file, the PDF, or both at once; if you choose them together they are joined into a single score.
3. **Choose the view.** **Score** draws the MusicXML; **PDF** shows your PDF exactly as printed.
4. **Set the tempo** with the **−** and **+** buttons, with the slider, or by tapping **Tap** several times at the pulse you want. The tempo is in quarter notes (♩) per minute.
5. **Tap the round button** to start, and again to stop. When you stop, the cursor goes back to the start of the bar it was in.
6. **To start somewhere else**, tap a bar in the Score view or use the **Go to…** list, which shows the rehearsal marks and labels in the score.

### The buttons at the bottom

| Button | What it does when it is on |
|---|---|
| **Beat** | The metronome clicks on every beat, with an accent on the first. |
| **Rhythm** | A higher click sounds every time a note starts, so you hear the written rhythm. |
| **Melody** | The part is played, at the real pitch of the chosen instrument. |
| **Other parts** | The other parts of the score are played. It only appears if the file has more than one (see below). |
| **Wait** | Wait mode: the app listens to the microphone and does not move on until you play the note (see below). |
| **Check** | The app listens while you play in time and marks each note on the score (see below). |
| **Loop** | Repeats a passage between two bars, optionally raising the tempo (see below). |
| **Count-in** | A full bar of clicks sounds before starting, so you can pick up the tempo. |
| **Cursor** | Shows where you are on the score. It has three positions (see below the table). |

A button is on when its dot is filled and its border is coloured.

**Cursor** changes position every time you tap it:

| Dot on the button | What you see |
|---|---|
| Filled | The line that moves from note to note and the shaded background of the bar being played. |
| Half filled | Only the shaded background of the bar. |
| Empty | Nothing. |

It applies to every mode. **Check** and **Wait** work the same in any of the three positions.

The two-arrow button (bottom right) is **stand mode**: it hides almost all the controls to leave more room for the score.

### Instrument

In the library, the **Instrument** list tells the app which instrument you play:

| Instrument | Key |
|---|---|
| Soprano saxophone | B♭ |
| Alto saxophone | E♭ |
| Tenor saxophone | B♭ |
| B♭ clarinet | B♭ |
| B♭ trumpet | B♭ |
| Flute | C |

- The score is always read **as written**. The instrument decides what pitch each written note sounds at, and **Melody** and **wait mode** work with that.
- The app does not transpose scores: use the part written for your instrument. If you open a part written for an instrument in another key (for example, a tenor part with alto selected), the app warns you when you open it.
- The chosen instrument applies to all scores and is remembered from one session to the next.

### Several parts

If the MusicXML has all the parts of the piece, there is no need to extract yours: open the whole file and choose in the app.

- At the top, next to the title, a drop-down list shows the parts in the file (**1 · Soprano Sax**, **2 · Alto Sax**…). The one you choose is **the part you study**: it is the only one drawn, and the cursor, Melody, Wait, Check and Loop all work with it.
- The first time you open the score, the app suggests the first part written for your instrument (an alto sax gets the alto part). You can change it whenever you like; the choice is remembered for each score.
- The **Other parts** button plays the rest, each at its real pitch, with a softer sound than Melody. It starts turned on. Turn it off to play with the metronome only.
- The other parts follow the tempo you set and the Loop. They do not sound with **Wait**, because there is no tempo there.
- They do sound with **Check**. If the tablet plays them through its speaker, the microphone hears them too and may mark notes you did not play: use headphones or turn **Other parts** off.
- The tempo and the jump markings (D.C., coda…) are taken from the chosen part and, if they are not written there, from another part in the file.
- The list and the button only appear with files that have more than one part. With a single part, the app looks the same as always.
- The other parts sound at the pitch the file itself states. If the file does not say what key each part is written in (this happens with some scanned scores), transposing instruments will sound out of tune.
- The PDF view with a cursor is still meant for single parts: with a multi-part file, the cursor is shown in the Score view.

### Wait mode

For practising a passage slowly, at your own pace.

1. Turn on **Wait** and tap the round button.
2. The first time, the browser asks for permission to use the microphone. Accept it.
3. The cursor goes to the first note and stays there. Under the bar number you see, for example, “Play F♯ · hearing F♯ +12”: the note it expects, the one it hears, and the tuning deviation in cents (hundredths of a semitone).
4. When you play the right note, the cursor moves on to the next one. Rests are skipped automatically.

Useful details:

- Note names are those of the score written for your instrument, not the concert pitch.
- A note counts as right within half a semitone.
- If there are two identical notes in a row, you have to attack the second one again (tongue it or stop the sound).
- In this mode the metronome and melody do not sound, and **Count-in** has no effect.
- The microphone sound is analysed on the device itself and is not sent anywhere.

### Check

For seeing, after playing a passage with the metronome, what you actually played.

1. Turn on **Check** and tap the round button. The count-in sounds and the cursor moves at the set tempo, as usual.
2. Play. A mark appears under each note.
3. When you stop (or reach the end) a summary appears: how many notes were right, how many were different, how many were not played, and how many entries were early or late.

| Mark | Meaning |
|---|---|
| Green dot | The written note sounded. |
| Red dot with a note name | A different note sounded: the name is the note heard, read as in your score. “8ve up” or “8ve down” if it was the same note in another octave. |
| Grey ring | Nothing sounded during that note. |
| “early” / “late” | The note was right, but it started before or after its place, by more than the chosen level allows. |
| ↑+25 / ↓−25 | Tuning of a long note: sharp or flat, in cents. Shown from the threshold set by the chosen level. |

#### Check level

In the library, under the instrument, the **Check level** list sets how demanding the app is. It is remembered from one session to the next.

| Level | Entry: early or late allowed | Minimum | Tuning: flagged from |
|---|---|---|---|
| 1 · Beginner | 25 % of the beat (a sixteenth note) | 150 ms | 40 cents |
| 2 · Basic | 22 % of the beat | 130 ms | 35 cents |
| 3 · Intermediate (default) | 20 % of the beat | 110 ms | 30 cents |
| 4 · Advanced | 17 % of the beat | 95 ms | 25 cents |
| 5 · Demanding | 15 % of the beat | 80 ms | 20 cents |

- The entry margin is the larger of the two figures: the percentage of the beat or the minimum. At ♩ = 60, level 3 allows 200 ms; at ♩ = 120, 110 ms.
- On fast notes the margin is never more than half the distance to the neighbouring note (with a floor of 80 ms), so that a sixteenth-note passage is not all counted as right.
- The level does not change which note counts as right: a different note and a note not played are marked the same at every level.
- When you change level, the marks from the last run are recalculated without playing again.
- Level 5 is the most demanding the app can judge reliably: it measures every 20 ms and the attack does not start the same way on every note, so below about 50–60 ms it cannot tell a mistake from a measuring error.

Useful details:

- The marks stay on screen when you stop, so you can go over them calmly, even if you turn **Check** off. They are cleared when you start another **Check** or **Wait** run, or open another score.
- **Check** and **Wait** cannot be used at the same time; turning one on turns the other off.
- With **Check** on, **Melody** does not sound, so that the microphone does not mistake it for your instrument. The metronome click does sound and the app ignores it.
- **Entries are measured against your average for the run.** The tablet takes a moment to play the click and to pick up the sound, and that delay differs from device to device. The app works it out by itself from the run (it needs at least eight notes) and remembers it. So it flags the notes that come early or late compared with the others, but it does not detect if you are always slightly ahead of or behind the click.
- With two identical notes in a row, the entry of the second is only measured if there is a break in the sound between them.
- Very fast notes at high tempos may not be assessed, or may be assessed wrongly: the app needs to hear each note for a few hundredths of a second.
- The marks are shown in the Score view and, if the PDF matches the MusicXML, also on the PDF.

### Loop

For drilling a passage: it repeats it non-stop and, if you want, keeps raising the tempo.

1. Turn **Loop** on. A row with three settings appears under the buttons, and two blue brackets mark the passage on the score.
2. Choose the **first bar** and the **last bar** (the numbers are the ones printed in the score).
3. Choose how much to **raise the tempo per lap**: from 0 (no change) to +10 beats per minute.
4. Set the starting tempo as usual and press the round button.

How it behaves:

- Each lap starts where the previous one ends, without losing the beat. If **Count-in** is on, a bar of clicks sounds between laps so you can breathe and get ready; if it is off, the passage repeats straight away.
- **Without Check**, the tempo goes up on every lap.
- **With Check**, the tempo only goes up if the lap went well at the chosen **check level**: at most one note in ten with a mistake (wrong note, not played, or early or late entry). Tuning does not count. If it did not go well, the lap is repeated at the same tempo.
- On the right of the row you can see which lap you are on and how the previous one went: “Lap 4 · last one, 15 of 16 right · up to 88”.
- The Check marks are those of the last lap; they are refreshed note by note as you play the next one.
- The loop also works with **Wait**: when you play the last note of the passage, the cursor goes back to the first. There is no tempo to raise there.
- With the loop on, the round button always starts at the first bar of the passage.
- The passage and the increase are remembered for each score. The tempo you reach is not saved: next time the score opens at its usual tempo.
- The tempo never goes above 220.
- If the piece has repeats, the passage is the first time the first bar is played and, from there, the first time the last bar is played.

### Turning pages

- In the PDF view, tap the right side of the screen to go forward and the left side to go back. **Page** fits the whole page to the screen; **Width** fits it to the width and scrolls vertically.
- With a Bluetooth pedal or a keyboard: arrow keys or Page Up / Page Down. The space bar starts and stops.
- With the cursor running, the score turns by itself.

## Preparing your scores

**MusicXML.** This is the format that enables the cursor, the rhythm click, the melody and wait mode. Notation programs export it: Dorico, MuseScore, Sibelius, Finale… Both uncompressed (`.musicxml` or `.xml`) and compressed (`.mxl`) work; compressed is what MuseScore and many sheet music websites save by default.

**PDF.** Any PDF can be viewed and paged through. If you only have the PDF, the app works as a reader with a beat metronome.

**Cursor on the PDF.** It only appears if the PDF and the MusicXML come from the same layout: same part, same pages, same system breaks. This has been checked with files exported from Dorico. If they do not match, the app tells you and the cursor is only shown in the Score view.

**Paper or scanned scores.** They first have to be converted to MusicXML with an optical music recognition program, for example [Audiveris](https://github.com/Audiveris/audiveris), which is free. The result nearly always needs correcting by hand in a notation program.

## Known limitations

- The screen stays on while the app is open and visible. If the tablet has battery saver turned on, Android may prevent this and turn it off anyway.
- The part you study is a single line: wait mode and check recognise one note at a time, not chords. The other parts can have chords.
- All the other parts sound at the same volume and with the same sound; they cannot be turned off one by one.
- Available instruments: soprano, alto and tenor saxophone, B♭ clarinet, B♭ trumpet and flute. Low instruments (baritone saxophone, trombone, bass…) are not available yet.
- If the MusicXML has several parts, the first one is used.
- Tempo changes within the piece are not followed: the tempo is the one you set. If the file has no tempo, it starts at 100 quarter notes per minute.
- Wait mode does not follow the musician in time: if you miss a note, the cursor stays on it until you play it.
- **Check** assesses the note and its entry, not the exact length of each note, nor articulation or dynamics.
- Wait mode is being tested with real instruments; it may need adjusting depending on the microphone and the noise in the room.
- The library is saved in the browser on each device. It is not synced between devices and is lost if the browser data is cleared, so keep your original files.

## Privacy

The scores you add stay on your device. The app has no server of its own, needs no sign-up, and does not send scores or sound anywhere.

## Questions, bugs and suggestions

Everything is discussed here on GitHub, in the **[Issues](https://github.com/SAXfriend/Atril/issues)** tab of this repository. You need a GitHub account, which is free. You can write in English or Spanish.

1. Go to [Issues](https://github.com/SAXfriend/Atril/issues) and click **New issue**.
2. Give it a short title and explain what happens or what you suggest.
3. If it is a bug, it helps a lot to say which device and browser you use, which score it was (and attach it if you can), which buttons were on, and what you expected to happen.

Before opening a new one, check whether someone has already written about the same thing and add your comment there.

## Buy me a coffee

The app is free. If you find it useful and want to support its development, you can buy me a coffee on [Ko-fi](https://ko-fi.com/saxlover). ☕

## How it is built

The code is visible to anyone who wants to know how it works. It is a web page with no build step.

| File | Contents |
|---|---|
| `index.html` | Interface, library, views, playback, wait mode, check and loop. |
| `engine.js` | MusicXML reading, order of repeats and jumps, timeline and pitch detection. |
| `i18n.js` | Interface texts in each language. |
| `sw.js`, `manifest.webmanifest`, `icons/` | Installation and offline use. |
| `lib/` | Third-party libraries, with their licences. |

## Licence

Anyone may **use** the app for free. **Copying, modifying or redistributing it is not allowed** without written permission. The full terms are in the [LICENSE](LICENSE) file, written in Spanish; that text is the one that applies. In short:

- You may use the app as published at https://saxfriend.github.io/Atril/, install it on your devices from that address, and read this code to see how it works.
- Without written permission from the owner you may not copy or redistribute the app or its code, in whole or in part; modify it or create derived works; publish or host it elsewhere or build it into another product; or sell it or charge for its use.
- The libraries in `lib/` (OpenSheetMusicDisplay, BSD 3-clause; PDF.js, Apache 2.0) belong to their authors and are governed by their own licences.
- Whoever sends a suggestion or a change agrees that the owner may include it in the app without compensation.
- The app is provided as is, without warranty of any kind, including against loss of saved scores.

To ask for permission, or to suggest an improvement, open an issue in [Issues](https://github.com/SAXfriend/Atril/issues).

## Credits

- [OpenSheetMusicDisplay](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay) draws the score from the MusicXML.
- [PDF.js](https://github.com/mozilla/pdf.js), by Mozilla, displays the PDFs.

Each is distributed under its own licence, included in the `lib/` folder.
