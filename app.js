/*
  MODULE ROADMAP
  Current module: Non-Exact Differential Equations
  Future modules can be added later by creating a new level set and question bank:
  - Separable Differential Equations
  - Linear First-Order Differential Equations
  - Homogeneous Differential Equations
  - Exact Differential Equations full solving
  - Higher-order Differential Equations

  For now, this app intentionally focuses on:
  identify M/N → test exactness → use integrating factors → practice non-exact cases.
*/

const courseModule = {
  id: "non-exact-de",
  title: "Non-Exact Differential Equations",
  subtitle: "Integrating Factor Method"
};

const levels = [
  {
    id: 1,
    title: "Non-Exact Anatomy",
    short: "Find M and N",
    xp: 20,
    lesson: [
      {
        type: "info",
        html: `<strong>Goal:</strong> Train your eyes to find the two chunks. In $Mdx + Ndy = 0$, the $dx$ chunk is $M$ and the $dy$ chunk is $N$.`
      },
      {
        type: "good",
        html: `<strong>Exam trick:</strong> The equation might put $dy$ first. Do not follow the order. Follow the tag. $M$ is always beside $dx$.`
      },
      {
        type: "warn",
        html: `<strong>Move everything to one side first.</strong> Example: $4xydx = -(x^2+2)dy$ becomes $4xydx+(x^2+2)dy=0$.`
      }
    ]
  },
  {
    id: 2,
    title: "Exactness Test for Non-Exact DE",
    short: "Compare derivatives",
    xp: 25,
    lesson: [
      {
        type: "info",
        html: `<strong>Goal:</strong> Decide if an equation is exact by checking if $M_y=N_x$.`
      },
      {
        type: "good",
        html: `When finding $M_y$, treat every $x$ like a number. When finding $N_x$, treat every $y$ like a number.`
      },
      {
        type: "danger",
        html: `If $M_y$ and $N_x$ are not equal, the equation is non-exact. That means you need an integrating factor.`
      }
    ]
  },
  {
    id: 3,
    title: "X-Fixer",
    short: "Use Formula 1",
    xp: 35,
    lesson: [
      {
        type: "info",
        html: `<strong>Formula 1:</strong> Compute $\\frac{1}{N}(M_y-N_x)$. If the simplified answer has only $x$, call it $f(x)$.`
      },
      {
        type: "good",
        html: `Then the multiplier is $\\phi=e^{\\int f(x)dx}$. Example: if $f(x)=\\frac{2}{x}$, then $\\phi=x^2$.`
      },
      {
        type: "warn",
        html: `If any $y$ remains after simplifying, Formula 1 failed. Move to the Y-Fixer.`
      }
    ]
  },
  {
    id: 4,
    title: "Y-Fixer",
    short: "Use Formula 2",
    xp: 35,
    lesson: [
      {
        type: "info",
        html: `<strong>Formula 2:</strong> Compute $\\frac{1}{M}(N_x-M_y)$. If the simplified answer has only $y$, call it $g(y)$.`
      },
      {
        type: "good",
        html: `Then the multiplier is $\\phi=e^{\\int g(y)dy}$. Example: if $g(y)=\\frac{1}{y}$, then $\\phi=y$.`
      },
      {
        type: "warn",
        html: `Notice the order flips: Formula 1 uses $M_y-N_x$, Formula 2 uses $N_x-M_y$.`
      }
    ]
  },
  {
    id: 5,
    title: "Power Multiplier",
    short: "Last resort",
    xp: 45,
    lesson: [
      {
        type: "info",
        html: `When X-Fixer and Y-Fixer both fail, try $\\phi=x^my^n$.`
      },
      {
        type: "warn",
        html: `Use the setup: $\\frac{Mn}{y}-\\frac{Nm}{x}=N_x-M_y$. Then match coefficients to find $m$ and $n$.`
      },
      {
        type: "good",
        html: `This is usually an exam-level skill. It looks scary, but it is just algebra pattern matching.`
      }
    ]
  },
  {
    id: 6,
    title: "Non-Exact Mixed Exam Mode",
    short: "Random problems",
    xp: 60,
    lesson: [
      {
        type: "info",
        html: `The final stage mixes identification, exactness, fixer choice, and multipliers.`
      },
      {
        type: "good",
        html: `If you can handle mixed mode, you are no longer memorizing. You are recognizing the structure.`
      },
      {
        type: "warn",
        html: `Your default algorithm: identify → differentiate → compare → choose fixer → compute multiplier.`
      }
    ]
  }
];

const examples = [
  {
    id: "ex1",
    title: "Formula 1 Works",
    equation: "$$(4xy+3y^2-x)dx+x(x+2y)dy=0$$",
    steps: [
      {
        title: "Prep",
        body: "Distribute the dy chunk: $x(x+2y)=x^2+2xy$."
      },
      {
        title: "Identify",
        body: "$M=4xy+3y^2-x$ and $N=x^2+2xy$."
      },
      {
        title: "Exactness Test",
        body: "$M_y=4x+6y$ and $N_x=2x+2y$. They are not equal, so it is non-exact."
      },
      {
        title: "X-Check",
        body: "$\\frac{1}{N}(M_y-N_x)=\\frac{(4x+6y)-(2x+2y)}{x^2+2xy}=\\frac{2x+4y}{x(x+2y)}=\\frac{2}{x}$."
      },
      {
        title: "Multiplier",
        body: "$\\phi=e^{\\int \\frac{2}{x}dx}=e^{2\\ln x}=x^2$."
      }
    ]
  },
  {
    id: "ex2",
    title: "Formula 2 Works",
    equation: "$$y(x+y+1)dx+x(x+3y+2)dy=0$$",
    steps: [
      {
        title: "Prep",
        body: "Distribute: $M=xy+y^2+y$ and $N=x^2+3xy+2x$."
      },
      {
        title: "Exactness Test",
        body: "$M_y=x+2y+1$ and $N_x=2x+3y+2$. They are not equal."
      },
      {
        title: "Formula 1 Fails",
        body: "$\\frac{1}{N}(M_y-N_x)=\\frac{-x-y-1}{x(x+3y+2)}$. It still has both variables."
      },
      {
        title: "Formula 2 Works",
        body: "$\\frac{1}{M}(N_x-M_y)=\\frac{x+y+1}{y(x+y+1)}=\\frac{1}{y}$."
      },
      {
        title: "Multiplier",
        body: "$\\phi=e^{\\int \\frac{1}{y}dy}=e^{\\ln y}=y$."
      }
    ]
  },
  {
    id: "ex3",
    title: "Formula 3 Last Resort",
    equation: "$$y(x^2y^2-1)dx+x(x^2y^2+1)dy=0$$",
    steps: [
      {
        title: "Prep",
        body: "$M=x^2y^3-y$ and $N=x^3y^2+x$."
      },
      {
        title: "Exactness Test",
        body: "$M_y=3x^2y^2-1$ and $N_x=3x^2y^2+1$. They are not equal."
      },
      {
        title: "Use $x^my^n$",
        body: "$\\frac{Mn}{y}-\\frac{Nm}{x}=N_x-M_y$ becomes $(x^2y^2-1)n-(x^2y^2+1)m=2$."
      },
      {
        title: "Match Coefficients",
        body: "The $x^2y^2$ group gives $n-m=0$. The constant group gives $-n-m=2$."
      },
      {
        title: "Multiplier",
        body: "$n=-1$ and $m=-1$, so $\\phi=x^{-1}y^{-1}=\\frac{1}{xy}$."
      }
    ]
  },
  {
    id: "ex4",
    title: "Already Exact",
    equation: "$$(2xy+3)dx+(x^2+4y)dy=0$$",
    steps: [
      {
        title: "Identify",
        body: "$M=2xy+3$ and $N=x^2+4y$."
      },
      {
        title: "Derivatives",
        body: "$M_y=2x$ and $N_x=2x$."
      },
      {
        title: "Decision",
        body: "Since $M_y=N_x$, the equation is already exact. No integrating factor is needed."
      }
    ]
  }
];

const questionBank = [
  {
    level: 1,
    type: "fields",
    title: "Find M and N",
    equation: "$$(5x^2y+7)dx+(3xy^2-4x)dy=0$$",
    prompt: "Write the chunk beside dx as M and the chunk beside dy as N.",
    fields: [
      { key: "M", label: "M =", answer: ["5x^2y+7", "7+5x^2y"] },
      { key: "N", label: "N =", answer: ["3xy^2-4x"] }
    ],
    hint: "Do not differentiate yet. Just copy what is beside each tag.",
    solution: "$M=5x^2y+7$ and $N=3xy^2-4x$."
  },
  {
    level: 1,
    type: "fields",
    title: "Backwards Trap",
    equation: "$$(y^2+1)dy+(2xy)dx=0$$",
    prompt: "The dy chunk appears first. Still, M is the chunk beside dx.",
    fields: [
      { key: "M", label: "M =", answer: ["2xy"] },
      { key: "N", label: "N =", answer: ["y^2+1", "1+y^2"] }
    ],
    hint: "Rewrite mentally: $(2xy)dx+(y^2+1)dy=0$.",
    solution: "$M=2xy$ and $N=y^2+1$."
  },
  {
    level: 1,
    type: "fields",
    title: "Move to One Side",
    equation: "$$(x+y)dy=3x^2dx$$",
    prompt: "Rewrite as Mdx + Ndy = 0, then identify M and N.",
    fields: [
      { key: "M", label: "M =", answer: ["-3x^2"] },
      { key: "N", label: "N =", answer: ["x+y", "y+x"] }
    ],
    hint: "Move $3x^2dx$ to the left: $-3x^2dx+(x+y)dy=0$.",
    solution: "$M=-3x^2$ and $N=x+y$."
  },
  {
    level: 1,
    type: "fields",
    title: "Another M/N Identification",
    equation: "$$4xydx=-(x^2+2)dy$$",
    prompt: "Put everything on the left first.",
    fields: [
      { key: "M", label: "M =", answer: ["4xy"] },
      { key: "N", label: "N =", answer: ["x^2+2", "2+x^2"] }
    ],
    hint: "Add $(x^2+2)dy$ to the left side.",
    solution: "$4xydx+(x^2+2)dy=0$, so $M=4xy$ and $N=x^2+2$."
  },

  {
    level: 2,
    type: "fields",
    title: "Exactness Test",
    equation: "$$(2xy+3)dx+(x^2+4y)dy=0$$",
    prompt: "Find $M_y$ and $N_x$.",
    fields: [
      { key: "My", label: "M_y =", answer: ["2x"] },
      { key: "Nx", label: "N_x =", answer: ["2x"] }
    ],
    hint: "Derivative of $2xy$ with respect to y is $2x$. Derivative of $x^2$ with respect to x is $2x$.",
    solution: "$M_y=2x$ and $N_x=2x$. They match."
  },
  {
    level: 2,
    type: "choice",
    title: "Exact or Non-Exact?",
    equation: "$$(3xy+y^2)dx+(x^2+xy)dy=0$$",
    prompt: "$M_y=3x+2y$ and $N_x=2x+y$. What is the result?",
    choices: ["Exact", "Non-exact", "Impossible to tell", "Already solved"],
    answer: "Non-exact",
    hint: "Compare term by term. Does $3x+2y$ equal $2x+y$?",
    solution: "It is non-exact because $3x+2y \\neq 2x+y$."
  },
  {
    level: 2,
    type: "choice",
    title: "Fast Exactness Check",
    equation: "$$(6xy+2y)dx+(3x^2+2x+5y^4)dy=0$$",
    prompt: "Decide if it is exact.",
    choices: ["Exact", "Non-exact"],
    answer: "Exact",
    hint: "$M_y=6x+2$ and $N_x=6x+2$.",
    solution: "$M_y=6x+2$ and $N_x=6x+2$, so it is exact."
  },
  {
    level: 2,
    type: "fields",
    title: "Derivative Drill",
    equation: "$$(x^2y^3+4x)dx+(3xy^2+7)dy=0$$",
    prompt: "Find $M_y$ and $N_x$.",
    fields: [
      { key: "My", label: "M_y =", answer: ["3x^2y^2"] },
      { key: "Nx", label: "N_x =", answer: ["3y^2"] }
    ],
    hint: "For $M_y$, $x^2$ is constant. For $N_x$, $3y^2$ is the coefficient of x.",
    solution: "$M_y=3x^2y^2$ and $N_x=3y^2$."
  },

  {
    level: 3,
    type: "fields",
    title: "Find f(x)",
    equation: "$$(3xy+y^2)dx+(x^2+xy)dy=0$$",
    prompt: "Use Formula 1: $\\frac{1}{N}(M_y-N_x)$. What is $f(x)$ after simplifying?",
    fields: [
      { key: "fx", label: "f(x) =", answer: ["1/x", "x^-1"] }
    ],
    hint: "$(3x+2y)-(2x+y)=x+y$. Also $N=x^2+xy=x(x+y)$.",
    solution: "$\\frac{x+y}{x(x+y)}=\\frac{1}{x}$."
  },
  {
    level: 3,
    type: "fields",
    title: "X-Fixer Multiplier",
    equation: "$$f(x)=\\frac{2}{x}$$",
    prompt: "Find $\\phi=e^{\\int f(x)dx}$.",
    fields: [
      { key: "phi", label: "phi =", answer: ["x^2"] }
    ],
    hint: "$\\int 2/x\\,dx=2\\ln x$ and $e^{2\\ln x}=x^2$.",
    solution: "$\\phi=x^2$."
  },
  {
    level: 3,
    type: "choice",
    title: "Does Formula 1 Work?",
    equation: "$$\\frac{1}{N}(M_y-N_x)=\\frac{3}{x}$$",
    prompt: "Formula 1 gives only x. What should you do?",
    choices: ["Use it as f(x)", "Reject it", "Use Formula 3 immediately", "It is already exact"],
    answer: "Use it as f(x)",
    hint: "Formula 1 works when the simplified result has only x.",
    solution: "Use it as $f(x)$, then compute $\\phi=e^{\\int f(x)dx}$."
  },
  {
    level: 3,
    type: "fields",
    title: "Multiplier Drill",
    equation: "$$f(x)=\\frac{4}{x}$$",
    prompt: "Find the integrating factor.",
    fields: [
      { key: "phi", label: "phi =", answer: ["x^4"] }
    ],
    hint: "$e^{\\int 4/x dx}=e^{4\\ln x}$.",
    solution: "$\\phi=x^4$."
  },

  {
    level: 4,
    type: "fields",
    title: "Find g(y)",
    equation: "$$y(x+y+1)dx+x(x+3y+2)dy=0$$",
    prompt: "Formula 2 simplifies to what?",
    fields: [
      { key: "gy", label: "g(y) =", answer: ["1/y", "y^-1"] }
    ],
    hint: "After subtraction, the top becomes $x+y+1$ and $M=y(x+y+1)$.",
    solution: "$\\frac{1}{M}(N_x-M_y)=\\frac{x+y+1}{y(x+y+1)}=\\frac{1}{y}$."
  },
  {
    level: 4,
    type: "fields",
    title: "Y-Fixer Multiplier",
    equation: "$$g(y)=\\frac{3}{y}$$",
    prompt: "Find $\\phi=e^{\\int g(y)dy}$.",
    fields: [
      { key: "phi", label: "phi =", answer: ["y^3"] }
    ],
    hint: "$\\int 3/y\\,dy=3\\ln y$.",
    solution: "$\\phi=y^3$."
  },
  {
    level: 4,
    type: "choice",
    title: "Formula 2 Decision",
    equation: "$$\\frac{1}{M}(N_x-M_y)=\\frac{2}{y}$$",
    prompt: "Formula 2 gives only y. What does this mean?",
    choices: ["Formula 2 works", "Formula 2 fails", "The equation is exact", "Use x^my^n only"],
    answer: "Formula 2 works",
    hint: "Formula 2 wants only y.",
    solution: "Formula 2 works, so $g(y)=2/y$ and $\\phi=y^2$."
  },
  {
    level: 4,
    type: "fields",
    title: "Another Y Multiplier",
    equation: "$$g(y)=\\frac{5}{y}$$",
    prompt: "Find the integrating factor.",
    fields: [
      { key: "phi", label: "phi =", answer: ["y^5"] }
    ],
    hint: "$e^{5\\ln y}=y^5$.",
    solution: "$\\phi=y^5$."
  },

  {
    level: 5,
    type: "fields",
    title: "Power Multiplier Result",
    equation: "$$m=-1,\\quad n=-1$$",
    prompt: "If $\\phi=x^my^n$, what is the multiplier?",
    fields: [
      { key: "phi", label: "phi =", answer: ["x^-1y^-1", "1/xy", "1/(xy)", "x^-1*y^-1"] }
    ],
    hint: "$x^{-1}y^{-1}=1/(xy)$.",
    solution: "$\\phi=x^{-1}y^{-1}=\\frac{1}{xy}$."
  },
  {
    level: 5,
    type: "fields",
    title: "Coefficient Matching",
    equation: "$$n-m=0,\\quad -n-m=2$$",
    prompt: "Solve for m and n.",
    fields: [
      { key: "m", label: "m =", answer: ["-1"] },
      { key: "n", label: "n =", answer: ["-1"] }
    ],
    hint: "$n=m$. Substitute into $-n-m=2$.",
    solution: "$-n-n=2$, so $n=-1$ and $m=-1$."
  },
  {
    level: 5,
    type: "fields",
    title: "Another Power Multiplier",
    equation: "$$m=2,\\quad n=-3$$",
    prompt: "Write $\\phi=x^my^n$.",
    fields: [
      { key: "phi", label: "phi =", answer: ["x^2y^-3", "x^2/y^3", "x^2*y^-3"] }
    ],
    hint: "Positive exponent stays on top. Negative exponent goes to denominator.",
    solution: "$\\phi=x^2y^{-3}=\\frac{x^2}{y^3}$."
  },

  {
    level: 6,
    type: "choice",
    title: "Mixed Decision",
    equation: "$$(2xy+3)dx+(x^2+4y)dy=0$$",
    prompt: "What is the first correct conclusion?",
    choices: ["Already exact", "Use Formula 1", "Use Formula 2", "Use Formula 3"],
    answer: "Already exact",
    hint: "$M_y=2x$ and $N_x=2x$.",
    solution: "It is already exact because $M_y=N_x$."
  },
  {
    level: 6,
    type: "choice",
    title: "Mixed Fixer Choice",
    equation: "$$\\frac{1}{N}(M_y-N_x)=\\frac{1}{x}$$",
    prompt: "What is the multiplier?",
    choices: ["x", "y", "x^2", "1/x"],
    answer: "x",
    hint: "$e^{\\int 1/x dx}=e^{\\ln x}$.",
    solution: "$\\phi=x$."
  },
  {
    level: 6,
    type: "choice",
    title: "Mixed Y-Fixer",
    equation: "$$\\frac{1}{M}(N_x-M_y)=\\frac{2}{y}$$",
    prompt: "What is the multiplier?",
    choices: ["y^2", "x^2", "2y", "1/y^2"],
    answer: "y^2",
    hint: "$e^{\\int 2/y dy}=e^{2\\ln y}$.",
    solution: "$\\phi=y^2$."
  }
];


const microExplanations = {
  factoring: {
    title: "Factoring means finding the common chunk",
    body: `
      <div class="simple-box">
        <strong>Simple idea:</strong> factoring is the reverse of distribution.
        You are looking for something that appears in every term.
      </div>
      <div class="math-line">$$2x+4y = 2(x+2y)$$</div>
      <ul>
        <li>Both terms, $2x$ and $4y$, can be divided by $2$.</li>
        <li>So we pull out $2$.</li>
        <li>What remains inside is $x+2y$.</li>
      </ul>
      <div class="math-line">$$x^2+2xy=x(x+2y)$$</div>
      <ul>
        <li>Both terms, $x^2$ and $2xy$, have an $x$.</li>
        <li>So we pull out $x$.</li>
        <li>What remains inside is $x+2y$.</li>
      </ul>
    `
  },
  canceling: {
    title: "Canceling only works for common factors",
    body: `
      <div class="simple-box">
        <strong>Important rule:</strong> you can cancel matching chunks only when they are multiplied, not just added.
      </div>
      <div class="math-line">$$\\frac{2(x+2y)}{x(x+2y)} = \\frac{2}{x}$$</div>
      <ul>
        <li>The top has the chunk $(x+2y)$.</li>
        <li>The bottom also has the chunk $(x+2y)$.</li>
        <li>Because both chunks are being multiplied, they can cancel.</li>
      </ul>
      <div class="simple-box">
        Think of it like: top and bottom both have the same removable wrapper.
      </div>
    `
  },
  negative: {
    title: "Negative sign before parentheses changes every sign",
    body: `
      <div class="simple-box">
        <strong>Rule:</strong> a minus before parentheses means multiply every term inside by $-1$.
      </div>
      <div class="math-line">$$(4x+6y)-(2x+2y)$$</div>
      <div class="math-line">$$=4x+6y-2x-2y$$</div>
      <ul>
        <li>$+2x$ becomes $-2x$.</li>
        <li>$+2y$ becomes $-2y$.</li>
        <li>Then combine like terms.</li>
      </ul>
      <div class="math-line">$$4x-2x=2x,\\quad 6y-2y=4y$$</div>
    `
  },
  constant: {
    title: "Treat as constant means pretend it is a number",
    body: `
      <div class="simple-box">
        When finding $M_y$, only $y$ behaves like the variable. Every $x$ acts like a regular number.
      </div>
      <div class="math-line">$$\\frac{\\partial}{\\partial y}(4xy+3y^2-x)=4x+6y$$</div>
      <ul>
        <li>$4xy$ becomes $4x$ because $4x$ is just the coefficient of $y$.</li>
        <li>$3y^2$ becomes $6y$.</li>
        <li>$-x$ becomes $0$ because it has no $y$.</li>
      </ul>
    `
  },
  formula1: {
    title: "Why Formula 1 gives f(x)",
    body: `
      <div class="simple-box">
        Formula 1 is checking whether one multiplier that depends only on $x$ can fix the equation.
      </div>
      <div class="math-line">$$\\frac{1}{N}(M_y-N_x)=f(x)$$</div>
      <ul>
        <li>If the simplified answer has only $x$, Formula 1 works.</li>
        <li>If any $y$ remains, Formula 1 fails.</li>
        <li>When it works, use $\\phi=e^{\\int f(x)dx}$.</li>
      </ul>
    `
  },
  multiplier: {
    title: "The multiplier is the fixer",
    body: `
      <div class="simple-box">
        A non-exact equation is like a broken lock. The integrating factor is the key that makes it exact.
      </div>
      <div class="math-line">$$\\phi=e^{\\int f(x)dx}$$</div>
      <ul>
        <li>Find $f(x)$ or $g(y)$ first.</li>
        <li>Integrate it.</li>
        <li>Put it as the exponent of $e$.</li>
        <li>Multiply the whole original equation by $\\phi$.</li>
      </ul>
    `
  },
  example_2_over_x: {
    title: "How did it become 2/x?",
    body: `
      <div class="simple-box">
        The key move is not calculus. It is algebra: simplify, factor, then cancel.
      </div>
      <div class="math-line">$$\\frac{(4x+6y)-(2x+2y)}{x^2+2xy}$$</div>
      <div class="simple-box">
        First, distribute the negative sign.
      </div>
      <div class="math-line">$$(4x+6y)-(2x+2y)=4x+6y-2x-2y$$</div>
      <div class="math-line">$$=2x+4y$$</div>
      <div class="simple-box">
        Now factor the top and bottom.
      </div>
      <div class="math-line">$$2x+4y=2(x+2y)$$</div>
      <div class="math-line">$$x^2+2xy=x(x+2y)$$</div>
      <div class="simple-box">
        Now both top and bottom have the same chunk $(x+2y)$, so that chunk cancels.
      </div>
      <div class="math-line">$$\\frac{2(x+2y)}{x(x+2y)}=\\frac{2}{x}$$</div>
    `
  }
};

const state = {
  selectedLevel: 1,
  xp: 0,
  solved: 0,
  streak: 0,
  hints: 0,
  currentQuestion: null,
  selectedChoice: null,
  exampleIndex: 0,
  visibleSteps: 0,
  unlocked: 1
};

const saved = JSON.parse(localStorage.getItem("deGroundZeroProgress") || "{}");
Object.assign(state, saved);

const $ = (selector) => document.querySelector(selector);

function saveState() {
  localStorage.setItem("deGroundZeroProgress", JSON.stringify({
    xp: state.xp,
    solved: state.solved,
    streak: state.streak,
    hints: state.hints,
    unlocked: state.unlocked,
    selectedLevel: state.selectedLevel
  }));
}

function typeset() {
  if (window.MathJax?.typesetPromise) {
    window.MathJax.typesetPromise().catch(() => {});
  }
}

function normalize(value) {
  return String(value)
    .toLowerCase()
    .replaceAll(" ", "")
    .replaceAll("\\", "")
    .replaceAll("{", "")
    .replaceAll("}", "")
    .replaceAll("·", "*")
    .replaceAll("−", "-")
    .replaceAll("²", "^2")
    .replaceAll("³", "^3")
    .replaceAll("φ", "phi");
}

function isAnswerCorrect(input, expected) {
  const clean = normalize(input);
  return expected.some(ans => normalize(ans) === clean);
}

function rankFromXP(xp) {
  if (xp >= 500) return "Exact Equation Hunter";
  if (xp >= 320) return "Integrating Factor Pro";
  if (xp >= 180) return "Pattern Recognizer";
  if (xp >= 80) return "Derivative Scout";
  return "Rookie Solver";
}

function updateHUD() {
  $("#xpLabel").textContent = state.xp;
  $("#rankLabel").textContent = rankFromXP(state.xp);
  $("#solvedLabel").textContent = state.solved;
  $("#streakLabel").textContent = state.streak;
  $("#hintLabel").textContent = state.hints;
  const progress = Math.min(100, Math.round((state.unlocked / levels.length) * 100));
  $("#courseProgress").style.width = `${progress}%`;
  saveState();
}

function renderLevels() {
  const grid = $("#levelGrid");
  grid.innerHTML = levels.map(level => {
    const locked = level.id > state.unlocked;
    const active = level.id === state.selectedLevel;
    return `
      <article class="level-card ${locked ? "locked" : ""} ${active ? "active" : ""}">
        <div class="level-number">${locked ? "🔒" : level.id}</div>
        <h3>${level.title}</h3>
        <p>${level.short}</p>
        <p><strong>Reward:</strong> ${level.xp} XP</p>
        <button class="${active ? "secondary-btn" : "primary-btn"} small" data-level="${level.id}" ${locked ? "disabled" : ""}>
          ${active ? "Selected" : "Open Level"}
        </button>
      </article>
    `;
  }).join("");

  grid.querySelectorAll("button[data-level]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.selectedLevel = Number(btn.dataset.level);
      renderLevels();
      renderLesson();
      populateLevelSelect();
      pickQuestion();
      updateHUD();
    });
  });
}

function renderLesson() {
  const level = levels.find(item => item.id === state.selectedLevel);
  $("#lessonTitle").textContent = `Level ${level.id}: ${level.title}`;
  $("#lessonContent").innerHTML = level.lesson.map(item => `
    <div class="info-card ${item.type || ""}">${item.html}</div>
  `).join("");
  typeset();
}


function inferExplainTopic(title, body) {
  const text = `${title} ${body}`.toLowerCase();
  if (text.includes("2}{x") || text.includes("2/x") || text.includes("x+2y")) return "example_2_over_x";
  if (text.includes("distribute") || text.includes("prep")) return "negative";
  if (text.includes("formula 1") || text.includes("x-check")) return "formula1";
  if (text.includes("multiplier") || text.includes("phi") || text.includes("\\phi")) return "multiplier";
  if (text.includes("derivative") || text.includes("exactness")) return "constant";
  return "factoring";
}

function renderExamples() {
  const tabs = $("#exampleTabs");
  tabs.innerHTML = examples.map((ex, index) => `
    <button class="tab-btn ${index === state.exampleIndex ? "active" : ""}" data-index="${index}">
      ${ex.title}
    </button>
  `).join("");

  tabs.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      state.exampleIndex = Number(btn.dataset.index);
      state.visibleSteps = 0;
      renderExamples();
    });
  });

  const ex = examples[state.exampleIndex];
  const visible = ex.steps.slice(0, state.visibleSteps);
  $("#exampleViewer").innerHTML = `
    <div class="example-header">
      <span class="tag">${ex.title}</span>
      <div class="example-equation">${ex.equation}</div>
    </div>

    <div class="step-list">
      ${visible.map((step, i) => `
        <div class="step-card">
          <h4>Step ${i + 1}: ${step.title}</h4>
          <p>${step.body}</p>
          <button class="explain-step-btn" data-step-explain="${step.explain || inferExplainTopic(step.title, step.body)}">Explain this small rule</button>
        </div>
      `).join("")}
    </div>

    <div class="button-row">
      <button id="nextExampleStep" class="primary-btn">
        ${state.visibleSteps >= ex.steps.length ? "Restart Example" : "Show Next Step"}
      </button>
    </div>
  `;

  $("#nextExampleStep").addEventListener("click", () => {
    if (state.visibleSteps >= ex.steps.length) {
      state.visibleSteps = 0;
    } else {
      state.visibleSteps += 1;
    }
    renderExamples();
  });

  $("#exampleViewer").querySelectorAll("[data-step-explain]").forEach(btn => {
    btn.addEventListener("click", () => showExplanation(btn.dataset.stepExplain));
  });

  typeset();
}

function populateLevelSelect() {
  const select = $("#levelSelect");
  select.innerHTML = levels
    .filter(level => level.id <= state.unlocked)
    .map(level => `<option value="${level.id}" ${level.id === state.selectedLevel ? "selected" : ""}>Level ${level.id}: ${level.title}</option>`)
    .join("");
}

function questionsForSelectedLevel() {
  let pool = questionBank.filter(q => q.level === state.selectedLevel);
  if (state.selectedLevel === 6) {
    pool = questionBank;
  }
  return pool;
}

function pickQuestion() {
  const pool = questionsForSelectedLevel();
  const question = pool[Math.floor(Math.random() * pool.length)];
  state.currentQuestion = question;
  state.selectedChoice = null;
  renderQuestion();
}

function renderQuestion() {
  const q = state.currentQuestion;
  if (!q) return;

  $("#practiceLevelTag").textContent = `Level ${state.selectedLevel}`;
  $("#questionCounter").textContent = `${questionsForSelectedLevel().length} questions in this pool`;
  $("#questionTitle").textContent = q.title;
  $("#questionEquation").innerHTML = q.equation;
  $("#questionPrompt").innerHTML = q.prompt;

  const answerArea = $("#answerArea");
  if (q.type === "fields") {
    answerArea.innerHTML = `
      <div class="answer-grid">
        ${q.fields.map(field => `
          <div class="answer-field">
            <label for="field-${field.key}">${field.label}</label>
            <input id="field-${field.key}" class="text-input" autocomplete="off" placeholder="Type your answer" />
          </div>
        `).join("")}
      </div>
    `;
  }

  if (q.type === "choice") {
    answerArea.innerHTML = `
      <div class="choice-grid">
        ${q.choices.map(choice => `
          <button class="choice-card" data-choice="${choice}">${choice}</button>
        `).join("")}
      </div>
    `;

    answerArea.querySelectorAll(".choice-card").forEach(btn => {
      btn.addEventListener("click", () => {
        state.selectedChoice = btn.dataset.choice;
        answerArea.querySelectorAll(".choice-card").forEach(item => item.classList.remove("selected"));
        btn.classList.add("selected");
      });
    });
  }

  $("#feedbackBox").className = "feedback-box hidden";
  $("#feedbackBox").innerHTML = "";
  typeset();
}

function unlockNextLevel() {
  const oldUnlocked = state.unlocked;
  if (state.selectedLevel === state.unlocked && state.unlocked < levels.length) {
    state.unlocked += 1;
  }
  return state.unlocked > oldUnlocked;
}

function checkAnswer() {
  const q = state.currentQuestion;
  let correct = false;
  let details = "";

  if (q.type === "fields") {
    const results = q.fields.map(field => {
      const input = $(`#field-${field.key}`).value;
      const ok = isAnswerCorrect(input, field.answer);
      return { field, input, ok };
    });
    correct = results.every(result => result.ok);
    details = results.map(result => `
      <div>${result.ok ? '<span class="correct-mark">✓</span>' : '<span class="wrong-mark">✗</span>'}
      ${result.field.label} <code>${result.input || "(blank)"}</code></div>
    `).join("");
  }

  if (q.type === "choice") {
    correct = normalize(state.selectedChoice) === normalize(q.answer);
    details = state.selectedChoice
      ? `You chose <code>${state.selectedChoice}</code>.`
      : "Choose one option first.";
  }

  const box = $("#feedbackBox");
  box.classList.remove("hidden");

  if (correct) {
    const level = levels.find(item => item.id === state.selectedLevel);
    const gained = level?.xp || 20;
    const didUnlock = unlockNextLevel();
    state.xp += gained;
    state.solved += 1;
    state.streak += 1;

    box.className = "feedback-box success";
    box.innerHTML = `
      <strong>Correct. +${gained} XP ${didUnlock ? "• New level unlocked!" : ""}</strong>
      <div>${details}</div>
      <p>${q.solution}</p>
    `;
    updateHUD();
    renderLevels();
    populateLevelSelect();
  } else {
    state.streak = 0;
    box.className = "feedback-box error";
    box.innerHTML = `
      <strong>Not yet. Check the structure again.</strong>
      <div>${details}</div>
      <p>Use the hint if you are stuck.</p>
    `;
    updateHUD();
  }

  typeset();
}

function showHint() {
  const q = state.currentQuestion;
  state.hints += 1;
  state.streak = 0;
  const box = $("#feedbackBox");
  box.className = "feedback-box hint";
  box.classList.remove("hidden");
  box.innerHTML = `<strong>Hint:</strong> ${q.hint}`;
  updateHUD();
  typeset();
}

function showSolution() {
  const q = state.currentQuestion;
  state.streak = 0;
  const box = $("#feedbackBox");
  box.className = "feedback-box solution";
  box.classList.remove("hidden");
  box.innerHTML = `<strong>Solution:</strong> ${q.solution}`;
  updateHUD();
  typeset();
}

function startBossFight() {
  state.selectedLevel = 6;
  if (state.unlocked < 6) {
    state.unlocked = 6;
  }
  renderLevels();
  renderLesson();
  populateLevelSelect();
  pickQuestion();
  document.querySelector("#practice").scrollIntoView({ behavior: "smooth", block: "start" });
  updateHUD();
}

function resetProgress() {
  const sure = confirm("Reset all XP, streak, and unlocked levels?");
  if (!sure) return;
  localStorage.removeItem("deGroundZeroProgress");
  state.xp = 0;
  state.solved = 0;
  state.streak = 0;
  state.hints = 0;
  state.unlocked = 1;
  state.selectedLevel = 1;
  renderLevels();
  renderLesson();
  renderExamples();
  populateLevelSelect();
  pickQuestion();
  updateHUD();
}


function showExplanation(topic) {
  const data = microExplanations[topic];
  if (!data) return;

  const modal = $("#explainModal");
  $("#explainTitle").textContent = data.title;
  $("#explainBody").innerHTML = data.body;
  modal.classList.remove("hidden");
  typeset();
}

function closeExplanation() {
  $("#explainModal").classList.add("hidden");
}

function explainCurrentQuestionSlowly() {
  const q = state.currentQuestion;
  if (!q) return;

  let body = `
    <div class="simple-box">
      <strong>Slow check:</strong> Do not try to jump to the final answer. Use the mechanical path.
    </div>
    <div class="math-line">${q.equation}</div>
    <ul>
      <li><strong>First:</strong> identify what the question is asking.</li>
      <li><strong>Second:</strong> if there is $dx$ and $dy$, find the chunks beside them.</li>
      <li><strong>Third:</strong> if derivatives appear, remember: $M_y$ treats $x$ as constant, and $N_x$ treats $y$ as constant.</li>
      <li><strong>Fourth:</strong> simplify one small algebra move at a time.</li>
    </ul>
    <div class="simple-box">
      <strong>Hint for this exact question:</strong> ${q.hint}
    </div>
  `;

  $("#explainTitle").textContent = "Explain this question slowly";
  $("#explainBody").innerHTML = body;
  $("#explainModal").classList.remove("hidden");
  typeset();
}

function init() {
  $("#levelSelect").addEventListener("change", (event) => {
    state.selectedLevel = Number(event.target.value);
    renderLevels();
    renderLesson();
    pickQuestion();
    updateHUD();
  });

  $("#newQuestionBtn").addEventListener("click", pickQuestion);
  $("#checkAnswerBtn").addEventListener("click", checkAnswer);
  $("#hintBtn").addEventListener("click", showHint);
  $("#explainSlowBtn").addEventListener("click", explainCurrentQuestionSlowly);
  $("#solutionBtn").addEventListener("click", showSolution);
  $("#bossBtn").addEventListener("click", startBossFight);
  $("#resetBtn").addEventListener("click", resetProgress);

  document.querySelectorAll("[data-explain]").forEach(btn => {
    btn.addEventListener("click", () => showExplanation(btn.dataset.explain));
  });

  document.querySelectorAll("[data-close-explain]").forEach(btn => {
    btn.addEventListener("click", closeExplanation);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeExplanation();
  });

  renderLevels();
  renderLesson();
  renderExamples();
  populateLevelSelect();
  pickQuestion();
  updateHUD();
  typeset();
}

document.addEventListener("DOMContentLoaded", init);
