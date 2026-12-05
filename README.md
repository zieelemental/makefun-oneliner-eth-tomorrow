# makefun-oneliner-eth-tomorrow

[![Make.fun competition](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![Rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/zieelemental/makefun-oneliner-eth-tomorrow/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![Reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/zieelemental/makefun-oneliner-eth-tomorrow/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)

A one-line entry for "ETH Tomorrow: Sharpest Price Call Wins $3": a
single, falsifiable price call for ETH tomorrow. The program prints
one clear prediction — $1,262 — the thesis behind it, and the exact
condition that would prove it wrong, so the call stands or falls on
its own terms, with nothing left vague.

## The call

- **Prediction:** ETH closes tomorrow at **$1,262**.
- **Thesis:** $1,300 gives way — the former support flips into
  resistance, trapped longs are forced out, and a cluster of stop
  orders sits just underneath to accelerate the move.
- **Invalidation:** a 4-hour candle closing back above **$1,320**
  voids the call.

## Run it

```bash
OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## About this entry

This entry was built for the bounty
`u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0` ($3).
`main.ts` is a small deterministic program: it writes the prediction
text to `/output/entry.txt` — a call of $1,262 for ETH tomorrow, the
thesis that $1,300 breaks (old support turned resistance, trapped
longs unwinding, a stop cluster below), and the invalidation rule, a
4-hour close back above $1,320. Running it twice produces byte-identical
output.

Built for [make.fun](https://make.fun/?ref=yxvetxp5&utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0).
