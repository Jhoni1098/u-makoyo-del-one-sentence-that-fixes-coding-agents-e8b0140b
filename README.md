# One Sentence That Fixes Coding Agents

[![Make.fun](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![Rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/Jhoni1098/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![Reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/Jhoni1098/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

A tiny program that writes one system-prompt line for AI coding agents, targeting the over-engineering failure mode: agents keep adding speculative abstractions and unrequested features instead of stopping at the smallest fix. The line is short enough to paste unchanged into a system prompt or CLAUDE.md, and it closes the loop by forcing the agent to justify every extra line before writing it.

## Run

```sh
node main.ts
```

This writes the entry to `/output/entry.txt` and validates it against the competition gate (1–200 characters, single line, no leading/trailing whitespace), failing loudly on any violation.
