<div align="center">
  <img src="https://img.icons8.com/color/96/000000/artificial-intelligence.png" alt="AI Icon"/>
  <h1>DecodeLabs Console: Rule-Based AI Engine</h1>
  <p><strong>Project Alpha — Industrial Training Kit (Batch 2026)</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Status-Operational-success?style=for-the-badge" alt="Status" />
    <img src="https://img.shields.io/badge/Complexity-O(1)%20Constant-blue?style=for-the-badge" alt="O(1) Complexity" />
    <img src="https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20Vanilla%20JS-orange?style=for-the-badge" alt="Tech Stack" />
  </p>
</div>

<br/>

## 🪐 Overview

The **DecodeLabs Console** is a premium, rule-based AI chatbot dashboard designed to master fundamental control flow, deterministic logic patterns, and input sanitization. 

This repository transitions a standard conditional logic script into an ultra-modern, **Enterprise SaaS Dashboard** that mimics the precision and aesthetics of high-tier developer tools like Vercel and OpenAI.

---

## ⚡ Core Architecture

Both the Python CLI and the web dashboard are structured using the strict **IPO Model** (Input, Process, Output):

```mermaid
graph LR
    I["Input Normalization"] --> P["O(1) Hash Map Process"]
    P --> O["Dynamic Output Delivery"]
    
    style I fill:#0f172a,stroke:#3b82f6,color:#fff
    style P fill:#0f172a,stroke:#10b981,color:#fff
    style O fill:#0f172a,stroke:#8b5cf6,color:#fff
```

### The Pivot: O(1) Algorithmic Efficiency
A core requirement of this project was avoiding the **If-Elif Ladder Anti-Pattern** ($O(n)$ complexity). 
Instead of evaluating sequential conditions, the application utilizes direct Key-Value Hash Maps (Dictionaries/Objects). Regardless of whether there are 10 rules or 10,000 rules, the chatbot resolves the matching answer instantly with **Constant Time Complexity $O(1)$**.

---

## 🎨 Enterprise SaaS Aesthetic

The user interface was completely overhauled to achieve a "Peak Professional" developer experience:
- **Monochrome & High Contrast**: Built on absolute blacks (`#000000`) and extremely precise dark greys, letting high-contrast white typography establish hierarchy.
- **Precision Glassmorphism**: Utilizes razor-sharp 1px borders, subtle drop shadows, and an ultra-fine dot matrix grid.
- **Instantaneous Micro-Animations**: CSS transitions are snappy (`200ms ease-out`), providing the instantaneous response expected from native enterprise applications.

---

## 🚀 Execution & Quick Start

### 1. Web Console Dashboard (Recommended)
Launch the beautiful enterprise dashboard directly in your browser without any build tools.
1. Open your terminal in the project directory.
2. Spin up a local HTTP server:
   ```bash
   python -m http.server 8000
   ```
3. Navigate to **`http://localhost:8000`** in any modern web browser.

### 2. Terminal CLI Mode
If you prefer a pure command-line experience:
```bash
python chatbot.py
```

---

## 🧪 Validated Commands

The engine is currently configured to instantly resolve the following queries (insensitive to case and whitespace):

| Command Input | Expected Action / System Response |
| :--- | :--- |
| `hello` / `hi` / `hey` | Instantiates greeting protocol. |
| `decodelabs` | Returns organization mission & details. |
| `project` | Technical overview of the Hash Map architecture. |
| `creator` | Engineer credits. |
| `help` | Outputs the interactive command helper. |
| `exit` / `bye` / `quit` | Graceful session termination. |
| *(Any unknown query)* | Invokes the dynamic fallback handler. |

---

<div align="center">
  <p>Built with precision by <strong>DecodeLabs AI Engineering</strong>.</p>
</div>
