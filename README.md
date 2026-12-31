# Browser Calculator

A lightweight, browser-based calculator built with semantic HTML, CSS Grid, and vanilla JavaScript. The project demonstrates interactive UI development and a small arithmetic expression parser without evaluating user input as executable JavaScript.

## Overview

The calculator provides a compact interface for entering arithmetic expressions and displaying results directly in the browser. Its JavaScript logic tokenizes and parses arithmetic input, applies operator precedence, and handles invalid expressions and division by zero.

## Features

- Basic arithmetic operations: addition, subtraction, multiplication, and division.
- Decimal-number input.
- Clear/reset control.
- Operator precedence through a dedicated expression parser.
- Parenthesis and unary-sign parsing support in the calculation logic.
- Invalid-expression and division-by-zero handling.
- Responsive, centered calculator layout using CSS Grid.

> The current HTML button layout exposes the basic arithmetic controls. Do not assume keyboard input or a dedicated delete button is available in the interface unless those controls are added to the page.

## Technology

- HTML5
- CSS3
- Vanilla JavaScript

## Project structure

```text
Calculator/
├── index.html   # Calculator markup and controls
├── style.css    # Layout, calculator styling, and button states
└── script.js    # Input handling and arithmetic parser
```

## How it works

1. The HTML defines the calculator display and button controls.
2. CSS centers the calculator and arranges controls in a four-column grid.
3. JavaScript updates the display as values and operators are entered.
4. The expression parser tokenizes the input and evaluates arithmetic according to operator precedence.
5. Invalid expressions and division by zero are rejected rather than executed as JavaScript.

## Run locally

No package manager or build tool is required.

1. Clone the repository:
   ```bash
   git clone https://github.com/abdullahweb79/Calculator.git
   ```
2. Open the project folder.
3. Open `index.html` in a modern web browser.

Alternatively, use a local static server if you prefer to preview it over HTTP.

## Live demo

**Status:** No verified public demo URL is currently recorded.

To publish this static project with GitHub Pages:
1. Open the repository's **Settings → Pages**.
2. Select the `main` branch and the repository root as the source.
3. Save the configuration and wait for GitHub Pages to publish the site.
4. Open the URL shown by GitHub Pages and verify the calculator before replacing this section with the confirmed link.

## Architecture

This is a client-side application with no backend, database, external API, or build pipeline.

- **Presentation:** `index.html` and `style.css`
- **Interaction and calculation:** `script.js`
- **Runtime:** Modern web browser

## Testing checklist

- Check each arithmetic operator.
- Check decimal input.
- Check operator precedence with mixed operations.
- Check malformed expressions.
- Check division by zero.
- Check layout at narrow and wide viewport sizes.

These are manual verification recommendations; no automated test suite is currently documented.

## Limitations and future improvements

Potential improvements include keyboard support, a backspace control, clearer accessible status messages, automated parser tests, and additional responsive refinements.

## Author

**Muhammad Abdullah**  
GitHub: [@abdullahweb79](https://github.com/abdullahweb79)

## Repository

[View Calculator on GitHub](https://github.com/abdullahweb79/Calculator)
