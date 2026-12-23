# OMATSOLA_EYITEMI

# Omatsola Eyitemi - Portfolio Website

A modern, professional portfolio website built with Next.js, TypeScript, Shadcn UI, and Tailwind CSS.

##  Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Shadcn UI** - Beautiful, accessible components
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library

##  Features

-  Responsive design for all devices
-  Smooth scrolling navigation
-  Modern, professional UI
-  CV download functionality
-  Image gallery for projects and achievements
-  Sections: Home, About, Experience, Projects, Education, Achievement, Contact, Stats

##  Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the portfolio directory:
```bash
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

##  Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Main page
│   └── globals.css      # Global styles
├── components/
│   ├── navbar.tsx       # Navigation component
│   ├── sections/        # Section components
│   │   ├── hero.tsx
│   │   ├── about.tsx
│   │   ├── experience.tsx
│   │   ├── projects.tsx
│   │   ├── education.tsx
│   │   ├── achievement.tsx
│   │   ├── contact.tsx
│   │   └── stats.tsx
│   └── ui/              # Shadcn UI components
├── public/              # Static assets (images)
└── lib/                 # Utility functions
```

## Customization

### Adding Content

1. **Experience**: Edit `components/sections/experience.tsx`
2. **Education**: Edit `components/sections/education.tsx`
3. **Contact**: Edit `components/sections/contact.tsx`
4. **Stats**: Edit `components/sections/stats.tsx`
5. **About**: Edit `components/sections/about.tsx`

### CV Download Link

The navigation bar and hero download the same PDF. To publish an updated CV, replace `public/Omatsola-Eyitemi-CV.pdf` and redeploy. If the filename changes, update `cvPath` in `lib/site.ts`.

### Images

- Profile picture: `public/images/profile/TEMI-PICTURE.jpg` (square)
- Social preview: `public/images/profile/omatsola-eyitemi-preview.jpg` (1200 × 630)
- Browser and Apple icons: `app/favicon.ico`, `app/icon.png` and `app/apple-icon.png`
- Project and achievement images: `public/images/projects/` and `public/images/achievements/`

## Contact Form Setup

The contact form uses Resend to send emails. To enable it:

1. Sign up for a free account at [Resend](https://resend.com)
2. Get your API key from the dashboard
3. Create a `.env.local` file in the root directory:
   ```
   RESEND_API_KEY=re_your_api_key_here
   ```
4. For production (Vercel), add the `RESEND_API_KEY` environment variable in your Vercel project settings
5. Set `RESEND_FROM_EMAIL` to an address on your verified Resend domain, such as `Portfolio Contact <contact@yourdomain.com>`.

**Note:** Without the API key, the contact endpoint returns HTTP 503. The form tells visitors their message was not sent, keeps their text, and offers a direct email link. A success response is returned only after the email provider accepts the request. Verify delivery to the recipient inbox after configuring production email.

### Website Domain

The shared URL in `lib/site.ts` defaults to the live site, `https://omatsola-eyitemi.vercel.app`. Metadata, the sitemap, and robots.txt all use this setting.

To use a custom domain, connect it in Vercel and verify that it works, then set `NEXT_PUBLIC_SITE_URL` to its full HTTPS URL and redeploy. Otherwise, leave this variable unset to use the default.

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Add the `RESEND_API_KEY` environment variable in Vercel project settings
4. Vercel will automatically detect Next.js and deploy

### Build for Production

```bash
npm run build
npm start
```

## License

Copyright remains with Omatsola Eyitemi. Free noncommercial use is permitted under [LICENSE](LICENSE); commercial use requires a separate written agreement and an agreed fee.

## Author

**Omatsola Eyitemi**
- Media & Communications Specialist
- Broadcast Production
- Social Media Strategist
- Content Development & Audience Engagement

## Commercial permission

Original material in this repository is available under the [Noncommercial Use and Commercial Permission License](LICENSE). **Noncommercial use is free. Commercial use requires prior written permission and a separate written agreement specifying the scope and agreed fee.** Contact [omatsolaeyitemi315@gmail.com](mailto:omatsolaeyitemi315@gmail.com) with the repository name and intended use.

Portfolio review and recruitment evaluation are permitted without a fee. Third-party components retain their own licenses. Permissions already granted for earlier versions remain valid; the new terms do not revoke those grants. These are custom source-available terms, not an OSI-approved open-source license.
