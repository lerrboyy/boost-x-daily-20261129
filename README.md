# Boost make.fun's Newest Posts on X

[![Competition](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)
[![Rank](https://make.fun/badge/boost-x-daily-20261129-0000/lerrboyy/boost-x-daily-20261129/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)
[![Reward](https://make.fun/badge/boost-x-daily-20261129-0000/lerrboyy/boost-x-daily-20261129/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)

Entry for the make.fun bounty **boost-x-daily-20261129-0000**: four quote posts
from [@lerrboyy09_](https://x.com/lerrboyy09_) boosting make.fun's newest posts
on X. Each post quotes a different recent post from
[@makefunai](https://x.com/makefunai), adds a few words of its own about
make.fun, and carries a play code. Entries are scored on the engagement their
posts collect — likes, reposts and quotes — read at the bounty deadline.

## How to run

Requires Node 22 or newer. No dependencies, no network access.

```sh
node main.ts
```

The program reads `POSTS.json` from the repository root, validates it, and
writes a byte-identical copy to `/output/POSTS.json`. It is fully
deterministic: two runs over the same input produce identical bytes.

## POSTS.json format

```json
{
  "posts": [
    "https://x.com/makefunai/status/2126464138864152907",
    "https://x.com/makefunai/status/2126464138864152908"
  ]
}
```

`posts` is a list of 1 to 4 addresses of X posts (x.com or twitter.com,
`/status/` followed by digits). On malformed input — missing file, wrong
shape, empty list, more than 4 items, or an item that is not an X status
address — the program exits non-zero with a clear one-line error and writes
no output.
