# Modern Interactive Portfolio

A professional, modern, and fully responsive portfolio website template built with vanilla HTML, CSS, and JavaScript. No dependencies, no build process—just drop it in and start using.

## ✨ Features

- **Dark/Light Mode Toggle** – Persisted theme preference using localStorage
- **Responsive Sticky Navbar** – Hamburger menu for mobile devices
- **Smooth Scroll Animations** – Reveal effects and fade-in animations on scroll
- **Animated Skill Bars** – Progress bars animate on view with smooth transitions
- **Interactive Project Cards** – Modal popup with project details and images
- **Contact Form** – Full validation with real-time error messages
- **Social Links** – Interactive footer with social media icons
- **Modern Design** – Clean, professional color scheme with smooth gradients
- **Accessibility** – WCAG compliant with proper ARIA labels and semantic HTML
- **Mobile-First** – Fully responsive on all device sizes (320px to 2560px)
- **Fast & Lightweight** – No external dependencies, pure vanilla code

## 🚀 Quick Start

### Option 1: Direct Open
```bash
# Simply open in your browser
open index.html
```

### Option 2: Local Server (Recommended)

Using Python 3:
```bash
python3 -m http.server 8000
# Open http://localhost:8000
```

Using Node.js (http-server):
```bash
npm install -g http-server
http-server
# Open http://localhost:8080
```

Using PHP:
```bash
php -S localhost:8000
# Open http://localhost:8000
```

## 📝 Customization

### Basic Info
Edit these in `index.html`:
- Replace "Nama Anda" with your name (appears in multiple places)
- Update "your.email@example.com" with your actual email
- Update "+62 812 345 6789" with your phone number
- Replace LinkedIn, GitHub, and Twitter URLs with your profiles

### Colors & Theme
Modify CSS variables in `css/styles.css` (`:root` section):
```css
:root {
  --accent: #6ee7b7;        /* Primary accent color */
  --accent-alt: #2ad6ff;    /* Secondary accent color */
  --bg: #0f1724;            /* Background color */
  --text: #e6eef8;          /* Text color */
  /* ... and more */
}
```

### Adding Projects
To add more projects, duplicate a `.project-card` in the Projects section:
```html
<article class="project-card">
  <img class="project-thumb" src="your-image.jpg" alt="Project name">
  <div class="project-body">
    <h3>Project Name</h3>
    <p>Project description...</p>
    <div class="project-tags">
      <span class="tag">Technology</span>
    </div>
    <div class="project-actions">
      <button class="btn btn-small view-project" 
        data-title="Project Name"
        data-desc="Detailed project description..."
        data-img="path/to/image.jpg">View Project</button>
    </div>
  </div>
</article>
```

### Skills Section
Edit skill items in the Skills section. Update `data-value` attribute for progress bar percentage:
```html
<div class="progress" data-value="92" aria-label="Skill name proficiency 92%">
  <span class="progress-bar"></span>
</div>
```

## 📂 Project Structure

```
bagas/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styling (dark/light modes, responsive)
├── js/
│   └── script.js       # All interactivity (theme, form, modal, etc)
└── README.md           # This file
```

## 🎯 Features Details

### Dark/Light Mode
- Automatically detects system preference on first visit
- User selection saved to localStorage
- Smooth transition between themes

### Responsive Design
- **Desktop** (880px+): Full navbar, multi-column grids
- **Tablet** (521-879px): Hamburger menu, adjusted spacing
- **Mobile** (<520px): Single column layout, optimized touch targets

### Form Validation
Client-side validation for:
- Name (2+ characters)
- Email (valid format)
- Subject (3+ characters)
- Message (10+ characters)
- Real-time error messages below each field

### Accessibility
- Semantic HTML5 structure
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Color contrast compliance
- Reduced motion support

## 🔗 External Links

The portfolio uses:
- **Google Fonts** – Inter typeface (preconnected for speed)
- **No JavaScript libraries** – Pure vanilla JS
- **No CSS frameworks** – Custom CSS only

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🛠️ Customization Tips

### Change Font
Replace the Google Fonts import in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YOUR_FONT&display=swap" rel="stylesheet">
```

### Add More Sections
Copy the structure of existing sections and add new IDs to the navbar.

### Connect Contact Form
In `js/script.js`, replace the form submission section with your backend endpoint:
```javascript
// Replace with your API
const response = await fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(Object.fromEntries(formData))
});
```

### Add Analytics
Add a Google Analytics or similar tracking code in the `<head>` section of `index.html`.

## 📄 License

This template is free to use for personal and commercial projects.

## 🤝 Contributing

Feel free to fork and customize for your needs!

---

**Built with ❤️ using vanilla HTML, CSS, and JavaScript**

