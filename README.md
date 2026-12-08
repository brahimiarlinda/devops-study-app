# DevOps Bootcamp Study

An iPhone study app (PWA) for my DevOps bootcamp notes: flashcards with spaced repetition, quizzes, a notes reader and a progress dashboard. It works offline and doesn't need the App Store.

## Install on iPhone
1. Open `https://<your-github-user>.github.io/devops-study-app/` in **Safari**.
2. Tap **Share → Add to Home Screen**.
3. Open it from the home screen icon. It runs full-screen and works offline.

## Adding a new module
1. Add `content/modules/05-<name>.md` (start it with `# 5 - Title`).
2. Ask Claude: *"generate cards and a quiz for module 5"*. This creates
   `content/cards/05-<name>.json` and `content/quizzes/05-<name>.json`.
3. Commit and push to `main`. GitHub Actions tests, builds and deploys. The app on the phone updates the next time it is opened online.

Card ids (`m05-c01`, …) must stay stable, because progress is stored per id.

## Notes pasted on the phone
The **Add** tab saves pasted notes on the device. Lines like these become flashcards:

```
Q: What is /etc?
A: System settings files
```

**Export** copies a note so it can be added to the repo as a module later.

## Backup
Progress lives in the phone's local storage. iOS can clear it if the app goes unused for weeks, so use **Add → Back up progress** now and then.

## Develop
```
npm install
npm run dev        # local dev server
npx vitest run     # unit tests (SRS + Q/A parser)
npm run build && npm run preview
```
