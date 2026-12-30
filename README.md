# Bloom Budget Planner

Both editions run locally without accounts or a remote database. The host serves the app files. Planner entries and preferences live in browser localStorage and media lives in IndexedDB. Keep the same domain for each edition. Each browser profile and origin has its own data. Clearing site data can remove everything. The screen lock is a privacy feature and does not encrypt data.

## Build and check

Use Node 22 or newer with npm. Run from the project root.

    npm ci
    npm run build:demo
    npm run build:buyer
    npm test

The tests rebuild both editions and run Chrome on temporary loopback HTTP ports. Set CHROME_PATH to the browser executable if it is outside the default Chrome path on Windows or Linux. On macOS set it to /Applications/Google Chrome.app/Contents/MacOS/Google Chrome.

- dist/demo includes sample entries and permits five personal entries. Gallery uploads and backup tools are disabled. Editing a sample turns it into a personal entry. Demo checks run in the browser and do not enforce a paid license.
- dist/buyer enables the complete planner, gallery, backup and restore, without a login. Anyone who can access the deployment can use it. Control distribution separately if needed.

Edit index.html for the shared planner, boot.js for edition behavior and installation, sw.js for offline caching and build.mjs for packaging. Do not edit generated files. To transfer an existing local planner to Buyer, export its JSON backup and use Settings → Restore all data on the new site. The screen lock must be configured separately.

## Deploy two independent Vercel projects

Use two separate projects and domains. Each generated folder contains its own static vercel.json. From the project root with the Vercel CLI installed and authenticated, run these commands one at a time. For each first deployment choose a new project, for example bloom-demo and bloom-buyer. Use the current folder as the project root.

    cd dist/demo
    vercel --prod
    cd ../buyer
    vercel --prod
    cd ../..

For source deployments from separate checkouts, copy the matching vercel.demo.json or vercel.buyer.json to vercel.json at the source root of that checkout before importing. Each configuration installs via npm ci and publishes only its matching output folder. No environment variables are required. Keep the source repository private if distributing Buyer separately.

## Installation and release checks

Serve each edition at its own HTTPS site root. Opening a downloaded index.html directly does not install a PWA. Visit once with a connection and allow the service worker to finish caching. Open Settings → Install app. On Android use Chrome, on Windows use Edge or Chrome, on iOS use Safari → Share → Add to Home Screen, and on supported macOS versions use Safari → File → Add to Dock or Chrome's install action. Browser support and prompts vary.

On each target device check launch, save a test entry, disable the network, reopen the app, and verify the entry. Check a backup and restore in Buyer with a test profile. Close all open instances and reopen after a deployment to activate the new cache. Export backups regularly, especially before switching browsers, devices or domains.
