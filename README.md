# EL_FANIYH - Landing Page for Home Maintenance Service

Arabic RTL landing page for a home maintenance company, built with Vite, vanilla JS, and GSAP.

## Project Structure

```
el-faniya-maintenance/
├── index.html           # Main HTML file
├── package.json         # npm dependencies
├── vite.config.js       # Vite configuration (auto-generated)
├── src/
│   ├── assets/
│   │   ├── css/
│   │   │   └── styles.css    # All CSS styles
│   │   └── js/
│   │       └── main.js       # All JavaScript functionality
│   └── components/          # Vue/React components (if needed)
├── public/                  # Static assets
└── node_modules/            # npm packages
```

## Features Implemented

### 1. Header
- Fixed header with logo "EL_FANIYH" (Capital letters with underscore)
- Hamburger menu for mobile
- Desktop navigation links: خدماتنا, العروض, تواصل معنا

### 2. Hero Section
- Canvas animation with GSAP ScrollTrigger
- Video frames controlled by scroll progress
- 4 service stages displayed via canvas text:
  - "الغسالة سليمة"
  - "فك الهيكل الخارجي"
  - "فصل الباب والحلة الداخلية"
  - "الموتور ولوحة التحكم والأسلاك"
- Reduced motion support (disables animation, shows fixed frame)
- Arabic gradient background (#1E3A8A to #0E3D80)

### 3. Services Section
- 5 service cards for: ثلاجات, غسالات, بوتاجازات, سخانات, ميكروويف
- Grid layout (3 columns on desktop, stacks on mobile)

### 4. Offers Section
- Two offer cards:
  - **خدمة الطوارئ**: 24-hour service, +40% surcharge
  - **الخدمة السنوية**: 12,000 جنيه/year, choose 2 devices
- Device selection chips: ثلاجة, غسالة, بوتاجاز, سخان, ميكروويف
- Arabic overlay text: "90% من الصيانة تتم في المنزل، ولو استلمنا الجهاز بنصلحه كده"

### 5. Contact Section
- Arabic styling with primary background
- Phone numbers: 01142414641 and 01001159589
- WhatsApp links: https://wa.me/201142414641 and https://wa.me/201001159589
- Working hours: 10 AM - 8 PM
- Address: شبرا الخيمة، بهتيم، بوابة 4، شارع 12 المتفرع من الشعراوي القديم
- Google Maps button

### 6. Contact Form
- **Full name** (required): Must be 3 words minimum
- **Address** (required)
- **Phone** (required): Egyptian format 01 + 9 digits
- **Second phone** (optional): Egyptian format validation
- **Complaint** (required): Textarea for device issue
- **Device type** (required): Checkboxes for ثلاجة/غسالة/بوتاجاز/ميكروويف
- **Image** (optional): File input accepting images
- **Honeypot**: Hidden field against spam
- Error messages in Arabic under each field
- Image compression to max 1280px, JPEG quality 0.8 before sending
- Netlify/Vercel function placeholder in README
- "Send on WhatsApp" fallback if submission fails
- Success message: "وصلتنا رسالتك، هنتواصل معاك في ساعات العمل من 10 ص لـ 8 م"

### 7. Floating Button
- Fixed bottom-right on mobile
- Shows "اتصل" and "واتساب" buttons
- First number: 01142414641

### 8. Performance
- Lazy-loading considerations for images
- Initial page size kept small
- CSS variables for easy theming
- Autoprefixer and PostCSS configured

## Available Scripts

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Configuration

### Changing Numbers and Text
Edit the `index.html` file to modify:
- Phone numbers in the header and contact section
- Address details
- Form field labels and placeholder text
- Offer descriptions and prices
- Button text

### Deployment
1. Run `npm run build` to create the production build in `dist/`
2. Deploy the `dist/` folder to any static hosting (Netlify, Vercel, etc.)
3. Set environment variables for the Netlify/Vercel function if using form submission

## Notes

- All text is Arabic with RTL direction
- Cairo font from Google Fonts
- CSS variables defined for easy customization
- GSAP with ScrollTrigger for hero animations
- Respects `prefers-reduced-motion` media query
- Accessibility: focus states, alt text, proper labels
- Form validation with Arabic error messages
- No React dependency - vanilla JS only