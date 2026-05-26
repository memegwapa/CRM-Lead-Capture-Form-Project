# 📋 CRM Lead Capture Form
### A beginner-friendly MVC project in HTML, CSS & JavaScript

---

## 🗂 Folder Structure

```
crm-lead-form/
│
├── model/
│   └── lead.json              ← Data shape: what a "lead" looks like
│
├── view/
│   └── index.html             ← What the user sees (the form UI)
│
├── controller/
│   └── formController.js      ← Logic: validation, submit handling
│
├── assets/
│   └── css/
│       └── styles.css         ← All visual styles
│
└── README.md                  ← You are here!
```

---

## 🧠 What is MVC?

**MVC** stands for **Model – View – Controller**. It's a way of organizing code so each part has a clear, single responsibility:

| Layer       | File                        |     Responsibility                                      |
|-------------|-----------------------------|-----------------------------------------------------|
| **Model**   | `model/lead.json`           | Defines the *shape* of data (what a lead looks like)|
| **View**    | `view/index.html`           | What the user *sees* — structure only, no logic     |
| **Controller** | `controller/formController.js` | The *brain* — handles events and updates the View |
| **Assets**  | `assets/css/styles.css`     | Presentation rules (technically part of the View)  |

---

## 🚀 How to Run

1. Open `view/index.html` in your browser.
2. Fill in the form and click **Submit Lead**.
3. Watch the success panel appear!

No server, no install, no build step needed.

---

## 🔗 How This Relates to Real CRM & Automation

A **CRM (Customer Relationship Management)** system helps businesses track and manage interactions with potential customers ("leads").

This project simulates the very first step in a CRM pipeline:

```
Visitor fills form  →  Lead is created  →  Automation fires
       ↓                      ↓                    ↓
   (this form)         (model/lead.json       (in real tools:
                         shape sent to          Zapier / Make)
                         your backend)
```

### In a real CRM setup, submitting this form would:

1. **Save** the lead to a database (HubSpot, Salesforce, Airtable)
2. **Send** a welcome email to the lead automatically
3. **Notify** the sales team via Slack or email
4. **Enroll** the lead in a drip email sequence
5. **Score** the lead based on their message content
6. **Create** a follow-up task for a salesperson

### Tools that connect to forms like this:
- **Zapier / Make (Integromat)** — no-code automation
- **HubSpot Forms** — built-in CRM form integration
- **Mailchimp** — for email marketing sequences
- **Pipedrive / Salesforce** — full CRM pipelines

---

## 📚 Key Concepts Demonstrated

| Concept              | Where it appears                        |
|----------------------|-----------------------------------------|
| Semantic HTML        | `<main>`, `<header>`, `<footer>`, `<section>`, `<form>` |
| Accessibility (ARIA) | `aria-required`, `aria-live`, `role="alert"` |
| CSS Custom Properties| `:root { --color-accent: ... }`         |
| CSS Flexbox          | `.form-group`, `.page-wrapper`          |
| Form Validation      | `validators` object in controller       |
| Event Handling       | `addEventListener('submit', ...)`       |
| DOM Manipulation     | `classList.add/remove`, `textContent`   |
| Async Simulation     | `setTimeout()` simulating an API call   |
| MVC Separation       | Data / View / Logic in separate files   |

---

## ✨ Features

- ✅ Responsive layout (mobile + desktop)
- ✅ Real-time validation on blur
- ✅ Required field indicators
- ✅ Accessible error messages (screen reader friendly)
- ✅ Loading state on submit button
- ✅ Animated success panel
- ✅ Clean, professional dark theme
- ✅ Well-commented code throughout

---

*Built as a beginner-friendly intro to MVC architecture and CRM concepts.*
