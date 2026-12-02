# Felvidek: Korean Translation Patch (한국어 패치)

This patch adds **Korean** as a selectable language in Felvidek. It uses the game's existing translation plugin (`SRD_TranslationEngine`), so the original Slovak text and the other eight languages are unchanged.

---

## What's in the patch

```
Felvidek_Korean/
├── data/
│   ├── Translations.json      ← all languages + new "Korean" entries
│   ├── Korean.json            ← Korean language file (same layout as English.json)
│   ├── Actors.json            ┐
│   ├── Classes.json           │
│   ├── Skills.json            │  database files: only the Note fields changed
│   ├── Items.json             │  (each now has a <Korean Translation> block)
│   ├── Weapons.json           │
│   ├── Armors.json            │
│   ├── Enemies.json           │
│   └── States.json            ┘
├── fonts/
│   ├── gamefont.css           ← adds a Korean font for Hangul characters only
│   ├── FelvidekHangul-Regular.ttf ← Korean font, matched to Argesta (see Font notes)
│   └── FelvidekHangul-OFL.txt  ← font license (keep it with the font)
├── js/
│   ├── plugins.js             ← your plugin list with Korean added (see below)
│   └── plugins/
│       └── KoreanFontPreload.js ← loads the Korean font before the title screen
├── Korean_review.csv          ← every line in Slovak / English / Korean, for proofreading
└── README.md
```

---

## Before you start

1. **Back up** your `data/`, `fonts/` and `js/` folders (or the whole project).
2. **Check for plugin changes.** The included `js/plugins.js` is your own file with exactly two changes:
   - `"Korean"` added to the end of SRD_TranslationEngine's **Languages** list
   - a new `KoreanFontPreload` entry (ON) at the end of the plugin list

   If you've changed plugins or plugin settings since sending your `js` folder, **don't copy `plugins.js`**. Make those two changes in the Plugin Manager instead (Option A, Step 2).
3. **Check for database changes.** The database files in this patch are copies of the versions you sent, with Korean notes added. If you've edited Actors, Items, Skills, etc. since then, **don't overwrite them**. Follow [Option C](#option-c-you-changed-the-database-since-sending-the-files) instead.

---

## Option A: Patch the RPG Maker MV project (recommended)

Use this option if you have the editable project (the folder with `Game.rpgproject`).

### Step 1: Copy the files

Copy the `data`, `fonts` and `js` folders from the patch into the project folder, next to `Game.rpgproject`. Overwrite when asked.

```
YourProject/
├── Game.rpgproject
├── data/      ← patch files go here
├── fonts/     ← patch files go here
└── js/plugins/← KoreanFontPreload.js goes here
```

### Step 2: Check the Plugin Manager

If you copied the included `js/plugins.js`, this is already done. Open **Tools → Plugin Manager** and confirm that:

- **SRD_TranslationEngine → Languages** ends with `Korean`
- **KoreanFontPreload** is in the list and **ON**

If you did **not** copy `plugins.js`, make these changes yourself:

1. Double-click **SRD_TranslationEngine**, open **Languages**, and add `Korean` as the **last** entry, after Ukrainian. It must be last, because the game saves the player's language choice by its position in this list.
2. Double-click an empty row, pick **KoreanFontPreload**, and set Status to **ON**.
3. Click **OK**, then **Apply**.

### Step 3: Test

1. Playtest (**F12** or the ▶ button).
2. Go to **Options → Language** and choose **Korean**.
3. Check the title menu, a conversation, the item menu and a battle.

### Step 4: Deploy

Use **File → Deployment** as usual. The new files are included automatically.

---

## Option B: Patch a game that's already deployed

Use this option if you only have the exported game (the folder with `Game.exe`).

In a deployed game, the same folders live inside `www/`:

```
Felvidek/
├── Game.exe
└── www/
    ├── data/
    ├── fonts/
    └── js/
        ├── plugins.js
        └── plugins/
```

### Step 1: Copy the files

Copy the patch's `data`, `fonts` and `js` folders into `www/`. Overwrite when asked, **including `www/js/plugins.js`**.

### Step 2: Test

Run `Game.exe`, then choose **Options → Language → Korean**.

---

## Option C: You changed the database since sending the files

Don't overwrite the 8 database files. Do this instead:

1. Copy everything else as in Option A or B: `Translations.json`, `Korean.json`, `fonts/` and `js/`.
2. Open each patched database file (e.g. `data/Items.json`) in a text editor.
3. For each entry, copy its `<Korean Translation> … </Korean Translation>` block.
4. In the RPG Maker editor, open the same entry in the **Database**, for example Items → Plum Wine.
5. Paste the block at the end of its **Note** box, after the existing `<Ukrainian Translation>` block.

Example Note block (Actor 1, Pavol):

```
<Korean Translation>
[name]:파볼
[nickname]:팔리
[profile]:발칸에서 튀르크에 맞선 십자군 원정의 참전 용사.
</Korean Translation>
```

> If you only **added** new dialogue since sending the files, the new lines will appear in Slovak when Korean is selected, as they would in any other language. Add them to `Translations.json` under `"Korean"`, or send me the new files and I'll translate them.

---

## Troubleshooting

| Problem | Cause / fix |
|---|---|
| **Korean isn't in the language menu** | `Korean` wasn't added to SRD_TranslationEngine's **Languages** parameter, or it's spelled differently. It must be exactly `Korean`. |
| **Menus are Korean but names/items are not** | The 8 database files weren't copied, or the `<Korean Translation>` blocks are missing from the Note fields. |
| **Korean letters show as empty boxes (□)** | `fonts/gamefont.css` or `FelvidekHangul-Regular.ttf` wasn't copied to the right `fonts/` folder. In a deployed game that's `www/fonts/`. |
| **The first Korean text uses a different font for a moment** | The `KoreanFontPreload` plugin isn't enabled. |
| **Plugins you changed recently are back to old settings** | You copied the included `plugins.js` over a newer one. Restore your backup and add Korean in the Plugin Manager instead (Option A, Step 2). |
| **Other languages look different** | They shouldn't. The new font only applies to Hangul characters. Check that you used the patched `gamefont.css`, not a different one. |

---

## Font notes

The game's font, **Argesta Headline**, has no Korean letters. The patch adds **Felvidek Hangul**, a version of **Nanum Myeongjo** that I adjusted to sit next to Argesta.

**Why Nanum Myeongjo:** I compared 7 free Korean serif families (Nanum Myeongjo, Noto Serif KR, MaruBuri, Gowun Batang, Song Myung, Hahmlet, Diphylleia). I rendered each at the game's real text settings (24px with a 4px outline) and measured each against Argesta.

| Font | Vertical stem | Thick/thin contrast | Full Hangul coverage |
|---|---|---|---|
| Argesta Headline (Latin) | 0.072 em | 4.8 : 1 | — |
| **Nanum Myeongjo Regular** | **0.075 em** | **2.1 : 1** | ✅ 11,172 syllables |
| Noto Serif KR Regular | 0.077 em | 1.7 : 1 | ✅ |
| MaruBuri Regular | 0.077 em | 1.5 : 1 | ✅ |
| Hahmlet / Diphylleia / Song Myung | heavier or softer styles | | ❌ common syllables only |

Nanum Myeongjo has the closest stroke weight and the sharpest thick/thin contrast, which suits Argesta's high-contrast, wedge-serif look.

**What was adjusted:** the Hangul was scaled to **95.5%** around its centre. This keeps Nanum's own designed Hangul-to-capitals ratio (1.24×) when it is paired with Argesta's capital height. As a result, Korean no longer looks oversized next to numbers and names, and its stems match Argesta almost exactly (0.0716 vs 0.072 em).

**Why the two fonts aren't merged into one file:** Argesta's file is marked "All rights reserved" by atipo, so modifying or merging it isn't safe for a commercial release. Instead, `gamefont.css` combines the two at runtime as a single `GameFont`. Argesta draws Latin, numbers and punctuation, and Felvidek Hangul draws only Korean characters. Players see one font, and Argesta's file is untouched.

## Notes on the translation

- **Style:** the archaic English ("thou art", "'tis") is translated into 사극체, the speech style of Korean historical dramas.
- **Joke names follow the original Slovak:** Vecheť = **짚단이** (Strawbundle), Ňuma = **멍충이** (Dimwit), Pijak = **술꾼**.
- **Untranslated on purpose:** Jozef's Hungarian swearing, the Romani lines and the German greeting stay in their original languages, as in the English version.
- **Word wrap:** 181 long single-line messages got a `<WordWrap>` tag in Korean only, so they don't run past the message window.
- **Proofreading:** `Korean_review.csv` opens in Excel or Google Sheets. A native Korean proofreader should do a playtest pass before release.

## Credits & license

- Korean translation: Hana Eun-Seo
- Korean font: **Felvidek Hangul**, modified from **Nanum Myeongjo** © NHN Corporation, licensed under the [SIL Open Font License 1.1](fonts/FelvidekHangul-OFL.txt). It may be bundled with commercial games; keep the license file next to the font.
