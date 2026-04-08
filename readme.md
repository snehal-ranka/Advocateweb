# Advocate Rajesh Kumar - Premium Legal Services Website

A modern, fully responsive website for a legal advocate in Nagpur, India. Built with React, TypeScript, and Tailwind CSS for a premium, professional user experience.

## ✨ Features

### Design & UI/UX
- **Premium Design**: Dark/Gold and Navy/White theme with sophisticated styling
- **Fully Responsive**: Mobile-first design that works perfectly on all devices
- **Smooth Animations**: Framer Motion animations for enhanced interactivity
- **Dark Mode**: Built-in dark mode toggle for user preference
- **High-Quality Typography**: Professional serif and sans-serif font pairing
- **Accessibility**: WCAG compliant with proper semantic HTML

### Functionality
- **Sticky Navigation**: Easy navigation with mobile menu support
- **Contact Form**: Fully validated contact form with error handling
- **Appointment Booking**: Schedule consultations with date/time selection
- **Blog Section**: Case studies and legal insights
- **Testimonials**: Client feedback carousel
- **Google Maps Integration**: Office location map
- **Smooth Scrolling**: Enhanced page navigation

### Performance
- **Fast Loading**: Optimized with Vite bundler
- **SEO Friendly**: Proper meta tags and semantic structure
- **Code Splitting**: Lazy loading of routes
- **Best Practices**: Clean, reusable component architecture

## 📋 Pages Included

1. **Home** - Hero section, practice areas, testimonials, CTA
2. **About** - Advocate profile, mission/vision, achievements
3. **Practice Areas** - Detailed legal services (5 categories)
4. **Services** - Complete service offerings with pricing
5. **Blog** - Legal articles and case insights
6. **Contact** - Contact form with map integration
7. **Appointments** - Consultation booking system
8. **404 Page** - Professional error page

## 🛠️ Tech Stack

- **Frontend**: React 18.2.0
- **Language**: TypeScript 5.2.2
- **Styling**: Tailwind CSS 3.3.6
- **Routing**: React Router DOM 6.20.0
- **Animations**: Framer Motion 10.16.16
- **Form Handling**: React Hook Form 7.48.0
- **Validation**: Zod 3.22.4
- **Icons**: Lucide React 0.294.0
- **Bundler**: Vite 5.0.8
- **Build Tool**: TypeScript

## 📁 Project Structure

```
advocate-website/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── Container.tsx
│   │       └── SectionHeader.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── PracticeAreas.tsx
│   │   ├── Services.tsx
│   │   ├── Blog.tsx
│   │   ├── Contact.tsx
│   │   ├── Appointments.tsx
│   │   └── NotFound.tsx
│   ├── utils/
│   │   ├── constants.ts
│   │   └── validation.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16.0 or higher
- npm or yarn package manager

### Installation

1. **Navigate to project directory**
   ```bash
   cd "d:\Nivesh\Advocate Website"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The website will open at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Customization

### Update Advocate Information
Edit `src/utils/constants.ts`:
```typescript
export const ADVOCATE_INFO = {
  name: 'Your Name',
  phone: '+91 XXXXX XXXXX',
  email: 'your@email.com',
  // ... other details
}
```

### Modify Color Scheme
Update `tailwind.config.js`:
```javascript
colors: {
  primary: { /* Gold theme */ },
  navy: { /* Navy theme */ }
}
```

### Change Content
- **Blog Posts**: Update `BLOG_POSTS` in `src/utils/constants.ts`
- **Testimonials**: Modify `TESTIMONIALS` array
- **Practice Areas**: Edit `PRACTICE_AREAS` data
- **Services**: Update `SERVICES` array

### Add Your Images
Replace placeholder images in components:
```typescript
<img src="your-image-path.jpg" alt="description" />
```

## 📝 Form Validation

All forms include built-in validation:
- **Contact Form**: Name, Email, Phone, Message validation
- **Appointment Form**: All fields required with date/time validation
- **Custom Rules**: Add more in `src/utils/validation.ts`

## 🔗 Integration Points

### Email Setup
Configure email service for form submissions (currently uses console logging):
1. Update form handlers in Contact and Appointments pages
2. Integrate with EmailJS, SendGrid, or your preferred service

### Google Maps
Update the iframe in Contact page:
```html
<iframe src="your-google-maps-embed"></iframe>
```

### Social Media Links
Update in Footer component with your social profiles

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px
- **Large Desktop**: > 1280px

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Color contrast compliance
- Screen reader friendly

## 🌙 Dark Mode

Dark mode is automatically available via the theme toggle in the navbar. Persistence can be added using localStorage.

## 📊 SEO

The website includes:
- Meta tags for social sharing
- Open Graph tags
- Proper heading hierarchy
- Semantic HTML
- Mobile-friendly viewport

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Use a different port
npm run dev -- --port 3000
```

### Build Errors
```bash
# Clear node modules and reinstall
rm -r node_modules
npm install
npm run build
```

### TypeScript Errors
```bash
# Check for type issues
npx tsc --noEmit
```

## 📄 License

This project is created for professional use. Customize and deploy as needed.

## 🤝 Support

For questions or customizations, refer to:
- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Vite Documentation](https://vitejs.dev)
- [Framer Motion Docs](https://www.framer.com/motion)

## ✅ Deployment Ready

The website is ready to deploy on:
- **Vercel** - `vercel deploy`
- **Netlify** - Connect GitHub repo
- **GitHub Pages** - `npm run build && npm run preview`
- **AWS S3 + CloudFront**
- **Firebase Hosting**
- **Traditional Hosting** - Upload `dist` folder

---

**Created**: 2024  
**Last Updated**: April 8, 2024  
**Version**: 1.0.0

Made with ❤️ for legal professionals
