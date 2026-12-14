// Run with Node.js and copy the printed prompt into Claude.
const prompt = String.raw`You are an expert image-processing lecturer and presentation designer. Create a polished PowerPoint presentation for my 5-10 minute oral exam on:

Topic 6: Optimisation - constrained optimisation

PURPOSE
Help me explain constrained optimisation, box constraints and simple equality/inequality ideas, compare methods that handle constraints, and connect the concepts to fitting a physically meaningful Gaussian thermal-defect model. Keep slides visual and uncluttered, with complete first-person speaker notes.

AUDIENCE AND TIMING
- Aim for 7-8 slides and 6-8 minutes.
- Audience knows optimisation fundamentals and basic image processing.
- Include opening, progression, takeaway and likely exam questions.

CONTENT TO COVER

1. Constrained optimisation
- A constrained problem is minimize f(p) subject to parameter restrictions.
- An unconstrained minimizer may be physically invalid or outside the image. Constraints keep solutions meaningful.
- Distinguish objective f(p) from constraints. The objective says what to minimize; constraints say where feasible parameter vectors are allowed.

2. Box constraints
- Box constraints are independent bounds l_j <= p_j <= u_j.
- Project, or bounded methods may keep each parameter within bounds.
- In the thermography model, p=(x0,y0,sigma,A):
  - 0 <= x0 < W
  - 0 <= y0 < H
  - 1 <= sigma <= min(H,W)/3
  - 0 <= A <= 2 max(I)
- These are simple box constraints and prevent a centre outside the image or negative amplitude under the stated model.

3. Feasible region and visualisation
- In 2D, box constraints define a rectangle. Equality constraints may define curves or lower-dimensional sets; inequality constraints are satisfied-side regions.
- A constrained minimum can occur:
  - in the interior, where constraints are inactive,
  - on a bound, where a constraint is active,
  - at a corner or intersection of constraints.
- State that an active constraint affects the local solution, while an inactive constraint does not restrict that solution.

4. Equality and inequality constraints at a high level
- Equality constraint g(p)=0 means the solution must lie on a specified set.
- Inequality constraint h(p)<=0 means the solution must lie on or inside the feasible region.
- Explain Lagrange multipliers conceptually: at an interior constrained optimum, moving along the feasible directions cannot reduce the objective. The objective gradient is balanced by constraint-gradient terms.
- Do not require a full KKT derivation unless the oral exam explicitly asks. State that KKT conditions generalize this principle to inequalities.

5. Handling constraints
- Simple projection: if an update leaves the bounds, move it back to the nearest feasible bound. This is direct but not a complete strategy for all constraint types.
- Penalty functions: add a cost for constraint violation. Strong penalties reduce violations but can create numerical conditioning problems.
- Bounded/natively constrained methods:
  - L-BFGS-B for bound constraints,
  - SLSQP for box bounds and more general nonlinear constraints.
- Avoid claiming one method always dominates.

6. Thermography objective and optimisation
- Use the same Gaussian model G=A exp(-((x-x0)^2+(y-y0)^2)/(2sigma^2)).
- Use the same objective, measured/synthetic data and bounds for Nelder-Mead, PSO and a gradient-based method.
- Nelder-Mead in SciPy can be used with bounds; PSO should search only feasible particles or handle out-of-bound values; SLSQP accepts bounds directly.
- Bounds change the result set and must be reported together with the fitted parameters.
- Compare residual/model plots, objective value, parameter estimates and repeatability.

7. Interpreting constrained results
- A solution at a bound may indicate a truly constrained optimum, poor starting data, missing degrees of freedom or inadequate bounds.
- Widening or moving bounds can change the solution, so bounds should be physically justified rather than used to force a preferred answer.
- Constraints do not guarantee correctness or global optimality.
- Preserve qualitative project limitations: no validated fit values or numerical performance claims are supplied.

SUGGESTED SLIDE FLOW
1. Title and question: why can't the best unconstrained fit be allowed to leave physical bounds?
2. Objective versus constraints.
3. Feasible region: 2D box and active/inactive boundaries.
4. Equality/inequality constraints and KKT intuition.
5. How algorithms enforce constraints: projection, penalties, native bounded methods.
6. Thermography Gaussian model and bound table.
7. Active bounds and interpretation of a constrained fit.
8. Take-away and exam questions.

VISUAL AND DESIGN REQUIREMENTS
- Use a 2D feasible rectangle, an objective contour crossing a boundary, and a simple parameter-bounds table.
- Restrained accent color, strong contrast and consistent alignment.
- No fabricated fitted parameters or residual plots.
- Define symbols and distinguish W/H image width/height.

SPEAKER NOTES
- Natural first-person notes for every slide, approximate times and transitions.
- Include concise answers:
  1. What is the difference between the objective and a constraint?
  2. What makes a constraint active?
  3. How do box constraints differ from equality constraints?
  4. How can a penalty method handle constraints?
  5. Why is SLSQP useful for this project?
  6. What does an optimum at sigma or amplitude bound mean?
  7. Why should bounds be physically justified?

REFERENCES
- Cite Week 6 optimisation exercises and the final thermographic project notebook, especially the bounded Gaussian model and SLSQP/L-BFGS-B discussion.
- Dataset reference: J. Lecompagnon, A. Sarhadi, R. Albuquerque, and M. A. Eder, “Thermographic Reference Dataset: Experimentally simulated Gaussian-shaped internal defects in GFRP,” Zenodo, 2025, DOI: 10.5281/zenodo.17378682.

DELIVERABLE
Create an editable PowerPoint (.pptx) with speaker notes, a short slide outline and limitations. Do not invent optimisation results or claim to have run or validated the project.`;

process.stdout.write(prompt);
