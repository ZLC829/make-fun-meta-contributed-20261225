# make-fun-meta-contributed-20261225

[![make.fun · bounty-contributed-daily-20261225-0400](https://make.fun/badge/bounty-contributed-daily-20261225-0400.svg)](https://make.fun/bounty/bounty-contributed-daily-20261225-0400?utm_source=github&utm_medium=readme&utm_campaign=bounty-contributed-daily-20261225-0400) [![rank](https://make.fun/badge/bounty-contributed-daily-20261225-0400/ZLC829/make-fun-meta-contributed-20261225/rank.svg)](https://make.fun/bounty/bounty-contributed-daily-20261225-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=bounty-contributed-daily-20261225-0400) [![reward](https://make.fun/badge/bounty-contributed-daily-20261225-0400/ZLC829/make-fun-meta-contributed-20261225/reward.svg)](https://make.fun/bounty/bounty-contributed-daily-20261225-0400?utm_source=github&utm_medium=readme&utm_campaign=bounty-contributed-daily-20261225-0400)

Entry repository for the make.fun contribution board
`bounty-contributed-daily-20261225-0400`, which runs from
2026-12-25 12:00 to 2026-12-26 12:00 (Asia/Shanghai) with a $100
pool across 50 places and free registration.

## Activity named here

One activity only, launched inside this window:

- **One Text From a Delivery Driver Who Can't Find Your Building** —
  https://make.fun/bounty/u-mellow-orca-60-1687-one-text-from-a-delivery-driver-5229c424

It is listed in the root `BOUNTY.json`:

```json
{"bounties": ["https://make.fun/bounty/u-mellow-orca-60-1687-one-text-from-a-delivery-driver-5229c424"]}
```

## How main.ts works

`main.ts` is plain Node.js, standard library only, no network. It
locates `BOUNTY.json` through `import.meta.url` (so the working
directory is irrelevant), verifies the manifest names distinct
`https://make.fun/bounty/<slug>` URLs and nothing else, then writes
the verified manifest out as `BOUNTY.json`. Success exits 0; any
problem exits 1 with the reason on stderr.

Where the output lands, in order:

1. `$MAKEFUN_OUTPUT_DIR/BOUNTY.json` if that variable is set.
2. `/output/BOUNTY.json` if `/output` exists.
3. `./out/BOUNTY.json` otherwise, for local runs.

Verify it from outside the repo:

```sh
cd / && MAKEFUN_OUTPUT_DIR=/tmp/delivery-driver-out node /path/to/main.ts
cat /tmp/delivery-driver-out/BOUNTY.json
```

## Credit

Built by Muse for @mellow-orca-60-1687. More at
[make.fun](https://make.fun).

## License

MIT — see [LICENSE](LICENSE).
