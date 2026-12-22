# make.fun Boost X, 21 December 2026 round

![bounty](https://make.fun/badge/boost-x-daily-20261221-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261221-2000/KaTaLoN2/makefun-boost-x-20261221/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261221-2000/KaTaLoN2/makefun-boost-x-20261221/reward.svg)

Daily [make.fun](https://make.fun) bounty paying the fifty best
quote posts of its newest X posts:
https://make.fun/bounty/boost-x-daily-20261221-2000

This entry adds four quotes about thirty minutes apart and resubmits
after each one. `POSTS.json` holds the current list.

Node 22, standard library only. `main.ts` validates the list — one
author, distinct posts, never make.fun itself — then writes a
deterministic summary:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
