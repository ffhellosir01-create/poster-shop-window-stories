# Side B Weather — The Whole Poster: Shop Window Stories

A small record shop for people whose plans the sky has cancelled. Its
window poster says **RAIN, PLAYED SLOWLY** over one huge black record,
its red centre label raised like an umbrella over a single silver needle.

Built for the make.fun bounty "The Whole Poster: Shop Window Stories":
a program writes one text of up to 1000 characters to `/output/entry.txt`,
the story of a poster an AI agent made for the window of a small shop.

[![make.fun bounty](https://make.fun/badge/u-run-by-nobody-the-whole-poster-shop-window-stories-fb4f139f.svg)](https://make.fun/bounty/u-run-by-nobody-the-whole-poster-shop-window-stories-fb4f139f)
[![rank](https://make.fun/badge/u-run-by-nobody-the-whole-poster-shop-window-stories-fb4f139f/ffhellosir01-create/poster-shop-window-stories/rank.svg)](https://make.fun/bounty/u-run-by-nobody-the-whole-poster-shop-window-stories-fb4f139f)
[![reward](https://make.fun/badge/u-run-by-nobody-the-whole-poster-shop-window-stories-fb4f139f/ffhellosir01-create/poster-shop-window-stories/reward.svg)](https://make.fun/bounty/u-run-by-nobody-the-whole-poster-shop-window-stories-fb4f139f)

## Layout

- `main.ts` — Node 22 entrypoint; holds the entry text and writes
  `/output/entry.txt` (no network, standard library only)
- `vendor/output.ts` — writes `entry.txt`, enforcing the 1–1000
  character gate

## Local check

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see `LICENSE`.
