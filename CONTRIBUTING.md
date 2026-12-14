# Contributing to flisk-example

## Set up and verify

Install [Bun](https://bun.sh/docs/installation), [Docker](https://docs.docker.com/get-docker/) (start it), [Tilt](https://docs.tilt.dev/install.html) and the [Flisk CLI](https://github.com/flisk-sh/flisk-cli#installation) first. Run `bun install --frozen-lockfile`; it also installs the Flisk version pinned in `package.json`, which the `bun run` scripts use. Then run `bun run flisk:project` and `bun run flisk:dry-run`. Run `bun run flisk:up` to check the live landscape. Use `flisk status` to inspect it and `flisk down` to stop it.

## Submit a change

Fork this repository and create a branch from the default branch. Keep each pull request focused on one change. Use a short commit subject such as `docs: clarify the setup steps`, and sign off your commits with `git commit -s`.

Open a pull request against the default branch. Describe the change, link the issue if there is one, and list the checks you ran and their results.
