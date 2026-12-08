CREW PAYROLL - WEBSITE, DESKTOP AND MOBILE

Built with: Claude AI + Claude Code, Visual Studio Code.
Database: localStorage (on the device). Backend: none, files stay on the device.
The About tab in the app shows this and the flowchart. Full flowchart: docs/flowchart.pdf

FILES
  index.html = the whole app in one file (HTML, CSS and JavaScript together).
  src/ = the same code split into index.html, style.css and script.js for reading and editing.

BACKUP (where your files go)
  Settings > Data > Download backup saves a .json file to you. Restore loads it back.
  Use Copy backup if downloading is blocked. There is no server.

WEBSITE
  Open index.html, or upload this folder to any static host (GitHub Pages, Netlify).

DESKTOP (Windows, Mac, Linux)
  1. Install Node.js (LTS).
  2. In this folder: npm install
  3. Test: npm start
  4. Installer: npm run build:win  (or build:mac / build:linux). Output is in "dist".

MOBILE
  1. Host this folder online (step above) so it has an https link.
  2. Android: open the link in Chrome > menu > Install app.
     iPhone: open in Safari > Share > Add to Home Screen.
  3. After the first visit it works offline.

LOGIN AND SIGN UP
  Works right away: the first screen is Log in / Sign up with email and password.
  Without Supabase, accounts are saved on this device only.

OPTIONAL: ONLINE ACCOUNTS AND GOOGLE LOGIN (SUPABASE)
  The first sign-in needs internet. After that the app remembers you and works offline.
  Your payroll data stays on your device. Only the sign-in goes through Supabase.
  1. Create a free project at supabase.com.
  2. Project Settings > API: copy the Project URL and the anon public key into config.js.
  3. Authentication > Providers: turn on Google. It needs a Client ID and Secret:
     Google Cloud Console (OAuth client, Web).
     Supabase shows a callback URL: paste it into Google's authorized redirect URI field.
  4. Authentication > URL Configuration: set Site URL to your hosted link and add it to Redirect URLs.
  5. Host this folder on https (GitHub Pages or Netlify). Login does not work from a file on your computer.
  Desktop app: put your hosted link in APP_URL inside main.js. Offline, it falls back to the local copy.
