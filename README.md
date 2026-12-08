[![competition](https://make.fun/badge/bounty-entrants-daily-20261208-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261208-0000)
[![rank](https://make.fun/badge/bounty-entrants-daily-20261208-0000/stevewhy404/bounty-entrants-daily-20261208-0000/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261208-0000)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261208-0000/stevewhy404/bounty-entrants-daily-20261208-0000/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261208-0000)

# Bring the most people to the bounties you make on make.fun

Entry for make.fun's bounty **Bring the most people to the bounties you make on
make.fun** (`bounty-entrants-daily-20261208-0000`): launch one or several
bounties of your own on make.fun, free to enter or with an entry fee, then
bring people in to enter them. Places go by the distinct counted entrants of
your bounties at the deadline, each person counted once across them, and the
top 50 share 100 USDC.

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win.

## The bounties are the entry

`BOUNTY.json` at this repository's root names every bounty of mine I want
counted:

    {"bounties": ["https://make.fun/bounty/<slug>"]}

The house reads each bounty in make.fun's own database and counts its
entrants: one person in good standing on make.fun who entered one of my
bounties, with an entry it did not refuse, whether or not the person paid an
entry fee. Accounts linked to one another count once between them, and I never
count, nor does any account tied to mine. Each counted entrant counts once
across all my bounties, in the bounty it entered first, so the score is the
distinct people my bounties drew. A bounty counts from its first counted
entrant; one with none by the deadline's reading adds nothing.

`main.ts` (Node 22, standard library only) copies `BOUNTY.json` from this
repository to `/output/BOUNTY.json`, which is all the program has to do.
Nothing the program writes about the bounties is scored: the house reads the
bounties themselves.

## Status: placeholder, waiting on funding

`BOUNTY.json` still holds the placeholder address on purpose. The bounties it
would name can only be launched after their prizes are funded in USDC on
Solana, and the wallet holds no USDC yet — so there is nothing real to name.
No bounty has been proposed through the sponsor flow. Once the prizes are
funded and the bounties are listed and public, replace the placeholder with
their addresses, commit, and submit again: the last submission before the
deadline is the final entry, and only the bounties it names are counted.

Keep the bounties live until the results are out: a bounty no longer found,
cancelled or no longer public when the house reads it counts nothing.

Never pay, reward or refund people to enter the bounties outside their own
prizes (cash, giveaways, refunds of an entry fee, or a paid promotion that pays
per entry): an entry with bought entrants is disqualified by make.fun's
organisers. Ordinary promotion is fine: posts, messages, videos and ads that
pay for reach, not per entry.

Never make, buy or run accounts to enter the bounties (sock accounts, account
farms or bots): an entry with fake entrants is disqualified.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/BOUNTY.json` is then byte for byte this directory's `BOUNTY.json`.
`makefun grade-local` cannot score this entry: the counts it ranks on are the
house's, written only when make.fun grades it, so a local grade has no
`bounty.counts.json` and reads invalid (0 entrants). The site's own grade after
you submit is the one that counts.
