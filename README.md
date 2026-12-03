# Priscilla Egberi — Portfolio Website

> **UI update (Dec 2026):** the public site now uses the violet / gold / cream design (Outfit + Caveat fonts) with Services, About, Tools & Skills, Projects and Contact sections. Same app as before: React + Vite, Supabase admin at `/admin`, same `public/assets` images. Edit the `services`, `tech` and `softSkills` lists at the top of `src/main.jsx`; colours are at the top of `src/styles.css`.

> **Redesign (Dec 2026):** new violet/cream editorial look with scroll-reveal, animated headline, floating portrait, skills marquee, tilt cards and a progress bar. Only `src/main.jsx` and `src/styles.css` changed; the Supabase admin, data and assets are untouched. New sections: **Services I offer** and **Technologies I use** (edit the `services`, `tech` and `softSkills` lists near the top of `src/main.jsx`). Colours live at the top of `src/styles.css` (`:root`).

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

---

# Portfolio Admin Dashboard (new)

The project now includes a private admin area at **`/admin`**. It uses the existing React + Vite application and Supabase for authentication, PostgreSQL data and media storage. The public portfolio reads published projects and editable profile content from Supabase when configured; without Supabase credentials, the original sample portfolio remains visible.

## 1. Create your Supabase project

1. Create a project at [Supabase](https://supabase.com/).
2. In Project Settings → API, copy the Project URL and the publishable key (or legacy `anon` key).
3. In Supabase → SQL Editor, open `supabase/schema.sql` from this project, paste the complete contents and run it. This creates the `projects` and `portfolio_settings` tables, row-level security policies and the public `portfolio-media` storage bucket.
4. In Supabase → Authentication → Users, create your administrator user with your own email and a strong password. Keep public sign-ups disabled; create the one administrator yourself.

## 2. Configure the local project

1. Copy `.env.example` to `.env.local`.
2. Replace the example values with your Supabase Project URL and publishable/anon key.
3. Run `npm install` and `npm run dev`.
4. Visit `http://localhost:5173/admin` and sign in with the administrator credentials you created in Supabase.

The publishable/anon key is intended to be used in the browser. **Never put a Supabase service-role key in this frontend or commit `.env.local` to GitHub.** Database row-level security is what protects administrator operations.

## 3. Deploy to Vercel

Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under Vercel → Project → Settings → Environment Variables, then redeploy. The admin URL will be `https://your-domain.vercel.app/admin`.

## 4. What the dashboard currently manages

- Projects: title, category, description, project URL, technologies, cover image, image/video media, featured state, and published/draft state.
- Profile: name, hero greeting/headline/introduction, availability label, contact email, social URLs, portrait, and the three reasons section.
- Overview: project, published and draft counts.

Only published projects are shown on the public portfolio. Drafts remain available in the admin dashboard. Existing starter project cards remain as a fallback until the Supabase connection is configured.

## Notes

- Media uploads are limited by the configured 50 MB storage bucket limit and accepted MIME types in `supabase/schema.sql`.
- This first implementation uses a single administrator account. The account is created in Supabase, not through a public registration form.
- After running the SQL and adding environment variables, test login, upload, publish and public display before treating the dashboard as production-ready.
