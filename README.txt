GOLF ASSIST - phone app (installable web app)

The camera only works when the app is served from a secure https address,
so it has to be hosted once. Both options below are free.

OPTION A - Netlify Drop (about 2 minutes, easiest)
 1. On a computer, unzip this folder.
 2. Go to https://app.netlify.com/drop and sign up (free, can use Google).
 3. Drag the unzipped "golf-assist" folder onto the page.
 4. You get an address like https://something.netlify.app - open it on your phone.

OPTION B - GitHub Pages
 1. Create a free GitHub account and a new public repository.
 2. Upload all files in this folder (Add file > Upload files).
 3. Settings > Pages > Deploy from branch > main / root > Save.
 4. Your address is https://<username>.github.io/<repo>/

INSTALL ON YOUR PHONE
 - iPhone: open the address in Safari > Share > Add to Home Screen.
 - Android: open it in Chrome > menu > Install app.
 Allow camera access when asked. After the first load it also works offline.

USING IT
 - Phone on a tripod, 3-4 m away, whole body and club in frame.
 - Face-on (chest height, opposite belt buckle) or down-the-line (hand height, on toe line).
 - Pick the club and camera angle in Settings or use the club dropdown on the live screen.
 - Press Start, set up over the ball and hold still until the head box appears and you hear a beep,
   then swing. Each swing is analysed automatically and read out.
 - Enter your real club speed once (from a range launch monitor) to calibrate the speed estimates.

VERSION
 - The version is on the start screen and in Settings > App version, which also has "Check for updates".
 - For each release, change the number in three places: APP_VERSION in index.html, VERSION in sw.js, and version.json.

NEW IN 3.0.0
 - Focus on one check, set-up check before you swing, five new body checks, ball-only recording,
   raise a hand to hear feedback again, trends, pro comparison, and the last 30 replays saved on the phone.
