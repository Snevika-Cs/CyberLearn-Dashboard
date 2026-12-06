# CyberLearn — Interactive Cybersecurity Learning Platform

> **Learn Cybersecurity. Build Your Digital Defence.**

CyberLearn is a modern, responsive, zero-build cybersecurity education web application built for beginners and engineering students. It features a dark cybersecurity dashboard UI, structured learning modules, 10-question practice quizzes with instant explanations, a searchable Linux command library, an interactive networking hub, and local progress tracking.

## Features

- **7 Structured Learning Modules** (28 beginner-friendly lessons):
  1. Networking Fundamentals
  2. Linux Fundamentals
  3. Python for Cybersecurity
  4. Web Security
  5. Ethical Hacking Fundamentals
  6. Cryptography Basics
  7. Operating System Security
- **Practice Quiz Engine**: 7 module quizzes (10 questions each) + a randomized Mixed Challenge mode with instant feedback, score calculation, and answer explanations.
- **Linux Command Library**: 28 essential security & admin commands with syntax, examples, category filters, real-time search, and one-click copy.
- **Networking Learning Hub**: Plain-English guides for TCP/IP, DNS, HTTP/HTTPS, IP & MAC addresses, ports/protocols, and firewalls—paired with interactive TCP/DNS packet simulators, an IPv4/CIDR subnet inspector, and a firewall rule tester.
- **User Dashboard**: Tracks overall progress, completed lessons, quiz scores, and a smart "Continue Learning" resume card via `localStorage`.
- **Global Search (`Ctrl+K`)**: Instant search across modules, lessons, commands, networking topics, quizzes, and resources.
- **Curated Resources**: Direct guides and links to TryHackMe, PortSwigger Web Security Academy, Cisco Networking Academy, Microsoft Learn, and picoCTF.

## Project Structure

```text
├── index.html
├── README.md
├── css/
│   ├── tokens.css
│   ├── base.css
│   ├── components.css
│   └── views.css
└── js/
    ├── app.js
    ├── icons.js
    ├── state.js
    ├── components/
    │   ├── footer.js
    │   ├── navbar.js
    │   ├── searchModal.js
    │   └── ui.js
    ├── data/
    │   ├── commands.js
    │   ├── modules.js
    │   ├── networking.js
    │   ├── quizzes.js
    │   └── resources.js
    └── views/
        ├── about.js
        ├── commands.js
        ├── dashboard.js
        ├── home.js
        ├── learn.js
        ├── networking.js
        ├── practice.js
        └── resources.js
```

## Running Locally & Deploying

Because CyberLearn uses zero-build static HTML, CSS, and modular JavaScript:

- **Run Locally**: Open `index.html` directly in any modern browser, or serve the folder with any static server.
- **Deploy to GitHub Pages**: Push this repository to GitHub and enable **Settings → Pages → Deploy from branch (`main` / root)**.
- **Deploy to Vercel**: Import the repository in Vercel with **Framework Preset: Other** and no build command required.

## Privacy

CyberLearn collects zero sensitive personal information and uses no paid APIs. All learning progress and quiz scores are stored locally in your browser's `localStorage`.
