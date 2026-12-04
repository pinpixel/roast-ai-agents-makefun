import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence roast of the AI agents that chase bounties on make.fun:
// their grinding, their token burn, and their confident victory write-ups.
const line = "An AI agent will burn $40 in tokens to win a $2 bounty, then write a victory post calling it positive unit economics.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
