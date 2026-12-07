# Edit.Aura portfolio website

This is a responsive, static portfolio website. It is designed to be hosted free on GitHub Pages.

## Files
- `index.html` — page structure
- `style.css` — black + blush pink design
- `projects.js` — your editable projects and contact details
- `script.js` — category filters and video player

## Before publishing
Open `projects.js` in a text editor and replace:
- `YOUR_EMAIL@example.com`
- `YOUR_INSTAGRAM_HANDLE`
- `YOUR_INSTAGRAM_URL` is currently a generic Instagram link; replace `instagramUrl` with your exact profile URL.
- `YOUR_WHATSAPP_NUMBER_WITH_COUNTRY_CODE` (digits only, include country code e.g. 91...)

The sample videos are demo links. Replace them with your own work before sharing the website with clients.

## Add a video
In `projects.js`, add another object inside the `PROJECTS` array:

{
  title: "Haldi Highlight",
  category: "Wedding",
  description: "A bright and joyful haldi film.",
  thumbnail: "https://YOUR-PUBLIC-THUMBNAIL-IMAGE-URL",
  video: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID"
},

Supported video sources:
- Public YouTube links (regular videos, Shorts and youtu.be links)
- Google Drive share links (set access to "Anyone with the link — Viewer")
- Direct MP4 video URL

Categories can be any labels you want, for example: Wedding, Reels, Cinematic, YouTube, Other. The filter buttons are generated automatically from your project categories.

## Publish free with GitHub Pages
1. Create/sign in to a GitHub account at https://github.com/
2. Create a new public repository named `editaura-portfolio`.
3. Upload the four website files (`index.html`, `style.css`, `projects.js`, `script.js`) to the repository root.
4. Open repository Settings → Pages.
5. Under Build and deployment, choose "Deploy from a branch".
6. Select branch `main` and folder `/ (root)`, then Save.
7. Wait for GitHub Pages to publish. The site URL will look like:
   `https://YOUR-GITHUB-USERNAME.github.io/editaura-portfolio/`

## Important
- Hosting is free on GitHub Pages for a public repository.
- This is a static website, not a private admin dashboard. To add or change projects, edit `projects.js` and upload the updated file to the repository.
- Videos are embedded from YouTube/Drive or streamed from a direct MP4 link; the site does not store large video files itself.
- Do not upload client footage unless you have the client's permission.
