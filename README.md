# PetHouse – Pet Adoption Website

PetHouse is a responsive, single-page pet adoption website built as a Front End Technologies college project. It uses only HTML5, CSS3 and vanilla JavaScript, with no frameworks and no backend.

**Live demo:** `https://YOUR-USERNAME.github.io/PetHouse/`

## Features

- Sticky navigation with a scroll background change and an animated mobile hamburger menu
- Hero section with floating paws, morphing shapes, parallax and a featured-pet card
- Pet catalog rendered from a JavaScript array:
  - Category filters (All, Dogs, Cats, Rabbits, Hamsters)
  - Live search by name or breed
  - Sorting by name and age
  - Friendly empty state
  - Pet details modal with an "Adopt" shortcut
- Four-step adoption process section
- Photo gallery with a lightbox
- Adoption form with JavaScript validation and a confirmation modal (no data leaves the browser)
- Testimonials, final call to action and footer
- Scroll-reveal animations with `IntersectionObserver`
- Respects `prefers-reduced-motion`
- Image fallback if a photo fails to load

## Technologies

- HTML5 (semantic elements)
- CSS3 (Grid, Flexbox, custom properties, keyframe animations)
- Vanilla JavaScript (arrays, DOM manipulation, events, `IntersectionObserver`)
- Google Fonts (Nunito)
- Inline SVG icons in the Lucide style
- Photos from Unsplash

## Project Structure

```
PetHouse/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   └── images/
│       └── placeholder.svg
└── README.md
```

## Run Locally

1. Download or clone this repository.
2. Open the folder in VS Code.
3. Install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**.
   You can also open `index.html` directly in a browser.

An internet connection is needed for the fonts and photos.

## Customizing Pets and Photos

All pet data is in the `pets` array at the top of `js/script.js`. Change a pet's `photo` value to use a different Unsplash photo ID.

## Credits

- Photography: [Unsplash](https://unsplash.com)
- Typography: [Nunito](https://fonts.google.com/specimen/Nunito) by Google Fonts
- Visual inspiration: a yellow pet-shop landing page reference

## Author

Kishore – First-year B.E. Computer Science and Engineering (Cyber Security), Sri Eshwar College of Engineering.
Dhanesh – First-year B.E. Computer Science and Engineering (Cyber Security), Sri Eshwar College of Engineering.
Mohammed Musthafa – First-year B.E. Computer Science and Engineering (Cyber Security), Sri Eshwar College of Engineering.
Mukesh Raj – First-year B.E. Computer Science and Engineering (Cyber Security), Sri Eshwar College of Engineering.