import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "Mint your AgentQuest badge now to claim founding-member status, start your streak today, and be first in line for quests and rewards before this cohort fills.\n");
