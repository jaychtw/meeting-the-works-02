# Meeting the Works II · The Midnight Theatre

*To be is the only option.*

A chandelier burns over a red carpet. Six little theatres line the aisle, each with its own curtain. You can walk past a play, stop for one scene or see the whole programme in about three minutes.

[Download the self-contained edition](https://github.com/jaychtw/meeting-the-works-02/raw/refs/heads/main/midnight/Meeting-the-Works-II.html) and open the saved file in a modern browser. No connection or account is required. For hosting, serve this directory over HTTP and open the modular `index.html`.

**與作品相遇 II・午夜劇場**

穿過燈光昏暗的劇院走道，六座迷你舞台在面前依次展開。點一下銘牌或向上滑動，就能揭開布幕。看完一場，腳步會帶你走到下一站。你也可以打開節目單，自由選戲，或直接前往最後一座舞台。下載單一 HTML 檔後，用瀏覽器開啟即可離線遊玩。按「繁」切換成繁體中文。

## Walk the aisle

| Action | Pointer or touch | Keyboard |
| --- | --- | --- |
| Walk one stop | Arrows, horizontal swipe or scroll | Arrows or WASD |
| Watch | Touch any visible stage, tap its plaque, swipe up or choose Raise curtain | Space or Enter |
| Pause and resume | Touch the scene or pause control | P or Space |
| Replay, return or advance | Replay arrow, Aisle or Next | R, Escape or right arrow |
| Programme and options | Book | G |
| Sound | Speaker | M |
| Last stage | Touch the glass or wait seven seconds | Space or Enter |

The programme gives a short note on each scene. Choose a title to walk there. A gold star marks a performance seen to the end. Walk again preserves the marks. Every scene is optional. Where local storage is available, this browser remembers the last stop, completed performances and preferences. A new browser or file location may start a separate visit.

The English and Traditional Chinese captions follow each performer. The score is generated locally. Enable spoken English in the programme if your browser lists an installed English voice. Timing and pronunciation vary by device. Reduced motion shortens the camera moves and softens lightning.

## Tonight’s programme

| Stage | Play | Moment |
| --- | --- | --- |
| I | Romeo and Juliet | The orchard beneath Juliet’s balcony |
| II | Macbeth | Three witches at the cauldron |
| III | A Midsummer Night’s Dream | Titania wakes to Bottom’s song |
| IV | The Tempest | A storm at sea |
| V | Hamlet | The soliloquy at Elsinore |
| VI | The last curtain | A mirror and an afterword |

## Build and check

Use Node 20 or later. No package install is needed.

```sh
node tools/pack.mjs
node tests/tour.cjs
```

The packer embeds the complete artwork, style and scripts in one file. The tests compare every embedded asset and script to the sources, then run the release with simulated browser interfaces at four frame rates in both orientations. They exercise clock transitions, gestures, captions, programme, persistence, replay and both endings. They cannot verify live audio, speech availability or browser layout.

The canvas renderer builds a moving perspective aisle, keeps a separate cached miniature for each stage and draws each scene with jointed vector paper figures. The three WebP plates are local. Canvas pixel access for the proscenium requires the self-contained edition or a same-origin static server. Opening the modular index directly from disk is not supported by all browsers.

[Text, artwork and historical sources](CREDITS.md)

Part of Meeting the Works II at Jolly Chubby Studio.
