# MD. Rakib Hassan Dipu — Personal Portfolio Website 🚀

Welcome to your personal portfolio website! This modern, high-tech, responsive single-page web portfolio is crafted specifically for **MD. Rakib Hassan Dipu** (IoT & Robotics Engineering student, AI enthusiast, and Hardware-Software Integration specialist).

---

## 🌟 Features

- **High-Tech Cyber Aesthetic**: Sleek dark theme with neon cyan/emerald glowing accents, glassmorphism cards, and smooth scroll animations.
- **100% Data-Driven Architecture (`js/data.js`)**: All content (Projects, Skills, Education, Volunteering, Publications, Awards, and Contacts) is stored in a clean configuration file. You never need to touch complex HTML or CSS to add or modify projects!
- **Interactive Project Showcase**:
  - Live real-time search filter by title, description, or technology stack (e.g., `ESP32`, `Python`, `BART`).
  - Category filters: `All`, `IoT & Embedded`, `AI & Machine Learning`, `Robotics & Automation`, `Full-Stack & Systems`.
  - Detailed modal popups with bulleted technical highlights, repository links, and live demo buttons.
- **Academic Research & Publications**:
  - **IEEE Xplore Published Paper**: [Lightweight IoT-Driven Panic Attack Detection and Caregiver Alert System for Autism Spectrum Disorder](https://ieeexplore.ieee.org/document/11502258) (IEEE RAAICON 2025).
  - Displays conference papers (IEEE RAAICON 2025, ECCT 2026 / Taylor & Francis) with abstracts, direct IEEE document links, and one-click **"Copy BibTeX Citation"** with toast alert.
- **Leadership & Impact Highlights**:
  - Prominent showcase for National Children's Task Force (NCTF), BADHAN UFTB, and UFTB Robotics Club.
- **Direct Resume Download**:
  - Integrated with your PDF resume `assets/docs/Rakib_Hassan_Dipu_CV.pdf`.
- **Zero-Dependency & Static Hosting Ready**:
  - Works straight out of the box on **GitHub Pages (`https://rakibdipu.github.io`)**, Vercel, Netlify, or local browser.

---

## 📁 File Structure

```
r:/protfolio/
├── index.html                   # Core semantic HTML5 web structure
├── css/
│   ├── style.css                # Modern responsive design & glassmorphism system
│   └── animations.css           # Glowing effects, floating badges & typing keyframes
├── js/
│   ├── data.js                  # ⚡ ALL YOUR CONTENT & PROJECTS GO HERE!
│   └── main.js                  # Dynamic renderer, filters, modal popups, toast alerts
├── assets/
│   ├── img/
│   │   └── avatar.png           # Profile photo (from about-pic.png)
│   └── docs/
│       └── Rakib_Hassan_Dipu_CV.pdf # Downloadable resume PDF
├── about-pic.png                # Original profile picture
├── RAKIB HASSAN DIPU CV.pdf     # Original resume PDF
└── README.md                    # This documentation file
```

---

## ✏️ How to Modify and Add New Projects

All your portfolio data is located in `js/data.js`.

### 1. Adding a New Project:
Open `js/data.js` and add a new object to the `projects` array:

```javascript
{
  id: "my-new-project",
  title: "Your Project Title",
  subtitle: "Short Subtitle / Tech Overview",
  category: "iot", // Choose: 'iot', 'ai', 'robotics', or 'web'
  tags: ["ESP32", "Python", "MQTT"],
  featured: true, // true or false
  github: "https://github.com/rakibdipu/your-repo",
  demo: "https://your-live-demo.com",
  icon: "radio", // e.g. 'radio', 'activity', 'video', 'bot', 'map', 'heart-pulse'
  summary: "A 1-2 sentence quick summary for the project card.",
  fullDescription: "Detailed technical description shown inside the popup modal.",
  highlights: [
    "Key feature or engineering achievement 1",
    "Key feature or engineering achievement 2"
  ]
},
```

### 2. Updating Skills, Bio, or Contact Details:
Simply open `js/data.js` and edit the respective fields in `portfolioData.personal`, `portfolioData.skillCategories`, or `portfolioData.socials`.

---

## 🌐 How to Publish on GitHub Pages (Live on the Web)

Since you already have the repository `https://github.com/rakibdipu/rakibdipu.github.io`:

1. Open your terminal in this directory (`r:\protfolio`):
   ```bash
   git init
   git remote add origin https://github.com/rakibdipu/rakibdipu.github.io.git
   git branch -M main
   git add .
   git commit -m "Launch ultra-modern portfolio website"
   git push -u origin main --force
   ```
2. In GitHub, go to your repository settings (`Settings > Pages`) and verify that the source is set to `main` branch root `/`.
3. Your website will be live in ~1 minute at:
   👉 **`https://rakibdipu.github.io`**

---

## 💻 Running Locally on Your Computer

You can test the site instantly by double-clicking `index.html` in your browser, or running a local server:

```powershell
python -m http.server 8000
```
Then visit `http://localhost:8000` in your web browser.
