# Project 1: Rule-Based AI Chatbot Dashboard

This project is the initial foundation phase of the **DecodeLabs Industrial Training Kit (Batch 2026)**. It focuses on mastering control flow, input sanitization, and deterministic logic patterns by building a rule-based AI chatbot.

To provide a premium experience, this project includes both a command-line terminal application (`chatbot.py`) and a beautiful dashboard web application (`index.html`).

---

## 🏗️ Architecture: The IPO Model

Both the Python CLI script and the Web application are structured using the **IPO Model** (Input, Process, Output):

```mermaid
graph LR
    Input[Input & Sanitization] --> Process[O1 Lookup Process]
    Process --> Output[Output Feedback Loop]
```

1. **Input & Sanitization**: Raw user input is captured and normalized.
   - Whitespace is trimmed.
   - Input is forced to lowercase to handle casing discrepancies.
2. **Process (Deterministic Guardrails)**: The clean query is fed into the rules dictionary.
   - Key matching checks for matched values.
   - If not found, a generic fallback response is returned.
3. **Output (Feedback Loop)**: Displays responses with visual queues (like a typing indicator on the web front-end) to keep interactions conversational.

---

## ⚡ The Pivot: Algorithmic Efficiency

The core requirement of this project is avoiding the **If-Elif Ladder Anti-Pattern**:

### 🚫 The Anti-Pattern: If-Elif Ladders
Writing sequential check blocks (`if user_input == 'hello': ... elif user_input == 'bye': ...`) introduces **Linear Complexity $O(n)$**. As the rules list grows, the interpreter has to evaluate every condition sequentially, leading to high maintenance overhead and performance degradation.

### 🎯 The Solution: Hash Maps & Dictionaries
Instead of a conditional chain, this project utilizes Python's built-in dictionaries (and JavaScript objects) to create **Direct Key-Value Access**. This achieves **Constant Time Complexity $O(1)$** lookup.
Regardless of whether there are 5 rules or 10,000 rules, the chatbot resolves the matching answer instantly via a single lookup instruction:
```python
# The Professional Approach (Python)
reply = responses.get(user_input, 'Fallback response')
```

---

## 📂 Project Structure

- **`chatbot.py`**: The core terminal application executing the rule-based logic loop.
- **`index.html`**: A glassmorphic web browser dashboard featuring live statistics and chat.
- **`style.css`**: Styling sheets containing the deep slate/indigo color palettes, responsive rules, and keyframe text animations.
- **`app.js`**: Frontend JavaScript script mapping the same dictionary-based lookup logic and typing animation delays.
- **`Artificial intelligence P1.pdf`**: Original project design guidelines.

---

## 🚀 Execution & Quick Start

### 1. Terminal Chatbot (Python)
Ensure Python 3.x is installed on your system. Run the command:
```bash
python chatbot.py
```
Interact using typing commands. Enter `help` to see valid commands, or `exit` / `bye` to terminate the session.

### 2. Web Chatbot Dashboard (HTML5)
Open the `index.html` file directly in any modern browser:
* Double-click `index.html` in your file explorer.
* Or run a simple HTTP server in the directory and access it at `http://localhost:8000`:
  ```bash
  python -m http.server 8000
  ```

---

## 🧪 Verification & Commands

Try testing the chatbot using the following predefined queries (case-insensitive and insensitive to leading/trailing spaces):

| Command Input | Expected Action / Response |
| :--- | :--- |
| `hello` / `hi` / `hey` | Friendly greeting response |
| `decodelabs` | Background information about the organization |
| `project` | Technical overview of this Rule-Based Chatbot |
| `creator` | Credits to the creator |
| `help` | Outputs an interactive command checklist helper |
| `invalid_query` | Invokes the default fallback response: "I'm sorry, I don't understand..." |
| `exit` / `bye` / `quit` | Graceful sign-off and breaks loop execution |
