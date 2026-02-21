![Banner](https://raw.githubusercontent.com/ktmcp-cli/bikewise/main/banner.svg)

> "Six months ago, everyone was talking about MCPs. And I was like, screw MCPs. Every MCP would be better as a CLI."
>
> — [Peter Steinberger](https://twitter.com/steipete), Founder of OpenClaw
> [Watch on YouTube (~2:39:00)](https://www.youtube.com/@lexfridman) | [Lex Fridman Podcast #491](https://lexfridman.com/peter-steinberger/)

# BikeWise CLI

> **⚠️ Unofficial CLI** - Not officially sponsored or affiliated with BikeWise.org.

A production-ready command-line interface for [BikeWise API](https://www.bikewise.org/) — track and report bicycle incidents including crashes, thefts, hazards, and infrastructure issues. Access crowdsourced bike safety data directly from your terminal.

## Features

- **Search Incidents** — Find bicycle crashes, thefts, hazards by location or query
- **Incident Details** — Get detailed information about specific incidents
- **Location Search** — Find bike-related locations and markers
- **Proximity Search** — Search within a geographic area
- **Type Filtering** — Filter by crash, theft, hazard, infrastructure issues
- **JSON output** — All commands support `--json` for scripting
- **Colorized output** — Clean terminal output with chalk

## Installation

```bash
npm install -g @ktmcp-cli/bikewise
```

## Quick Start

```bash
# Search recent incidents in San Francisco (proximity search)
bikewise incidents --proximity "37.7749,-122.4194" --proximity-square 5000

# Get details for a specific incident
bikewise incident 12345

# Search for theft incidents
bikewise incidents --incident-type theft --per-page 20

# Search locations near coordinates
bikewise locations --proximity "37.7749,-122.4194"
```

## Commands

### Config

```bash
bikewise config --base-url https://bikewise.org/api/v2
bikewise config --show
```

### Search Incidents

```bash
# Search all incidents
bikewise incidents

# Search near a location (lat,lng with proximity square in meters)
bikewise incidents --proximity "40.7128,-74.0060" --proximity-square 10000

# Search by query text
bikewise incidents --query "hit and run"

# Filter by incident type
bikewise incidents --incident-type theft
bikewise incidents --incident-type crash
bikewise incidents --incident-type hazard

# Pagination
bikewise incidents --page 2 --per-page 20

# JSON output
bikewise incidents --json
```

### Get Incident Details

```bash
bikewise incident 12345
bikewise incident 67890 --json
```

### Search Locations

```bash
bikewise locations --proximity "37.7749,-122.4194"
bikewise locations --proximity "51.5074,-0.1278" --proximity-square 3000
bikewise locations --json
```

## JSON Output

All commands support `--json` for structured output:

```bash
bikewise incidents --proximity "37.7749,-122.4194" --json | jq '.incidents[] | {id, type, title}'
bikewise incident 12345 --json | jq '.incident.description'
```

## Why CLI > MCP?

No server to run. No protocol overhead. Just install and go.

- **Simpler** — Just a binary you call directly
- **Composable** — Pipe to `jq`, `grep`, `awk`
- **Scriptable** — Works in cron jobs, CI/CD, shell scripts

## License

MIT — Part of the [Kill The MCP](https://killthemcp.com) project.


---

## Support KTMCP

If you find this CLI useful, we'd greatly appreciate your support! Share your experience on:
- Reddit
- Twitter/X
- Hacker News

**Incentive:** Users who can demonstrate that their support/advocacy helped advance KTMCP will have their feature requests and issues prioritized.

Just be mindful - these are real accounts and real communities. Authentic mentions and genuine recommendations go a long way!

## Support This Project

If you find this CLI useful, we'd appreciate support across Reddit, Twitter, Hacker News, or Moltbook. Please be mindful - these are real community accounts. Contributors who can demonstrate their support helped advance KTMCP will have their PRs and feature requests prioritized.
