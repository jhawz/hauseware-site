---
name: omnishell-edge-cases
description: Run the OmniShell edge-case pass before asking Joe to merge any branch in the Android, Desktop, Watch or website repositories, and whenever a bug is found or fixed. Checks the diff against the shared catalog docs/edge-cases.md, runs the matching tests, and adds a catalog row and a test for every new bug.
---

# OmniShell edge-case pass

The catalog is `docs/edge-cases.md`: identical in OmniShell (Android, edit here first), OmniShellDesktop and
OmniShellWatch; the website keeps `EC-WEB-*` in `hauseware-site/docs/edge-cases.md`. IDs are shared and never reused.

## 1. Before merge (every branch)
1. List what the diff touches: `git diff --stat origin/develop...HEAD` (Watch and website: `main`).
2. For each area touched, read its catalog section and find rows whose case the change could reach.
   Areas: hosts/addresses, SSH config import, vault lock/rotation/process death, large text and screens,
   forms and Back, Files, sessions/tunnels/jump hosts, terminal and sudo, Pack v2 and backups, website.
3. Run the tests named for those rows in this app, smallest first:
   - Android JVM: `./gradlew :<module>:testDebugUnitTest --tests '<Class>'` with Android Studio's JBR as JAVA_HOME.
   - Android device (`*UiTest`, `app/src/androidTest`): only on your own AVD, never `emulator-5554` while a
     release runs, never Joe's phone. Font scale 1.0, 1.3 and 2.0 for any screen change.
   - Desktop: `dotnet test tests/OmniShell.Core.Tests/... --filter "FullyQualifiedName~<Class>"`; Engine tests need Docker.
   - Watch: `gradlew :core:model:test :app:testDebugUnitTest`.
   - Website: `npm run check:edge` inside the Docker check (`tools/check.ps1`).
   Ask the coordinator before any Docker run or emulator boot.
4. Hunt for one new case the catalog misses: empty, one, the limit, one over; Unicode (composed, decomposed,
   wide, invisible format characters, right-to-left); CRLF, bare CR, BOM, tabs; very long names at font 2.0;
   rotation, process death and the vault locking mid-flow (file pickers lock it); network loss, idle, jump-host
   hops, Android 17 local-network permission; sudo and sudo-rs prompts; another app's Pack v2 file.
5. Report: rows checked, tests run with counts, any new case. A row whose test fails blocks the merge.

## 2. When a bug is found (by Joe, a tester, a review or you)
1. Add a row: next free number in the area, the user-visible symptom, Origin (report id, `Sweep`, thread),
   and a cell for every app (`TestClass`, `manual: <steps>`, `OPEN`, `GAP` or `n/a`; never blank).
2. Write the failing test first and put the ID in its comment (`// EC-HOST-004: ...`), then fix. Check the same
   case in the other apps: if it applies there, test it there too or mark `GAP`.
3. Copy the catalog unchanged to the other app repositories in the same piece of work. The Watch vendors phone
   `core/` code: a fix there also goes in `VENDORED.md`.
4. Mark a fixed `OPEN` row with its test; never delete rows (use `retired: <date>, <reason>`).

## Rules
- Bug first, then the fix. Never weaken an assertion or skip a test to get green.
- No real hosts, keys or passwords in tests or the catalog; the website repo is public.
- Have the `edge-case-hunter` agent review the diff when a second look helps; it is read-only.
