# BikeWise CLI - Agent Guide

## Overview

This is a CLI for the BikeWise API, which tracks bicycle incidents including crashes, thefts, hazards, and infrastructure issues.

## Common Commands

### Search Incidents
```bash
bikewise incidents --proximity "37.7749,-122.4194" --proximity-square 5000
bikewise incidents --incident-type theft --per-page 20
bikewise incidents --query "hit and run"
```

### Get Incident Details
```bash
bikewise incident 12345
```

### Search Locations
```bash
bikewise locations --proximity "40.7128,-74.0060"
```

## API Key

No API key required - BikeWise API is public.

## JSON Output

Add `--json` to any command for structured output suitable for parsing.
