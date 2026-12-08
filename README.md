# Orc Judge Lab

A synthetic, disposable GitHub target for testing Crost's Twilio Voice AI integration. This repository contains no customer data, production credentials, or company application code. The MIT licence applies only to this repository.

## Test locally

Use Node.js 20 or newer. Run `npm test`; there are no dependencies.

## Live telephone demonstration

Use a separately provisioned Crost judge workspace, with GitHub access limited to this repository. Do not use the founder's personal workspace or broad GitHub installation. Open Crost Settings, generate a one-use phone pairing code, dial +1 (620) 604-3286, and enter the 16 digits on your keypad. Ask which repositories Orc can access. Request a branch with a unique name, such as `judge-demo-1234`, in Orc Judge Lab. Listen to the proposed action, then enter the four-digit action-specific confirmation on the keypad. Check the new `orc/` branch here and the action record in Crost. Use a different suffix each time. Do not request a merge or a change to another repository.

Judge login and repository authorization must be provisioned and verified before the competition entry is submitted. This repository is a safe target, not a substitute for the complete Crost and gateway source code.

## Components

- Crost: https://github.com/joyadeniran/Crost
- Telephone gateway: https://github.com/joyadeniran/wrong-number-voice-ai
- Live application: https://crosthq.com
