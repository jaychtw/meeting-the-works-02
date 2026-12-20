# Meeting the Works II · William Shakespeare

*To be is the only option.*

[Play at Jolly Chubby Studio](https://jollychubbystudio.com/meeting-the-works-02/) · [The Midnight Theatre](https://jollychubbystudio.com/meeting-the-works-02/#midnight) · [The Unwritten Sea](https://jollychubbystudio.com/meeting-the-works-02/#sea)

## Two ways into a play

[Download the complete volume](https://github.com/jaychtw/meeting-the-works-02/raw/refs/heads/main/Meeting-the-Works-II-Complete.html) and open the saved HTML file. The entrance offers both experiences in English and Traditional Chinese. Both can run offline. Use the bar above the game to switch between them or return to the entrance.

**I · [The Midnight Theatre](midnight/README.md)**  
Walk a candlelit aisle, lift the curtains on five miniature performances and approach the looking glass. The original review build is preserved in full under `midnight/`. Its standalone file is byte-identical to the approved theatre.

**II · [The Unwritten Sea](https://github.com/jaychtw/meeting-the-works-02/raw/refs/heads/main/The-Unwritten-Sea.html)**  
A manuscript takes the shape of a ship. At each of four shores, a line from Shakespeare opens the way. Steer into a word to write the next line of your own sonnet. You can keep a poem, revise it one line at a time or sail again. No time limits, network services or account needed.

下載完整雙篇章的 HTML 檔，在瀏覽器開啟即可離線遊玩。點「繁」切換語言。上方的導覽列可切換篇章，或回到選單。

**I・午夜劇場**　沿著昏暗的走道探索五齣迷你戲劇，在最後一面鏡子前停下腳步。

**II・未寫之海**　駕著手稿摺成的小船，航過四齣戲。每次選擇一個詞，航跡便化作一行詩。十四行寫完後，可以把詩與畫一起存下來。英文原詩遵循莎士比亞十四行詩的押韻方式，繁體中文為詩意譯文。

### The Unwritten Sea controls

| Action | Pointer | Keys |
| --- | --- | --- |
| Choose a word | Tap a word or drag the ship toward it | Left or right arrow, A or D |
| Continue after a line | Tap the water or the right chevron | Space |
| Undo the latest choice | Curved arrow | U |
| Read the folio or change reading settings | Book | F |
| Pause or mute | Pause or speaker | P or M |

Use the folio to enable reduced motion or an installed English speaking voice. The poem can be exported as an illustrated 1440 × 2190 PNG in the selected language. A separate local save for each module keeps completed choices or performances when the browser permits storage. Switching away from a module leaves the current performance or reading. The saved progress is scoped to the browser and file location.

### A voyage of fourteen choices

Three quatrains cross Verona, Dunsinane and the wood outside Athens. A final couplet returns Prospero’s magic to the sea. The 28 original alternatives produce 16,384 possible English sonnets. The rhyme scheme is ABAB CDCD EFEF GG. Only the opening passages and Sonnet 18 epigraph are Shakespeare’s own words. The new verse and translations were written for this edition. See [sources and artwork](sea/CREDITS.md).

The WebGL water shader samples engraved scenic plates through a moving wave field. Canvas draws the projected paper hull, wind-filled sails, rigging, wake and effects. A Canvas water renderer supports browsers without WebGL. Web Audio scores the passage with a melodic response to each choice.

### Run and test

Serve the repository root on a static server to use `index.html`. Direct routes are `#midnight` and `#sea`. To play directly from disk use the complete edition or one of the two standalone files. No build dependencies beyond Node 20+.

```sh
node tools/build.mjs
node tests/collection.cjs
node tests/voyage.cjs
node tests/vessel.cjs
(cd midnight && node tests/tour.cjs)
```

The build reads the frozen first module and packages the second. The tests compare the packaged resources, enumerate possible poems, measure hull clearance across 1,315 ship poses and simulate controls with browser and graphics interfaces mocked. They do not test live browser layout, speech synthesis or device audio.

The modular lobby is in `lobby.html`. The build creates the offline edition and a self-contained `index.html` with social preview metadata. The original illustrated cover is in `press/`.
