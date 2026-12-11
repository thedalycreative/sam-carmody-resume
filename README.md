<div align="center">

<img src="assets/images/header.svg" alt="Sam Carmody — Emergency Communications · Investigations · Operations" width="100%">

<br>

[![Live site](https://img.shields.io/website?url=https%3A%2F%2Fthedalycreative.github.io%2Fsam-carmody-resume%2F&label=live%20site&up_message=online&style=for-the-badge&color=15803d)](https://thedalycreative.github.io/sam-carmody-resume/)
[![GitHub Pages](https://img.shields.io/github/deployments/thedalycreative/sam-carmody-resume/github-pages?label=pages&style=for-the-badge&logo=github)](https://github.com/thedalycreative/sam-carmody-resume/deployments)
[![Last commit](https://img.shields.io/github/last-commit/thedalycreative/sam-carmody-resume?style=for-the-badge&color=eab308)](https://github.com/thedalycreative/sam-carmody-resume/commits/main)

![911 & 000](https://img.shields.io/badge/911%20%26%20000-call%20taking-15803d?style=flat-square)
![AEMD](https://img.shields.io/badge/Advanced-EMD-eab308?style=flat-square)
![Vancouver BC](https://img.shields.io/badge/based%20in-Vancouver%2C%20BC-16a34a?style=flat-square)
![Commendations](https://img.shields.io/badge/St%20John%20WA-2%20commendations-eab308?style=flat-square)
![Australian citizen](https://img.shields.io/badge/Australian-citizen-0b2e22?style=flat-square)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![A4 PDF](https://img.shields.io/badge/PDF-A4%20print--ready-dc2626?style=flat-square&logo=adobeacrobatreader&logoColor=white)
![Word](https://img.shields.io/badge/Word-editable-2B579A?style=flat-square&logo=microsoftword&logoColor=white)

</div>

---

## 👋 What's this?

The online home of Sam Carmody's resume. Sam is an emergency communications and operations professional: a 911 Ambulance Call Taker with BC Emergency Health Services in Vancouver, formerly an Advanced Emergency Medical Dispatcher, Student Ambulance Officer and Event Medic with St John Ambulance WA, and before that an investigations officer handling Telecommunications Industry Ombudsman escalations at iiNet.

| View online | Download |
|---|---|
| **[thedalycreative.github.io/sam-carmody-resume](https://thedalycreative.github.io/sam-carmody-resume/)** | [PDF · 3 pages](assets/pdf/Sam-Carmody-Resume.pdf) · [Word](assets/docx/Sam-Carmody-Resume.docx) |

---

## 📸 Screenshots

| On a desktop | On a phone |
|---|---|
| <img src="assets/images/screenshots/resume.png" alt="Sam Carmody's resume on a desktop" width="520"> | <img src="assets/images/screenshots/mobile.png" alt="The resume on a phone" width="200"> |

---

## ✨ Features

- **One focused resume** for emergency communications, dispatch, operations and investigations roles.
- **Clear format.** Profile, core competencies, reverse-chronological experience and referees on request.
- **Commendations.** Two St John WA Certificates of Commendation (2022 and 2023), viewable full size.
- **PDF and Word.** Download a print-ready PDF, or the Word file to tailor for a specific job.
- **Print-ready.** *Download PDF* and *Print* buttons, with A4 print styles that keep sections together.
- **Light and accessible.** Plain HTML, CSS and a little JavaScript. Semantic headings, good contrast, keyboard-friendly buttons.

---

## 🗂️ Structure

```
sam-carmody-resume/
├── index.html                 The resume
├── assets/
│   ├── css/styles.css         Styles, including A4 print rules
│   ├── js/scripts.js          Print button, section nav, scroll reveal
│   ├── images/                Monogram, employer logos, README banner and screenshots
│   ├── pdf/                   Downloadable PDF
│   └── docx/                  Editable Word version
└── README.md
```

---

## 🛠️ How it's built

Same approach as [darcy-coad-resumes](https://github.com/thedalycreative/darcy-coad-resumes) and [tim-daly-resumes](https://github.com/thedalycreative/tim-daly-resumes):

1. **Content** comes from Sam's own resume.
2. **Generate.** A script writes the HTML, with icons from [Bootstrap Icons](https://icons.getbootstrap.com/) inlined as SVG.
3. **Print.** Headless Chrome (via [Playwright](https://playwright.dev/)) prints the page to an A4 PDF, so the PDF matches the web page.
4. **Deploy.** [GitHub Pages](https://pages.github.com/) serves the `main` branch.

### Run it locally

```bash
git clone https://github.com/thedalycreative/sam-carmody-resume.git
cd sam-carmody-resume
python3 -m http.server 8000   # then open http://localhost:8000
```

Or just double-click `index.html`.

---

## 📬 Contact

**Sam Carmody** · Vancouver, British Columbia, Canada · Australian citizen

📞 +1 672 238 5555 · ✉️ [sam.m.carmody@gmail.com](mailto:sam.m.carmody@gmail.com) · 💼 [linkedin.com/in/samuel-carmody-a37189446](https://www.linkedin.com/in/samuel-carmody-a37189446/)
