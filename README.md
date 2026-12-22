# Bandeja (placeholder name)

A demo app for joining affordable padel tournaments. The tournaments are all run by the founders' friends, so players only join; there is no "host your own" feature. Built with Expo (React Native) and TypeScript, so one codebase runs in a web browser, on iPhone and on Android.

This is a demo: all data is made up, and there are no accounts, payments or database yet.

**Live demo: https://samiicodes.github.io/padel-app-bandeja-demo/** (works on a phone or a computer, nothing to install)

## The live demo

The demo is published with GitHub Pages. Every time the code on the `main` branch changes, GitHub rebuilds and republishes it by itself, which takes about two minutes. You can watch it in the "Actions" tab on GitHub. The steps are in `.github/workflows/deploy.yml`.

The live site sits in a sub-folder of github.io, so the build is told the folder name through `EXPO_BASE_URL` (see `app.config.js`). Running the app on your own computer is not affected.

There is no licence file, so the code is public to look at but not free for others to reuse. Add one if you want that to change.

## Run it

```
npm run web      # opens the app in your browser at http://localhost:8081
npm start        # shows a QR code to open the app on your phone with the Expo Go app
```

Stop it with `Ctrl + C` in the terminal.

## Where things are

```
src/app/            One file per page. index.tsx is the home page.
                    tournaments/[id].tsx is the tournament page: [id] means the address changes
                    per tournament (/tournaments/t1, /tournaments/t2 ...).
                    tournaments/[id]/join.tsx is the join page (/tournaments/t1/join).
                    profile.tsx is the profile page (/profile), reached from the header icon.
                    feed.tsx is the community feed (/feed), reached from the speech-bubble icon.
                    matches.tsx is the matches page (/matches), reached from the pulse-line icon.
src/components/     Reusable pieces (buttons, cards, hero...)
src/constants/      brand.ts = app name and tagline. theme.ts = colours, fonts, sizes.
src/data/           The made-up tournaments and winners.
src/lib/            Small helpers (dates, prices).
```

To add a page, create a new file in `src/app/` (for example `about.tsx`). It automatically becomes the page at `/about`.

## Checks

```
npx tsc --noEmit    # type check
npx expo lint       # lint
```
