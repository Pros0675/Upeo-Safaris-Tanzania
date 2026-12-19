# Upeo Safaris Tanzania (v3, Firebase)

Files (all in one folder, easy to upload from a phone):

- `index.html`  page markup
- `style.css`   all styles
- `site.js`     menu, slider, translations, forms
- `cloud.js`    Firebase connection (Authentication + Firestore)
- `app.js`      admin panel (safaris, camps, regions, videos, hero, reviews, all texts, business settings, quote requests)
- `firestore.rules`  security rules to paste in Firebase console
- `*.webp`      default photos

Admin: open `your-site/#admin` or tap the user icon. Only upeosafaris@gmail.com can sign in.
Images and videos are added by pasting links (Cloudinary, Dropbox, YouTube). Phone uploads are disabled in cloud mode.

Firebase setup checklist:
1. Authentication > Sign-in method: Email/Password ON (Email link OFF).
2. Authentication > Users > Add user: upeosafaris@gmail.com + strong password.
3. Authentication > Settings > User actions: turn OFF "Enable create (sign-up)".
4. Authentication > Settings > Authorized domains: add your GitHub Pages domain.
5. Firestore Database > Create database (production mode), then Rules tab: paste `firestore.rules`, Publish.
