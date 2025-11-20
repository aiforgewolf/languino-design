# Languino - Modern Reading Book Website Design

A beautiful, modern, and feature-rich design for a reading book website. This design focuses on providing an exceptional reading experience with extensive customization options and a clean, distraction-free interface.

## Features

### Library Page (`index.html`)

- **Modern Book Shelf**: Grid-based layout displaying your book collection
- **Continue Reading**: Quick access to your current book with progress tracking
- **Book Cards**: Interactive cards with hover effects and quick actions
- **View Options**: Switch between grid and list views
- **Progress Indicators**: Visual progress bars for each book
- **Responsive Design**: Adapts beautifully to all screen sizes
- **Dark Mode**: Toggle between light and dark themes

### Reader Interface (`reader.html`)

A fully-featured reading interface designed for comfort and customization:

#### Customization Options

1. **Font Family**
   - Serif (Literata/Merriweather)
   - Sans-serif (Inter)
   - Monospace (Courier New)

2. **Font Size**
   - Adjustable from 14px to 24px
   - Quick buttons for increment/decrement
   - Slider for precise control

3. **Line Height**
   - Adjustable from 1.4 to 2.2
   - Smooth slider control

4. **Content Width**
   - Narrow (600px)
   - Medium (750px)
   - Wide (900px)

5. **Theme Options**
   - Light: Clean white background
   - Sepia: Easy on the eyes with warm tones
   - Dark: Perfect for night reading

6. **Auto-scroll**
   - 6 speed levels (Off to Speed 5)
   - Smooth automatic scrolling

#### Reading Features

- **Table of Contents**: Quick chapter navigation
- **Bookmarks**: Save your favorite passages
- **Progress Tracking**: Visual progress bar at the top
- **Page Navigation**: Previous/Next buttons with keyboard support
- **Reading Statistics**: Tracks reading time and progress
- **Touch Gestures**: Swipe left/right for page navigation on mobile

#### Keyboard Shortcuts

- `T` - Open Table of Contents
- `S` - Open Settings
- `B` - Toggle Bookmark
- `Arrow Left/Right` - Navigate pages
- `+/-` - Adjust font size
- `1/2/3` - Switch to Light/Sepia/Dark theme
- `ESC` - Close sidebars

## Design Philosophy

### User-Centric Design

- **Distraction-Free Reading**: Clean interface that fades away, letting content shine
- **Comfort First**: Extensive customization options for personal reading preferences
- **Accessibility**: High contrast ratios, keyboard navigation, and screen reader friendly
- **Performance**: Optimized for fast loading and smooth interactions

### Visual Design

- **Modern Aesthetics**: Contemporary design with smooth animations
- **Color Palette**: Carefully chosen colors for readability and visual appeal
- **Typography**: Professional font choices optimized for reading
- **Spacing**: Generous whitespace for better readability
- **Shadows**: Subtle depth for visual hierarchy

### Technical Highlights

- **Responsive**: Mobile-first approach, works on all devices
- **Progressive Enhancement**: Core functionality works without JavaScript
- **Local Storage**: Saves user preferences and reading progress
- **Smooth Animations**: CSS transitions for polished feel
- **Touch-Friendly**: Large tap targets and swipe gestures

## File Structure

```
languino-design/
├── index.html          # Library/shelf page
├── reader.html         # Book reading interface
├── styles.css          # All styles with CSS variables
├── library.js          # Library page interactions
├── reader.js           # Reader functionality
└── README.md          # This file
```

## Color Scheme

### Light Theme
- Background: `#ffffff`, `#f8f9fa`, `#f1f3f5`
- Text: `#1a1a1a`, `#6c757d`, `#adb5bd`
- Accent: `#667eea` (Purple gradient)

### Dark Theme
- Background: `#1a1a1a`, `#242424`, `#2d2d2d`
- Text: `#e9ecef`, `#adb5bd`, `#6c757d`
- Accent: `#667eea` (Purple gradient)

### Sepia Theme
- Background: `#f4ecd8`, `#ede2c8`, `#e6d8b8`
- Text: `#3d3024`, `#6e5f4f`, `#9d8b7a`
- Accent: `#667eea` (Purple gradient)

## Typography

- **Interface Font**: Inter (Sans-serif)
- **Reading Font (Serif)**: Literata, Merriweather
- **Headings**: Inter with various weights

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Implementation Notes

### Local Storage Keys

The design uses localStorage to persist user preferences:

- `theme` - Global theme preference (light/dark)
- `readerTheme` - Reader-specific theme (light/sepia/dark)
- `readerFont` - Font family choice (serif/sans/mono)
- `readerFontSize` - Font size in pixels (14-24)
- `readerLineHeight` - Line height multiplier (1.4-2.2)
- `readerWidth` - Content width (narrow/medium/wide)
- `readingProgress` - Current scroll position percentage
- `totalReadingTime` - Total reading time in seconds

### Customization

To customize colors, fonts, or spacing:

1. Edit CSS variables in `:root` selector in `styles.css`
2. All colors, fonts, and spacing use CSS custom properties
3. Themes are applied via `data-theme` attribute on `<html>`

### Adding Books

To add books to the library:

1. Copy a `.book-card` element in `index.html`
2. Update the gradient colors in `.cover-placeholder`
3. Update book title, author, progress, and time
4. Ensure links point to appropriate reader pages

## Future Enhancements

Potential features for future development:

- [ ] User authentication and sync
- [ ] Cloud storage for books and progress
- [ ] Annotation and highlighting system
- [ ] Social features (sharing, reviews)
- [ ] Collections and categories
- [ ] Search functionality
- [ ] Dictionary integration
- [ ] Text-to-speech
- [ ] Reading goals and statistics
- [ ] Book recommendations
- [ ] EPUB/PDF file support
- [ ] Offline reading (PWA)
- [ ] Multiple device sync

## Performance Optimization

- Lazy loading for book covers
- Debounced scroll handlers
- RequestAnimationFrame for smooth animations
- Minimal DOM manipulation
- CSS transforms for better performance
- Optimized font loading

## Accessibility Features

- Semantic HTML structure
- ARIA labels where appropriate
- Keyboard navigation support
- Focus management for modals/sidebars
- High contrast ratios (WCAG AA compliant)
- Scalable text (respects user zoom)
- Touch-friendly tap targets (minimum 44px)

## Credits

- **Design & Development**: Custom design for Languino
- **Fonts**: Google Fonts (Inter, Merriweather, Literata)
- **Icons**: Custom SVG icons
- **Avatar**: DiceBear Avatars API

## License

This design is created for Languino. All rights reserved.

## Getting Started

1. Open `index.html` in a web browser
2. Explore the library page and click on books
3. In the reader, press `S` to open settings
4. Customize your reading experience
5. Use keyboard shortcuts for efficient navigation

## Notes for Development Team

When integrating this design with a backend:

1. Replace static book data with API calls
2. Implement user authentication
3. Add database for storing user preferences and progress
4. Implement actual chapter navigation
5. Add book upload/import functionality
6. Integrate payment system if needed
7. Add analytics for reading behavior
8. Implement search and filtering
9. Add social features if required
10. Set up CDN for assets

---

**Enjoy your reading experience with Languino!** 📚
