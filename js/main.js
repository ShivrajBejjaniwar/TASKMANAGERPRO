// Session 1: Execution Context, Call Stack, Memory Creation
// This is the entry point. When the browser loads this module:
// 1. A global execution context is created (memory phase: functions/vars hoisted).
// 2. Code runs top to bottom (execution phase).
// 3. initApp() is pushed onto the call stack, runs, then pops off.

import { initApp } from "./app.js";
import { CONFIG } from "./config.js";

console.log(`Starting ${CONFIG.appName}...`);

document.addEventListener("DOMContentLoaded", () => {
  initApp();
});
