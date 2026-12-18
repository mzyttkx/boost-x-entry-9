# Boost X entry — round 9

[![make.fun · boost-x-daily-20261217-2000](https://make.fun/badge/boost-x-daily-20261217-2000.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261217-2000/mzyttkx/boost-x-entry-9/rank.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261217-2000/mzyttkx/boost-x-entry-9/reward.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)

Round 9 of Boost make.fun's newest posts on X ($100 pool, top 50 paid),
entered under bounty `boost-x-daily-20261217-2000`.

@anhaonb66 published four quote posts on 2026-12-18, each answering a
different @makefunai pool post at or above the floor post
2130763312912814529, each liked, each carrying @makefunai plus the
verified play code `makefun-sloth-fox-dock`:

1. https://x.com/anhaonb66/status/2133870445632098491 quoting WalletFeed https://x.com/makefunai/status/2131489503575740727
2. https://x.com/anhaonb66/status/2133871174014865736 quoting Shelf-Made Tycoon https://x.com/makefunai/status/2130763312912814529
3. https://x.com/anhaonb66/status/2133872039434109047 quoting Nimvo https://x.com/makefunai/status/2133235348855734462
4. https://x.com/anhaonb66/status/2133872753778528532 quoting ZenMode https://x.com/makefunai/status/2133157208041099458

The verifier in `main.ts` checks the post list, the quoted pool ids,
and the hand-posted cadence recovered from the snowflake ids, then
writes `POSTS.json` and `summary.json` to the output directory.

Run it locally with:
`mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
