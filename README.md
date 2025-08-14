# Portfolio Website - TailwindCSS

A modern, responsive portfolio website built with HTML, TailwindCSS, and JavaScript. This project showcases a professional portfolio with dark/light theme toggle, smooth animations, and a clean design.

## 🚀 Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Dark/Light Theme**: Toggle between dark and light themes with persistent storage
- **Smooth Animations**: CSS animations and transitions for enhanced user experience
- **Interactive Navigation**: Smooth scrolling navigation with active state indicators
- **Portfolio Showcase**: Filterable project gallery with categories (All, UX/UI, Branding, Apps)
- **Services Section**: Highlighted services with hover effects
- **Skills & Experience**: Professional experience and education timeline
- **Blog Section**: Featured blog posts with hover animations
- **Contact Form**: Interactive contact form with modern styling
- **Social Media Integration**: Social media links with hover effects

## 🛠️ Technologies Used

- **HTML5**: Semantic markup structure
- **TailwindCSS 3.4.3**: Utility-first CSS framework
- **JavaScript (ES6+)**: Interactive functionality and DOM manipulation
- **Font Awesome**: Icon library for social media and UI icons
- **Remix Icons**: Additional icon set for theme toggle and navigation
- **Google Fonts**: Poppins and Londrina Outline fonts

## 📁 Project Structure

```
tailwindcss-portfolio/
├── css/
│   └── main.css              # Compiled TailwindCSS styles
├── images/                   # Project images and assets
│   ├── blog-1.jpg
│   ├── blog-2.jpg
│   ├── blog-3.jpg
│   ├── favicon.png
│   ├── logo.png
│   ├── logo_white.png
│   ├── person.jpg
│   ├── project-1.jpg
│   ├── project-2.jpg
│   ├── project-3.jpg
│   ├── project-4.jpg
│   ├── project-5.jpg
│   └── [other SVG icons]
├── index.html               # Main HTML file
├── input.css               # TailwindCSS input file with custom styles
├── main.js                 # JavaScript functionality
├── package.json            # Project dependencies and scripts
├── tailwind.config.js      # TailwindCSS configuration
└── README.md              # Project documentation
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/AnasRaxa/TailwindCss-Portfolio-website
   cd TailwindCss-Portfolio-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build the CSS**
   ```bash
   npm run build
   ```

4. **Start development server (optional)**
   ```bash
   npm run watch
   ```

5. **Open in browser**
   - Open `index.html` in your web browser
   - Or use a local server like Live Server (VS Code extension)

## 📖 Usage

### Development
- Use `npm run watch` to automatically rebuild CSS on changes
- Edit `input.css` for custom styles
- Modify `tailwind.config.js` for theme customization

### Customization
- **Colors**: Update color values in `tailwind.config.js`
- **Content**: Modify `index.html` to update portfolio content
- **Styling**: Add custom styles in `input.css`
- **Functionality**: Edit `main.js` for JavaScript features

### Building for Production
```bash
npm run build
```

## 🎨 Key Features Explained

### Theme Toggle
- Persistent dark/light theme using localStorage
- Smooth transitions between themes
- Automatic theme detection on page load

### Responsive Navigation
- Mobile hamburger menu
- Desktop horizontal navigation
- Active state indicators
- Smooth scrolling to sections

### Portfolio Filtering
- Interactive tab system
- Filter projects by category
- Smooth animations and transitions
- Hover effects on project cards

### Custom Styling
- Custom color palette defined in Tailwind config
- Custom animations and keyframes
- Responsive typography
- Modern gradient effects

## 🎯 Sections

1. **Hero Section**: Introduction with call-to-action buttons
2. **Services**: Four main service offerings
3. **Recent Works**: Filterable portfolio gallery
4. **Resume**: Experience and education timeline
5. **Skills**: Technical skills showcase
6. **Blog**: Featured blog posts
7. **Contact**: Contact form and information

## 🔧 Customization

### Adding New Projects
1. Add project images to `images/` folder
2. Add project HTML in the portfolio section
3. Assign appropriate CSS classes for filtering

### Modifying Colors
Edit the `colors` object in `tailwind.config.js`:
```javascript
colors: {
  primaryColor: "hsl(209, 87%, 21%)",
  primaryColorLight: "hsl(209, 74%, 45%)",
  // ... other colors
}
```

### Adding New Sections
1. Add HTML structure in `index.html`
2. Add corresponding styles in `input.css`
3. Update navigation if needed

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 👤 Author

Portfolio website template built with TailwindCSS.

---
