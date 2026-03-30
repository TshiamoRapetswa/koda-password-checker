# 🔐 Koda — Password Strength Checker

A responsive, real-time password strength evaluator built with vanilla HTML, CSS, and JavaScript.

🌐 **Live Demo:** [koda-password-checker.vercel.app](https://koda-password-checker.vercel.app/)

---

## 🚀 Features

- **Real-time evaluation** — strength updates as you type, no submit needed
- **5-point scoring** — each security criterion adds 1 point
- **Colour-coded meter** — Red → Orange → Yellow → Green
- **Criteria checklist** — live tick/cross for each requirement
- **Smart suggestions** — contextual hints to improve weak passwords
- **Show/hide toggle** — reveal or mask the password at any time
- **Mobile-first responsive** — tested on 320 px → 1440 px viewports
- **Privacy first** — no network requests; all logic runs locally

---

## 📂 Folder Structure

```
password-strength-checker/
│
├── index.html          # Entry point
├── css/
│   └── style.css       # Montserrat font, dark-blue/green palette, responsive layout
├── js/
│   └── script.js       # Strength logic, DOM updates, suggestions engine
├── assets/
│   ├── logo.png        # Koda logo (header branding)
│   └── favicon.png     # Browser tab icon
└── README.md           # This file
```

---

## 🎨 Design

| Token | Value |
|-------|-------|
| Font | Montserrat (Google Fonts) |
| Background | `#040d1a` deep navy |
| Card | `#0a1e3a` |
| Accent green | `#00e676` |
| Accent blue | `#1e88e5` |
| Weak | `#f44336` red |
| Fair | `#ff9800` orange |
| Good | `#ffd740` yellow |
| Strong | `#00e676` green |

---

## ⚙️ Strength Criteria

| Criterion | Regex / Rule |
|-----------|-------------|
| Minimum length | `password.length >= 8` |
| Uppercase letter | `/[A-Z]/` |
| Lowercase letter | `/[a-z]/` |
| Number | `/[0-9]/` |
| Special character | `/[^A-Za-z0-9]/` |

Score = number of criteria met (0 – 5).

| Score | Label |
|-------|-------|
| 0 | — (empty) |
| 1 | Weak |
| 2 | Fair |
| 3 | Good |
| 4–5 | Strong |

---

## 🛠 Setup

### Run locally

```bash
git clone https://github.com/your-username/password-strength-checker.git
cd password-strength-checker
```

Then open `index.html` directly in your browser — no build step or package install required.

## 📱 Responsive Breakpoints

| Breakpoint | Behaviour |
|-----------|-----------|
| > 600 px | Default card layout |
| ≤ 600 px | Reduced padding, smaller logo |
| ≤ 380 px | Compact card, smaller text |

---

## 📝 Notes

- Font Awesome 6 (CDN) is used for all icons.
- No cookies, localStorage, or external analytics are used.
- The password is never logged, stored, or sent anywhere.

---

*Koda © 2025 — Secure by design.*
