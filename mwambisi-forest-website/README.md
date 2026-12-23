# Mwambisi Forest Secondary School — Official Website

Official single-page institutional website for **Mwambisi Forest Secondary School**, located in Kongowe, Kibaha Town Council, Pwani Region, Tanzania (NECTA Centre: `S5224`, Registration No.: `S.4771`, Est. `2014`).

## Project Structure

```
mwambisi-forest-website/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── mwambisi-forest-logo.svg
│   ├── school-campus.jpg
│   ├── school-buildings.jpg
│   ├── classrooms.jpg
│   └── school-activities.jpg
└── README.md
```

## How to Open

Open `index.html` directly in any modern web browser (Chrome, Firefox, Edge, Safari). No build step or development server is required.

## How to Update Content

1. **School Motto, Student Population, Classrooms, Email, Postal Address, and Exam Results:**
   Edit the `SCHOOL_CONFIG` object at the top of `js/script.js`.
2. **Brand Colours:**
   Update `--primary-color` and `--secondary-color` in `:root` at the top of `css/style.css` once the official school uniform colours are confirmed.
3. **School Logo & Photographs:**
   Replace `images/mwambisi-forest-logo.svg` with the official school crest, and replace the placeholder `.jpg` files in `images/` with authentic photographs of Mwambisi Forest Secondary School.
