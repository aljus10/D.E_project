# DE Ground Zero: Non-Exact Differential Equations

This is an upgraded and focused version of the original single HTML lesson.

## Current focus
This first module is for **Non-Exact Differential Equations**, especially:

1. Rewriting equations into `Mdx + Ndy = 0`
2. Identifying `M` and `N`
3. Testing exactness using `M_y = N_x`
4. Finding integrating factors using:
   - Formula 1 / X-check
   - Formula 2 / Y-check
   - Power multiplier `x^m y^n`
5. Practicing with levels, XP, hints, and boss mode

## Future expansion idea
Later, you can add more Differential Equations lessons as separate modules:

- Separable Differential Equations
- Linear First-Order Differential Equations
- Homogeneous Differential Equations
- Exact Differential Equations full solving
- Higher-Order Differential Equations
- Applications / Word Problems

## Files
- `index.html` — main page
- `styles.css` — full custom styling
- `app.js` — levels, examples, quiz logic, XP, localStorage progress

## How to run
1. Extract the zip.
2. Open `index.html` in your browser.
3. Stay connected to the internet so MathJax can render equations.

## Features added
- Separate CSS and JS files
- Non-exact DE learning levels
- XP, rank, streak, solved count, hints used
- Unlockable levels
- Guided examples
- Practice arena with multiple question types
- Boss fight mixed mode
- Local progress saving through browser localStorage


## New feature: Micro Explainer

This version includes a **Mini Explainer** system for small algebra/calculus rules that students often miss.

Examples:
- Why a negative sign changes the signs inside parentheses
- Why `2x + 4y` becomes `2(x + 2y)`
- Why `x^2 + 2xy` becomes `x(x + 2y)`
- Why common chunks cancel
- Why Formula 1 is accepted only if the result is only in `x`
- Why the multiplier fixes a non-exact equation

The user can click:
- Mini Explainer buttons in the cheat sheet
- "Explain this small rule" in guided examples
- "Explain Slowly" in practice mode
