# skills

Agent skills by jackqjq. Each skill is a folder under `skills/`, with a `SKILL.md` and its own
`README.md`.

## Install

With the [skills CLI](https://github.com/vercel-labs/skills), install one skill by name:

```
npx skills@latest add jackqjq/skills -g -s <skill>
```

As a Claude Code plugin, add this repo as a marketplace, then install one skill as a plugin:

```
claude plugin marketplace add jackqjq/skills
claude plugin install <skill>@jackqjq-skills
```

In a Claude Code session (2.1.275 or later), one step does both:

```
/plugin install <skill> --marketplace jackqjq/skills
```

A plugin skill runs as `/<skill>:<skill>`, for example `/rethink:rethink`. The skills CLI installs it
as `/<skill>`.

## Skills

| skill | what it does |
|---|---|
| [`rethink`](skills/rethink/README.md) | Grill a request, problem first, until the problem is clear and the intent is shared. It ends with one brief. |

## License

[MIT](LICENSE)
