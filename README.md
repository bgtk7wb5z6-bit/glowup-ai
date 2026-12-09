# GLOWUP AI browser app (installable PWA)

## Run locally
Open this folder in a code editor and serve it from a local web server (service workers require localhost or HTTPS). You can use `python -m http.server 8000` then open `http://localhost:8000`.

## Publish free
1. Create a GitHub account and a new public repository.
2. Upload the contents of this folder to the repository root.
3. In repository Settings → Pages, choose deploy from branch, select `main` and `/root`.
4. Wait for the Pages URL. GitHub Pages supports HTTPS, which is needed for installation/offline caching.
5. Open the published URL in Safari on iPhone → Share → Add to Home Screen. On newer iOS versions, select the option to open as a web app if shown.

Alternatively, deploy the folder to Netlify or Vercel. Their free plans and limits can change.

## Notes
This is a progressive web app (PWA), not a native App Store binary. It can be installed to the iPhone Home Screen from Safari and caches its core screens for offline use after first load. It does not provide AI face scanning, accounts, cloud sync or remote AI. Checklist and preferences are saved in browser local storage on that device.
