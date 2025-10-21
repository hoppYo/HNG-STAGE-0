# HNG STAGE 0 & 1 TASK - Multi-Page Profile Application

A modern, dark-themed multi-page web application featuring a profile card, about me section, and contact form with full accessibility support and form validation. Built with vanilla HTML, CSS, and JavaScript.

Features

- Premium Dark Theme - Navy/indigo gradient with purple accents
- Dynamic Avatar Upload - URL input and file upload support
- Live Time Display - Updates every 100ms
- Multi-Page Navigation - Responsive mobile menu with overlay
- Contact Form - Full validation with real-time error messages
- About Page - Skills, goals, and personal reflections
- Fully Accessible - WCAG compliant with ARIA support
- Responsive Design - Mobile, tablet, and desktop optimized
- Keyboard Navigation - Complete keyboard support with focus trap
- Modular Code - Separated concerns with external CSS and JS

Project Structure

```
HNG0/
├── index.html        # Main profile card page
├── about.html        # About me page with reflections
├── contact.html      # Contact form with validation
├── page.css          # Unified stylesheet for all pages
├── page.js           # JavaScript for all functionality
└── README.md         # Project documentation (this file)
```

- Requirements

* A modern web browser (Chrome, Firefox, Safari, Edge)
* No build tools or dependencies required - runs directly in the browser.

updating/Changing Avatar

Option 1: URL Input

1. Paste an image URL in the "Enter image URL" field
2. Click "Set URL" or press Enter
3. Avatar updates instantly

Option 2: File Upload

1. Click "Upload Image" button
2. Select an image file from your device
3. Avatar converts to data URL and displays

Accessibility & Keyboard Navigation

Semantic HTML

- All pages use semantic HTML5 elements (`<main>`, `<article>`, `<nav>`, `<section>`, `<header>`)
- Proper heading hierarchy (`<h1>`, `<h2>`, `<h3>`)
- Landmark roles for screen readers

ARIA Support

- All form inputs have associated `<label>` elements with `for` attributes
- Error messages linked with `aria-describedby`
- Live regions for dynamic content (`aria-live="polite"`)
- Required fields marked with `aria-required="true"`
- Invalid fields marked with `aria-invalid="true"`
- Current page indicated with `aria-current="page"`

Keyboard Navigation

- Tab Navigation: All interactive elements accessible via Tab key
- Enter Key: Submit forms and activate buttons
- Escape Key: Close mobile navigation menu
- Focus Trap: Mobile menu traps focus when open
- Focus Visible: Enhanced purple outline (3px) on all focused elements
- Skip Links: Keyboard users can navigate efficiently
- No Mouse Required: Entire application navigable without mouse

Form Validation

- Real-time validation on blur
- Clear error messages for each field
- Visual and screen reader error feedback
- Success message after valid submission
- All fields required with proper validation rules:
- Email must be valid format (name@example.com)
- Message must be at least 10 characters
- Focus moves to first error on failed submission

Code Modularity & Consistency

Modular Structure

- Separated Concerns: CSS in `page.css`, JavaScript in `page.js`, HTML in separate pages
- No Inline Styles: All styling in external stylesheet
- No Inline Scripts: All JavaScript in external file (except loading script tag)
- Reusable Components: Navigation component consistent across all pages
- DRY Principle: No code duplication

Code Quality

- Clear, descriptive variable and function names
- Consistent indentation and formatting
- Comments for complex logic
- Error handling with null checks
- Defensive programming practices

Consistency Across Pages

- Identical navigation structure on all pages
- Consistent color scheme and typography
- Same data-testid naming convention
- Uniform spacing and layout patterns
- Consistent button and form styling

Social Links

- GitHub: [@hoppYo](https://github.com/hoppYo)
- Twitter: [@hoppyd1st](https://x.com/hoppyd1st)
- LinkedIn: [Profile](https://linkedin.com)
- Instagram: [@hoppythe1st](https://www.instagram.com/hoppythe1st/)

Acknowledgments

- Design inspired by modern dark UI patterns
- Built as part of the HNG Internship program.
