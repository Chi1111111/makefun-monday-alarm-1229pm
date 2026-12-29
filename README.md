# Monday Ate My Alarm

[![make.fun · u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0](https://make.fun/badge/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0) [![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0/Chi1111111/makefun-monday-alarm-1229pm/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0) [![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0/Chi1111111/makefun-monday-alarm-1229pm/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0)

One self-contained Monday alarm disaster excuse, at most 160 characters,
with the cat as the prime suspect.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`),
prints it, and reports the validated character count on stderr. The
script refuses to run if the excuse ever grows past 160 characters, gains
a second line, or picks up stray leading/trailing whitespace.
