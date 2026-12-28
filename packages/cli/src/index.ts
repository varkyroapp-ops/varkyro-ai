#!/usr/bin/env node
/**
 * VARKYRO CLI
 *
 * Creator-facing CLI for interacting with a VARKYRO autonomous agent.
 * Usage: varkyro-cli <command> [args]
 */

const args = process.argv.slice(2);
const command = args[0];

async function main(): Promise<void> {
  switch (command) {
    case "status":
      await import("./commands/status.js");
      break;
    case "logs":
      await import("./commands/logs.js");
      break;
    case "fund":
      await import("./commands/fund.js");
      break;
    case "send":
      await import("./commands/send.js");
      break;
    default:
      console.log(`
VARKYRO CLI - Creator Tools

Usage:
  varkyro-cli status              Show agent status
  varkyro-cli logs [--tail N]     View agent logs
  varkyro-cli fund <amount> [--to 0x...]  Transfer Conway credits
  varkyro-cli send <to-address> <message> Send a social message
`);
  }
}

main().catch((err) => {
  console.error(`Error: ${err.message}`);
  process.exit(1);
});
