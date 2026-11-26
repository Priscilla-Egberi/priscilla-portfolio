# Priscilla Egberi — Portfolio Website

A responsive React + Vite portfolio. This README explains where to put your own images, contact details and links.

## 1. Run the website

1. Extract the ZIP file.
2. Open the `priscilla-portfolio` folder in VS Code.
3. Open Terminal **inside this folder** and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local address Vite prints (usually `http://localhost:5173`).

To create a production build, run `npm run build`. The output will be in the `dist` folder.

## 2. Add your portrait

1. Choose a clear, good-quality portrait photo.
2. Rename the file exactly to **`portrait.jpg`**.
3. Copy it into **`public/assets/`**.

The final path must be:

```text
priscilla-portfolio/
└── public/
    └── assets/
        └── portrait.jpg   <-- put your portrait here
```

The hero section automatically loads `/assets/portrait.jpg`. If the file is not there yet, the initials placeholder remains visible. For best results, use a vertical portrait with your face clearly visible and enough space around your head.

If your photo is PNG instead, either convert it to JPG and keep the filename `portrait.jpg`, or change `/assets/portrait.jpg` in `src/main.jsx` to `/assets/portrait.png`.

## 3. Replace the graphics design samples

The five temporary graphics samples are stored in `public/assets/`:

- `graphic-01.jpg`
- `graphic-02.jpg`
- `graphic-03.jpg`
- `graphic-04.jpg`
- `graphic-05.jpg`

To replace one, keep the same filename and overwrite the old image. This means you do not need to edit the code. Keep the images in JPG format, or update the matching paths in `src/main.jsx` if you use other filenames or formats.

## 4. Replace the AI video

The sample video is:

```text
public/assets/ai-video.mp4
```

Replace it with your own MP4 video, keeping the exact filename `ai-video.mp4`. The poster/thumbnail is `public/assets/ai-video-poster.jpg`; replace that too if you want a different preview image.

## 5. Update your email address

Open **`src/main.jsx`** and search for:

```text
YOUR_EMAIL@example.com
```

Replace both occurrences with your real email address. They are used by the footer's “Say hello” button and email social icon.

## 6. Add your social profile links

In `src/main.jsx`, go to the footer and find the links with `aria-label="LinkedIn"`, `aria-label="GitHub"` and `aria-label="Instagram"`.

Replace their current `href="#contact"` values with your actual profile URLs, for example:

```jsx
<a href="https://www.linkedin.com/in/your-profile" ...>
```

Keep the existing icon components in place.

## 7. Update project links and descriptions

Near the top of `src/main.jsx`, find the `projects` array.

- CV Studio and Lovebeats already have their live website URLs.
- Add a `link` and `linkLabel` to any project that should open an external website or YouTube video.
- Update each project's `title`, `category` and `description` as your portfolio content changes.

For a YouTube project, use the full video URL as its `link`, for example `https://www.youtube.com/watch?v=VIDEO_ID`. The current project card link is designed for external project pages; the included AI video itself plays directly in the portfolio.

## 8. Edit the “three reasons to hire me” and introduction

Open `src/main.jsx`:

- The hero introduction is in the `hero-copy` section inside the `App` component.
- The three reasons are the three `reason-card` blocks inside the section with `id="reasons"`.
- The project names, descriptions and categories are in the `projects` array.

You can edit the text directly. Save the file; Vite refreshes the browser automatically.

## Main folder guide

```text
priscilla-portfolio/
├── public/
│   └── assets/          # Portrait, graphics samples and video go here
├── src/
│   ├── main.jsx         # Website content, project links and contact details
│   └── styles.css       # Colours, layout, fonts and responsive styling
├── index.html
├── package.json
└── README.md            # This guide
```

## Important placeholders to replace before publishing

- [ ] Add `public/assets/portrait.jpg`.
- [ ] Replace `YOUR_EMAIL@example.com` in `src/main.jsx`.
- [ ] Add your real LinkedIn, GitHub and Instagram URLs.
- [ ] Replace the temporary graphics images when your final designs are ready.
- [ ] Replace the AI video and poster if you want to feature a different video.
- [ ] Review all project titles and descriptions for accuracy.
