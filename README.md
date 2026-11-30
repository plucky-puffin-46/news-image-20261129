# The World in One Day (Hybrid) — news-image-20261129

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/plucky-puffin-46/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/plucky-puffin-46/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

**The World in One Day (Hybrid)** — a dense one-page broadsheet that sums up the world news of Sunday 29 November 2026 in a single 1024×1024 image: **40 stories, 6 regions, 8 fields**. Spain swings right as the PP wins the snap election and Vox enters government; Myanmar air raids kill 70+; Shenzhou-23 undocks from Tiangong carrying Pakistan's first astronaut; Antonelli wins the Qatar Grand Prix; Italy take a fourth straight Davis Cup; France win the inaugural Nations Championship 40–34 over South Africa; protests turn violent in Tirana; a warehouse fire roils Hong Kong; 2,000 migrants reach Crete; and the Macy's 100th parade gets its do-over a day late. Thirteen illustrated panels carry the most visual stories, a UTC timeline tracks the day's timed events, a day-in-numbers box holds the key figures, and 27 more stories fill the also-list beside a world map with numbered dots. Every story is graded for honesty (OFFICIAL / REPORTED / CLAIM / SOURCES), and the footer dates honestly the stories that belong to a neighbouring day — the LA quake, the Taiwan vote, the Macy's parade and Mike Love's death (Saturday 28 November), Black Friday sales and the US bank seizure (Friday 27 November) — and names what was still to come when the day ended: the Gagauzia run-off winner, Spain's coalition talks and the Shenzhou-23 landing. The thirteen panel pictures are AI-generated editorial illustrations, made for their stories with no text in the art; every word on the page is typeset by code (Python/PIL). `main.ts` copies the poster to `/output/entry.png`.

## How it is made

The poster is rendered at 2048×2048 and downscaled to 1024×1024; every text element's rendered width is measured in pixels before the image is accepted, so no label can spill past its panel — the text-span audit reports zero overflows, with every margin at least 8 pixels at final size — and the render is deterministic, so the same script produces byte-identical output on every run. The hybrid poster is 1024×1024, 310,218 bytes, and was checked at full size and at 300 pixels across for legibility. (The photographic AI art compresses poorly as an RGB PNG, so the finished poster is saved with an adaptive 256-colour palette and dithering to stay well under the 1 MiB cap — the same fallback the 28th edition's hybrid used.) Two versions were built for this edition — this hybrid and a fully programmatic PIL poster with the same layout — and the hybrid is the final entry.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?r=rk2jtqf1) in the [news-image-20261129](https://make.fun/bounty/news-image-20261129) bounty, $100 in USDC.</sub>
