# Data Insights Blog — Pharaoh Chirchir

> *"Numbers don't lie. But they rarely tell the full story."*

[![Posts](https://img.shields.io/badge/Posts-9-1a1a18?style=flat-square&labelColor=185FA5&color=E6F1FB)](./posts)
[![Stack](https://img.shields.io/badge/Stack-SQL%20·%20Python%20·%20Power%20BI-1a1a18?style=flat-square&labelColor=185FA5&color=E6F1FB)](./posts)
[![Experience](https://img.shields.io/badge/Experience-8%2B%20Years-1a1a18?style=flat-square&labelColor=185FA5&color=E6F1FB)](./posts)

---

## About Me

I'm **Pharaoh Chirchir**, a Senior Data Analyst with over 8 years of experience turning messy, contested data into decisions that people actually trust and act on.

My journey started with a 50,000-row insurance claims sheet, mismatched date formats, and a stubborn refusal to admit I didn't know what I was doing. That humbling first week taught me more about analytical thinking than any course I'd ever taken. Since then I've worked across **insurance, telecoms, retail, and financial services** — building dashboards that drive real decisions, cleaning data pipelines that run reliably in production, and explaining complex findings to audiences ranging from operations teams to C-suite executives.

My toolkit spans SQL, Python, R, Power BI, Tableau, and machine learning — but the tools have always been secondary to the questions. **The right question, asked clearly, is worth more than the most technically sophisticated model built on the wrong one.**

---

## Why I Blog

I blog because I spent years learning things the hard way that nobody had bothered to write down clearly.

There are thousands of tutorials that will teach you how to write a window function or build a dashboard. Far fewer will tell you:

- Why a `JOIN` silently inflated a client's revenue by **340%** and nearly made it into a board presentation
- What it actually feels like to watch a model with **87% accuracy** fail completely in production because nobody thought about what the accuracy metric was actually measuring
- Why the most important thing I've ever learned in this profession has nothing to do with Python

That's what this blog is for — **the craft behind the code.** The judgment calls, the failure stories, the mental models that don't show up in documentation.

I write for analysts who are past the basics and want to go deeper: technically, strategically, and honestly.

Every post is written from direct experience. No filler, no generic advice, no recycled listicles. Just what I've actually learned, in the order I learned it, with enough context to be genuinely useful.

> *If something here saves you the hours I spent figuring it out the hard way — that's exactly why I wrote it.*

---

## Posts

| # | Title | Topics | Date | Read |
|---|-------|--------|------|------|
| 1 | [Before the Copilot: Your AI Is Only as Smart as the Data Beneath It](https://blog.pharaohchirchir.com/#blog8) | `AI Strategy` `Data Governance` `Semantic Layer` `Africa` `Kenya` | Sep 2026 | 8 min |
| 2 | [One Platform to Rule All Your Data — Microsoft Fabric](https://blog.pharaohchirchir.com/#blog7) | `Microsoft Fabric` `Data Engineering` `OneLake` `Medallion` `Power BI` | Mar 2026 | 10 min |
| 3 | [What AI Can Actually Do to Your Data — and What It Can't](https://blog.pharaohchirchir.com/#blog-ai) | `AI` `Python` `ML` `Automation` | Feb 2026 | 9 min |
| 4 | [The Art of Data Cleaning: The Most Important Hour You are Probably Skipping](https://blog.pharaohchirchir.com/#blog5) | `Python` `Pandas` `SQL` `Data Quality` | Jan 2026 | 12 min |
| 5 | [Embracing the Power of Data Visualization](https://blog.pharaohchirchir.com/#blog2) | `Tableau` `Power BI` `Storytelling` | Oct 2025 | 9 min |
| 6 | [The Journey of a Data Analyst: From Excel to Machine Learning](https://blog.pharaohchirchir.com/#blog1) | `Excel` `SQL` `ML` `Career` | Jul 2025 | 8 min |
| 7 | [Advanced SQL Techniques for Real-World Analysis](https://blog.pharaohchirchir.com/#blog6) | `SQL` `Window Functions` `Performance` | May 2025 | 18 min |
| 8 | [7 Things I Wish Someone Had Told Me Earlier](https://blog.pharaohchirchir.com/#blog3) | `Career` `EDA` `Mindset` | Feb 2025 | 10 min |
| 9 | [Reflections on the Future of Data Science](https://blog.pharaohchirchir.com/#blog4) | `ML` `Trends` `AI` | Dec 2024 | 7 min |

---

## What You'll Find Here

| Topic | What I Cover |
|-------|-------------|
| 🛠 **Career & Craft** | The mindset shifts, hard lessons, and inflection points that compound over time |
| 📊 **Data Visualization** | Practical chart selection, design principles, and real case studies |
| 🗄 **SQL** | Window functions, CTEs, query optimization — techniques that matter on the job |
| 🐍 **Python & Pandas** | EDA workflows, data cleaning pipelines, and automation that holds up in production |
| 🤖 **Machine Learning** | Applied ML for analysts — model utility vs. accuracy, explainability, real use cases |
| ✨ **AI in Analytics** | What AI tooling actually changes, what it doesn't, and where it quietly breaks your work |
| 🧹 **Data Cleaning** | The systematic, auditable approach to the step that determines whether your analysis is trustworthy |
| 🔷 **Microsoft Fabric** | OneLake, Medallion architecture, and honest production assessments |

---

## Tech Stack

```
Frontend    HTML5 · CSS3 · Vanilla JavaScript
Fonts       DM Sans · Source Serif 4 · JetBrains Mono
Architecture  Component-based SPA with fragment loading
Hosting     Cloudflare Pages (direct upload)
```

---

## Project structure

- The homepage, header, footer and About dialog are in components/.
- js/loader.js lists the posts and loads the fragments. js/main.js handles article routes, search, sorting, section links and browser-local reactions.
- css/styles.css, css/pastel.css and css/library.css style the reader and article index.
- The nine article files are in posts/. The featured artwork and portrait are data-story.svg and portrait.webp.
- See [Cloudflare deployment](CLOUDFLARE_DEPLOY.md) for the release layout.

### Adding a new post

1. Add the article fragment under posts/ using a unique ID.
2. Register that ID in POSTS in js/loader.js and add a card to components/home.html.
3. Match the table of contents to the article headings and check the links on both desktop and mobile.
4. Update the featured article and bump the asset versions in index.html and js/loader.js when editing cached files.

## Connect

I'm always interested in conversations about data, craft, and the honest realities of analytical work.

- 🌐 **Blog** — [blog.pharaohchirchir.com](https://blog.pharaohchirchir.com)
- 💼 **LinkedIn** — [linkedin.com/in/pharaoh-chirchir-0b600b138](https://linkedin.com/in/pharaoh-chirchir-0b600b138)

---

<sub>Built and written by Pharaoh Chirchir · Senior Data Analyst · © 2026</sub>
