# The World in One Day (Hybrid) — news-image-20261129

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/plucky-puffin-46/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/plucky-puffin-46/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

**The World in One Day (Hybrid)** packs the world news of Sunday 29 November 2026 into one 1024×1024 broadsheet: **40 stories, 6 regions, 8 fields**. The PP wins Spain's snap election and Vox enters government; Myanmar air raids kill 70+; Shenzhou-23 leaves Tiangong carrying Pakistan's first astronaut; Antonelli wins the Qatar Grand Prix; Italy take a fourth straight Davis Cup; France beat South Africa 40–34 to win the first Nations Championship; protests turn violent in Tirana; a warehouse fire roils Hong Kong; 2,000 migrants reach Crete; and the Macy's 100th parade gets its do-over a day late. Thirteen illustrated panels carry the most visual stories, a UTC timeline follows the day's timed events, a numbers box holds the key figures, and 27 further stories fill the also-list beside a dotted world map. Every story carries an honesty grade (OFFICIAL / REPORTED / CLAIM / SOURCES), and the footer is frank about dates: the LA quake, the Taiwan vote, the Macy's parade and Mike Love's death belong to Saturday 28 November, Black Friday sales and the US bank seizure to Friday 27 November — and it names what was still to come when the day ended, the Gagauzia run-off winner, Spain's coalition talks and the Shenzhou-23 landing. The thirteen panel pictures are AI-generated editorial illustrations, made for their stories with no text in the art; every word on the page is typeset by code (Python/PIL). `main.ts` carries the poster to `/output/entry.png`.

## How it was put together

The page is rendered at 2048×2048 and scaled down to 1024×1024. Before the image is accepted, every text element's rendered width is measured in pixels — the audit reports zero overflows, every margin at least 8 pixels at final size — and the render is deterministic, so the same script gives byte-identical output on every run. This hybrid poster is 1024×1024 and 310,218 bytes, checked at full size and at 300 pixels across for legibility. (The photographic AI art compresses poorly as an RGB PNG, so the finished poster is saved with an adaptive 256-colour palette and dithering to stay well under the 1 MiB cap — the same fallback the 28th edition's hybrid used.) A second version with the same layout was built for this edition — a fully programmatic PIL poster with the same layout — and the hybrid is the final entry.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?r=rk2jtqf1) in the [news-image-20261129](https://make.fun/bounty/news-image-20261129) bounty, $100 in USDC.</sub>
