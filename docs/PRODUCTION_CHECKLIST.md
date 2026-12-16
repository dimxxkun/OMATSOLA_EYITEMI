# Production Readiness Checklist

## ✅ Completed

- [x] **Security**
  - [x] XSS sanitization in contact form
  - [x] Environment variables properly configured (.env.local in .gitignore)
  - [x] No hardcoded API keys or sensitive data
  - [x] Input validation on contact form
  - [x] Error handling with proper HTTP status codes

- [x] **SEO**
  - [x] Metadata configured (title, description, keywords)
  - [x] Open Graph tags
  - [x] Twitter Card tags
  - [x] Sitemap.xml configured
  - [x] Robots.txt configured
  - [x] Semantic HTML structure

- [x] **Performance**
  - [x] Image optimization (Next.js Image component)
  - [x] Lazy loading for images
  - [x] Image formats (AVIF, WebP)
  - [x] Compression enabled
  - [x] Font optimization (Next.js font optimization)

- [x] **Accessibility**
  - [x] ARIA labels on interactive elements
  - [x] Keyboard navigation support
  - [x] Focus visible indicators
  - [x] Skip to main content link
  - [x] Semantic HTML
  - [x] Alt text for images

- [x] **Responsive Design**
  - [x] Mobile-first approach
  - [x] Responsive breakpoints
  - [x] Mobile menu with hamburger toggle
  - [x] Touch-friendly interactive elements

- [x] **User Experience**
  - [x] Smooth scrolling
  - [x] Loading states
  - [x] Error handling with user feedback
  - [x] Success/error messages
  - [x] Animations and transitions
  - [x] Dark/light mode toggle

## ⚠️ Before Deploying to Production

### 1. Confirm the Website Domain
`lib/site.ts` provides one URL for metadata, sitemap.xml and robots.txt. It defaults to the working production address, `https://omatsola-eyitemi.vercel.app`.

- Leave `NEXT_PUBLIC_SITE_URL` unset to use the default.
- For a custom domain, connect and verify the domain first, then set `NEXT_PUBLIC_SITE_URL` to its full HTTPS URL and redeploy.
- Check that sitemap.xml and robots.txt reference the working production domain.

### 2. Configure Resend Email
- Verify the sender domain in the Resend dashboard.
- Set `RESEND_FROM_EMAIL` in Vercel to the verified sender (e.g., `"Portfolio Contact <contact@yourdomain.com>"`). No code edit is required.

### 3. Environment Variables (Vercel)
Add the following environment variables in Vercel project settings:
- `RESEND_API_KEY` - Your Resend API key
- `RESEND_FROM_EMAIL` - Your verified sender address
- `NEXT_PUBLIC_SITE_URL` - Optional custom domain override

### 4. Test Build
Run the following commands to ensure the build succeeds:
```bash
npm run build
npm start
```

### 5. Verify Contact Form
- Test the contact form after deployment
- Ensure emails are being sent successfully
- Check spam folder if emails aren't received
- With `RESEND_API_KEY` unset in a local test, confirm HTTP 503 and an error message, with the visitor's form text retained. No email is sent in this case.

### 6. Performance Testing
- Run Lighthouse audit
- Check Core Web Vitals
- Test on multiple devices and browsers

### 7. SEO Verification
- Submit sitemap to Google Search Console
- Verify robots.txt is accessible
- Test Open Graph tags with Facebook Debugger
- Test Twitter Cards with Twitter Card Validator

## 📝 Post-Deployment

1. **Monitor**
   - Set up error tracking (optional: Sentry, LogRocket)
   - Monitor contact form submissions
   - Check Vercel analytics

2. **Analytics** (Optional)
   - Add Google Analytics
   - Add Vercel Analytics

3. **Domain Setup**
   - Configure custom domain in Vercel
   - Set up SSL certificate (automatic with Vercel)
   - Update DNS records

4. **Backup**
   - Ensure code is pushed to GitHub
   - Document any custom configurations

## 🚀 Deployment Steps

1. Push code to GitHub
2. Import repository in Vercel
3. Add `RESEND_API_KEY` and `RESEND_FROM_EMAIL` environment variables
4. Use the default production URL or configure `NEXT_PUBLIC_SITE_URL`
5. Deploy
6. Test all functionality
7. Update `NEXT_PUBLIC_SITE_URL` and redeploy if switching to a working custom domain
8. Submit sitemap to search engines

