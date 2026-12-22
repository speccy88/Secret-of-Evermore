# Secret of Evermore map tile editor

![Illustrated concept for the Proton Pizza storefront](gallery/cover.png)

Edit 16 × 16 map graphics from the US SNES version of **Secret of Evermore** in a local browser. The editor reads a cartridge dump, displays 6,687 graphics blocks, and exports a new SFC file or an IPS patch. The original file stays untouched.

**[Download the project ZIP](https://github.com/speccy88/Secret-of-Evermore/archive/refs/heads/main.zip)** · [Editor source](Studio.html) · [Proton Pizza patch](ProtonPizza.ips) · [Applying the patch](#how-to-apply-protonpizzaips)

The cover is an AI-generated illustration. The actual four-block change is shown below. The repository contains no playable ROM.

## In-game screenshots

Both Easter eggs appear in **Podunk, 1995**, during the opening sequence. Start a new game, enter the character name and watch the scene outside the Bijou cinema. When the dog runs right and the boy follows, look at the construction fence between the cinema and Doghead Software. The scene scrolls past quickly.

![The boy runs toward two Proton Pizza signs. A pizza slice and proton appear under the right sign.](gallery/podunk-pizza.png)

The game draws the same lettering twice. The sign on the right also has a pepperoni slice and a proton directly underneath it. The neighbouring Coming Soon notice is unchanged.

| Original US cartridge dump | Proton Pizza patch |
| --- | --- |
| ![Original Quick Mart signs and Danger plaque](gallery/podunk-original.png) | ![Replacement shop signs and both symbols](gallery/podunk-pizza.png) |

| Leaving the Bijou | Passing Doghead Software |
| --- | --- |
| ![Boy and dog running past the fence](gallery/podunk-chase.png) | ![The boy calls out Wait for me as the signs scroll left](gallery/podunk-doghead.png) |

**Capture details.** These are full frames from the [Snes9x 2005 libretro core](https://github.com/libretro/snes9x2005), enlarged from 256 × 224 to 768 × 672 with nearest-neighbour scaling. The clean and modified runs used the same controller inputs. To match the camera and animation exactly, the comparison uses frame 9,499 of the clean run and frame 9,510 of the patched run. All 895 changed pixels fall inside the sign area. No artwork was overlaid on the frames.

## Proton Pizza mod

For ProtonPizza, whose question about pixel placement and palette limits inspired the experiment.

| Original graphics | Replacement | Decimal block IDs |
| --- | --- | --- |
| Quick Mart sign | Two-line PROTON PIZZA lettering with small decorations | 4146–4147 |
| Danger sign | A slice of pepperoni pizza and an atom with a positively charged centre | 4144–4145 |

![Quick Mart and replacement Proton Pizza lettering](gallery/shop.png)

![Warning sign and replacement pizza and proton](gallery/warning.png)

These are paired graphics previews in index grayscale. In-game colours depend on the palette assigned by the room. The warning text disappears anywhere the game reuses those two blocks. The patch makes no changes to triggers, dialogue, map layout, collision or gameplay code.

**Test status.** The patch was applied independently and produced exactly the same bytes as the editor. The output passed checksum, reopening and pixel comparison tests. Both replacements were confirmed in the opening sequence on Snes9x 2005. Later gameplay, other emulators and original SNES hardware remain untested.

## Which ROM do I need?

Use your own clean **Secret of Evermore (USA)** SNES cartridge dump. Check the extracted file, not the ZIP. Other regions, translations and previously patched dumps will fail validation.

| Property | Clean input | Proton Pizza output |
| --- | --- | --- |
| Format | Headerless SFC | Headerless SFC |
| Exact bytes | 3,145,728 (3 MiB) | 4,194,304 (4 MiB) |
| CRC32 | `A5C0045E` | `E0A73AF6` |
| SHA-256 | `17c864a76d498feb6479eee8e7d6807b951c66225033228622bb66754baab1db` | `8ae22061617680881b52067d4c1c25a5aa4b14ed3447761c238a5a5e7fed8aa9` |

An extra 512 bytes (3,146,240 total) usually indicates a copier header. Studio strips this header before checking the ROM. External IPS patchers must receive the headerless input. Renaming an SMC file does not remove the header.

To compare the SHA-256 hash, substitute your filename in the appropriate command.

**macOS**

```sh
shasum -a 256 "Secret of Evermore (USA).sfc"
```

**Linux**

```sh
sha256sum "Secret of Evermore (USA).sfc"
```

**Windows PowerShell**

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath ".\Secret of Evermore (USA).sfc"
```

## How to apply ProtonPizza.ips

### Method 1 — Use the included editor

1. Download the project ZIP from the link above and extract it to a folder. Keep the game file separate. Back up existing saves.
2. Open **Studio.html** in a recent Chrome or Edge browser. Open the actual downloaded file, since GitHub's source view shows HTML code.
3. Click **Open ZIP or SFC** and select your own clean game dump. For ZIP input, the ROM must be the first file in a simple stored or deflated archive. If there is an error, extract the SFC first.
4. Wait for **US ROM verified**. Click **Load ProtonPizza.ips** and select the 1,335-byte **ProtonPizza.ips** from the extracted project. This loader accepts only the included example patch.
5. Confirm **4 edited**. Use **View sign** and **View symbols** to inspect both pairs. Click either half of the preview to select that block.
6. Click **Save SFC copy**. The status line should show **E0A73AF6** if you made no additional edits. The browser downloads **Evermore-edited.sfc**. Keep this separate from your clean dump.
7. Open the new SFC in a SNES emulator and start from a fresh boot. Do not load an old save state or leave an auto-patching IPS with the same base name beside the already patched file.

**Shortcut.** Clicking **Apply Proton Pizza mod** on a clean dump creates the same four edits without reading a patch. Use either this button or step 4, once.

### Method 2 — Use a standard IPS patcher

1. Extract the original headerless SFC and verify its size and hash against the input column. Make a working copy.
2. Open an IPS patcher that supports ROM expansion, such as Floating IPS (Flips). Choose **Apply Patch**.
3. Pick **ProtonPizza.ips** as the patch, then choose the clean working copy as the source. Save the output under a new name such as **ProtonPizza.sfc**.
4. Check the result against the output column above. If it is still 3 MiB or the hash differs, start over with the clean file. IPS itself does not check the identity of the base game.
5. Open the patched SFC in Studio to inspect the four edited blocks or load it in an emulator. No second patch is needed.

**To revert**, open the clean SFC again. To keep only one pair, load the mod in Studio, restore each unwanted block with **Restore block**, and save another copy.

## Editing your own tiles

The following views are generated from the editor's graphics library and pixel canvas, arranged for the README. They show the actual decoded and modified pixels, not a running game.

![Graphics library and selected Quick Mart block](gallery/browser.png)

1. Open a clean dump or an SFC exported by Studio. Navigate with the arrows or enter a block ID from 0 to 6686 and click **Go**.
2. Select a preview palette. **Index grayscale** separates all 16 pixel indices. Use **Pick** to sample an existing index, **Draw** to paint or **Fill** for connected areas. Index 0 is displayed as a checkerboard.
3. Select **Pepperoni slice**, **Proton**, **Whole pizza** or **Energy cell** and click **Stamp tile** to replace the current block. The last two designs are optional. Use **Undo**, **Redo**, **Flip horizontally** or **Restore block** as needed.
4. **Save PNG** exports the current block. **Import PNG** expects exactly 16 × 16 pixels. Alpha below 128 maps to index 0. Other pixels snap to the closest RGB colour in slots 1–15. Use index grayscale for an unambiguous round trip when two palette slots have the same colour.
5. Review **Edited only**. Every use of a shared block changes. Save your SFC to resume editing later and **Save IPS patch** to share the changes. Your custom patch targets the original US ROM and can be applied with method 2. Changes are held in memory until saved.

![Positive charge and orbit detail in the pixel editor](gallery/proton-editor.png)

![Pizza slice edited using the Podunk preview palette](gallery/slice-editor.png)

## Palette comparison

The same pixel indices can look very different under different palettes. Each strip contains the four mod blocks followed by two optional stamps. Neon is an illustrative palette. The other three use colour sequences found in the US ROM. Choosing a preview palette does not overwrite any in-game colours.

![Illustrative neon palette](gallery/neon.png)
![Podunk preview](gallery/podunk.png)
![Jungle preview](gallery/jungle.png)
![Sky preview](gallery/sky.png)

For larger concepts, open [Evermore.html](Evermore.html) locally. This separate tool fits artwork into 192 × 144 pixels, compares constrained colour conversion with existing tile matching, and exports PNG, planar graphics or a proposed JSON layout. The layout is experimental and cannot be imported as a playable room.

## Implementation and tests

- Studio reads 6,687 three-byte graphics pointers at file offset `0x2E0000` (HiROM `$EE0000`). It decodes literal and compressed blocks to 256 colour indices each.
- Each modified block uses four planar 8 × 8 SNES 4bpp tiles in row order. A `0x3F` header precedes the 64 literal words. This avoids overwriting variable-length compressed neighbours.
- The exporter extends the file with `0xFF` to 4 MiB, allocates records beginning at `$F00000`, skips bank crossings and repoints only edited entries. The original cartridge header already declares a 4 MiB ROM. Original pointers and checksum bytes are preserved in an editor-specific area at file offset `0x3F0000`. Reopening verifies that the reconstructed base matches the known CRC32.
- The exporter updates the checksum and complement, reopens the output and compares every block. Expansion and metadata may conflict with other hacks. Do not stack patches.
- [verify.cjs](verify.cjs) checks the included patch against an independent IPS reader, verifies the SNES checksum, restores the base, rejects corruption and exercises an all-block replacement. Run with Node.js 22 or newer from the project folder.

```sh
node verify.cjs "/path/to/Secret of Evermore (USA).sfc"
```

To regenerate the documentation views locally, install the optional canvas dependency. The editor itself has no package dependencies and makes no network requests.

```sh
npm install --no-save @napi-rs/canvas
node gallery.cjs "/path/to/Secret of Evermore (USA).sfc"
```

## References

Thanks to black-sliver for [SoETilesViewer](https://github.com/black-sliver/SoETilesViewer). Its [tile decoder](https://github.com/black-sliver/SoETilesViewer/blob/master/tile.h) and [palette references](https://github.com/black-sliver/SoETilesViewer/blob/master/mainwindow.cpp) informed the implementation. This is an independent fan tool. The original game and artwork belong to their respective rights holders.
