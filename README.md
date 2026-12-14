# Shafiqul Islam — Senior Portfolio Website

> **Modern, Premium Multi-Page Portfolio Website**  
> Built with **Pure HTML5, CSS3, and JavaScript**  
> Tailored for **Shafiqul Islam**, Software Developer & Backend Specialist.

---

## 📌 Executive Summary

This project is a multi-page personal portfolio website created by evolving an existing single-page template into a modern, responsive web showcase.

All content, professional metrics, project case studies, academic milestones, and contact channels are strictly derived from **Shafiqul Islam's actual CV** without fabricated facts.

---

## 🚀 Website Structure & Pages (12 Complete Pages)

| File Name | Page Description | Features Included |
|---|---|---|
| [`index.html`](index.html) | **Flagship Homepage** | Hero section with typed roles, verified metrics (1.5+ Yrs, CGPA 3.68, BASIS Certified), CV download, About preview, Skills overview, Featured projects, Services preview, Academic references, Recent blog writings, and interactive contact invitation. |
| [`about.html`](about.html) | **About Me** | In-depth professional biography, career journey timeline, educational milestones, personal strengths, soft skills grid, values, and languages. |
| [`resume.html`](resume.html) | **Resume & Experience** | Professional summary, work experience timeline at **Sarkar IT**, complete academic history, certification credentials, verified references, and PDF download. |
| [`skills.html`](skills.html) | **Technical Arsenal** | Categorized competencies (Backend, API Integrations, Databases, Frontend & Servers), animated skill progress bars, full stack technology matrix, and engineering disciplines. |
| [`projects.html`](projects.html) | **Project Gallery** | Filterable project showcase (Laravel, PHP, SaaS, E-Commerce, REST APIs) with direct case study links and GitHub references. |
| [`project-details.html`](project-details.html) | **Project Case Study** | Dynamic reader for deep-dive technical overviews, features, database architecture, and technical challenges for each project (e.g. Accounting SaaS, E-Commerce, Clinic Portal, News Portal). |
| [`services.html`](services.html) | **Services Showcase** | 6 specialized engineering services (Backend Architecture, RESTful API Engineering, Database Design & 3NF Normalization, E-Commerce, CMS & Portals, Server Deployment) with work process roadmap. |
| [`achievements.html`](achievements.html) | **Achievements & Certifications** | BASIS 240-Hour Professional Certification, Ostad Platform 1-Year Specialization, B.Sc. in CSE (CGPA 3.68), HSC, and SSC academic distinctions. |
| [`blog.html`](blog.html) | **Technical Blog & Insights** | Categorized articles covering Laravel 12 API design, MySQL optimization, Web Security, Vue.js SPAs, Git workflows, and SOLID principles. |
| [`blog-details.html`](blog-details.html) | **Article Reader** | Technical guide reader view with table of contents, code blocks, architectural diagrams, author bio card, and discussion form. |
| [`contact.html`](contact.html) | **Contact Page** | Direct communication channels (Email, Phone, WhatsApp, Location in Mohammadpur, Dhaka), working client-side validated contact form, location card, and FAQs. |
| [`404.html`](404.html) | **404 Error Page** | Polished, themed error recovery screen with navigation shortcuts back to Home, Projects, and Contact. |

---

## 🎨 Design System & Highlights

- **Theme:** Modern dark glassmorphism (`#07071a` dark palette with `#6C63FF` primary purple and `#43E97B` mint accents).
- **Typography:** Inter (headings/body) and Fira Code (monospace snippets).
- **Responsiveness:** Fully responsive across mobile (320px+), tablet (768px), laptop (992px), and large desktop displays (1200px+).
- **Interactions:** Subtle scroll reveals (AOS), typed text effect, interactive skill bars, counter animations, active navigation indicator, and back-to-top button.
- **Accessibility & SEO:** Semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `footer`), Open Graph meta tags, clear alt tags, and keyboard navigable controls.
- **Frontend-Only Guarantee:** 100% static frontend — zero PHP, Laravel, backend, database, or API dependencies required to browse or run.

---

## 📂 File Directory

```text
portfolio/
├── index.html
├── about.html
├── resume.html
├── skills.html
├── projects.html
├── project-details.html
├── services.html
├── achievements.html
├── blog.html
├── blog-details.html
├── contact.html
├── 404.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── main.js
    └── documents/
        └── shafiqul-islam-cv.pdf
```

---

## 💻 How to View Locally

Simply open any `.html` file (e.g. `index.html`) directly in Google Chrome, Microsoft Edge, Mozilla Firefox, or Safari.

Or run a local static server from the terminal:
```powershell
python -m http.server 8000
```
Then visit: `http://localhost:8000`

---

## 🔮 Future Laravel Backend Readiness

All form inputs, data attributes, card elements, and project grids have been designed with future Blade template extraction in mind:
- Input names (`fullName`, `email`, `subject`, `projectType`, `message`) match typical Laravel `FormRequest` validation rules.
- Projects and blogs use standardized parameter schema (`?id=...` and `?post=...`) allowing one-to-one migration into Eloquent controller routes.
- Component boundaries (Navbar, Footer, Hero, Cards) are modularized for conversion into Laravel Blade components (`<x-navbar />`, `<x-footer />`, `<x-project-card />`).
