# BioGuard GitHub Pages demo

This frontend-only build is configured for:
https://etticx.github.io/BioGuard-Demo-App/

## Publish
Commit and push all files, including `.nojekyll`, `_expo` and the route folders.
In GitHub Settings > Pages choose Deploy from a branch, main, / (root).
Wait for the Pages deployment to finish, then refresh the website.
No build command, backend, API key, or laptop server is required.

The `/BioGuard-Demo-App` path is built into this version. Renaming the repository requires rebuilding the Expo frontend with its new base path.

## Demo
Follow the steps in the green bar at the top. Data stays in each visitor's browser.
The AI result is a fixed example. Reset demo clears the reports and photos.
Map tiles need internet. The original production application is unchanged.

# BioGuard - frontend-only judges' demo

This folder is a ready-built static website. It reuses BioGuard's exported Grounds/Ecology screens and original Management frontend. There is no backend server, database service, Groq, Ollama, model inference or API key required.

## Host and share

This copy is configured specifically for GitHub Pages at `/BioGuard-Demo-App/`. Publish from the `main` branch and repository root as described above. Keep `.nojekyll` so GitHub serves `_expo`. For another repository name or a root-domain host, rebuild with that host's base path.


To test locally without deploying: from this folder run `python -m http.server 8127`, then open http://localhost:8127/. This is only a static file server, not the BioGuard backend. Double-clicking index.html (file://) is not supported.

## Walkthrough

The green bar at the top shows one step at a time. You can follow it, or use these steps.

1. Click Fill example, then Sign in. The demo account is grounds / 123.
2. Click Use sample photo, then Identify plant. The result is always the same Mimosa pudica example. Click Report sighting.
3. Click Fill example for the place and note. Click Pin plant location, move the map, then click Use this location. Click Submit report.
4. Click Switch to Management and open the report. Tick the box to confirm the plant. The example plan then appears. Click Fill example for the team and date, then Assign removal and replanting.
5. Click Switch to Ecology. Open the job and click Accept job. Choose No more plants found, click Fill example, then Send inspection result.
6. Choose Removal and planting done and tick Removal completed as instructed. Click Fill example, then add the removal photo and the replanting photo with Use sample photo. Click Send to Management.
7. Switch to Management. Click Fill example and Mark inspection reviewed. Click Fill example again, then Approve and schedule inspection.
8. Switch to Grounds. A green message says the plant has been removed. Click See my report. The report shows the removal date.
9. Switch to Ecology and click Go to 3 days before. A reminder says the follow-up visit is due in 3 days. The follow-up is locked until its date.
10. Click Advance to inspection date. Click Open job in the reminder, then Accept job.
11. Choose Not observed, Healthy and No. Click Fill example, add a sample photo, then click Send to Management.
12. Switch to Management. Click Fill example, then Approve and close. Click Download case report (PDF) for a short demo summary. The report from the full app also includes every photo.

## Guide bar

- Show me scrolls to the next control. An amber outline and arrow mark it.
- Fill example fills the empty fields on the screen. It does not change text you typed.
- Demo controls opens the other buttons: switch role, Use sample photo, Go to 3 days before, Advance to inspection date, Go to 2 days after and Hide guide. It also shows the demo date.
- Go to 2 days after shows the red reminder for a missed visit. Click Advance to inspection date to go back.
- Reset demo clears saved progress and starts again from step 1. Use it before each new visitor on a shared computer.
- When the next step needs one of those buttons, the bar shows it directly.

You can also sign in and out normally and use your own photos.

## Language

The demo opens in English. To use Bahasa Melayu, click MY in the green bar at the top. Click EN to go back. The switch works on every screen. In the full app the switch is at the top right of every screen, so those copies are hidden here. The guide bar, the example text and the updates change with it.

- The choice is saved in the browser. Reset demo keeps it.
- Text that a visitor typed is never translated.
- The downloaded PDF report stays in English.

## What is simulated

- Login is a public demonstration role selector, not secure authentication. Demo passwords are 123.
- AI plans and the classification result are prewritten. No live identification, web research or AI generation occurs.
- The replacement planting name is an illustrative placeholder requiring Ecology/site review, not a species recommendation.
- Submitted photos are stored in this browser's IndexedDB; reports and demo progress are stored locally. Visitors do not share reports with one another. Reset clears demo progress and sample photos.
- Sample photos demonstrate the upload flow; they are not real before/after restoration evidence.
- The removal message and visit reminders appear only inside the app. No phone notification is sent.
- The demo date can move to the follow-up, 3 days before it or 2 days after it. It does not alter your computer clock.
- Staff/account/password changes and backend backups are outside this guided demo and are disabled.
- The original interactive map uses public OpenStreetMap tiles and needs internet access. It requires no BioGuard backend. Inspection blocks organise the inspection; they are not spread predictions.
- This is a showcase, not a replacement for the working product, a security boundary or a field-management system. Do not enter private reports or personal information.

## Image and map credits

Sample Mimosa photo: CC0, iNaturalist observation https://www.inaturalist.org/observations/367696078 ; original https://inaturalist-open-data.s3.amazonaws.com/photos/671514869/medium.jpg . Attribution metadata is in samples/photo-attributions.csv. Only the Mimosa sample is included from that manifest.

Map tiles: OpenStreetMap contributors; attribution remains visible. Leaflet and existing product asset licenses remain in officer-assets/vendor.

## Maintenance

This is a frozen frontend snapshot. It does not automatically update when the main product changes. To incorporate future product UI changes, export the main app with its private-beta browser build command, refresh the corresponding compiled assets here, and recheck the demo adapters and full walkthrough. Do not replace demo-api.js, demo-bar.js, demo-guide.js or demo-language.js with production files. The guide finds buttons by their English label or its Malay translation, so check the walkthrough in both languages.
