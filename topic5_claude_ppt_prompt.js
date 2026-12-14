// Run with Node.js and copy the printed prompt into Claude.
const prompt = String.raw`You are an expert image-processing lecturer and presentation designer. Create a polished PowerPoint presentation for my 5-10 minute oral exam on:

Topic 5: Optimisation - gradient-based optimisation

PURPOSE
Help me explain gradients and Hessians, stationary-point classification, gradient descent and a practical numerical gradient-based optimiser, while linking the method to Gaussian thermal-defect fitting. Keep slides visual and uncluttered, with complete natural speaker notes.

AUDIENCE AND TIMING
- Aim for 7-8 slides and 6-8 minutes.
- Audience has basic calculus and image-processing knowledge.
- Include opening, logical progression, takeaway and likely exam questions.

CONTENT TO COVER

1. Objective functions and gradients
- An objective f(p) assigns a scalar cost to parameter vector p.
- The gradient grad f(p) is the vector of partial derivatives. It points uphill locally; negative gradient points in the steepest local descent direction.
- In least squares, r_i(p)=model_i(p)-observation_i and f(p)=sum_i r_i^2, subject to any chosen scaling or bounds.
- In the thermography project, p=(x0,y0,sigma,A).

2. Derivatives and stationary points
- A stationary point satisfies grad f(p)=0.
- In 1D, f'(x)=0 identifies a stationary point, and the second derivative may classify local minima, maxima or a saddle-like/inconclusive case.
- In 2D, the Hessian H contains second derivatives. Eigenvalues or the Hessian at the stationary point can classify a critical point: positive definite for a strict local minimum, negative definite for a local maximum, and mixed eigenvalues for a saddle.
- Explain that grad f=0 does not by itself prove a global minimum.

3. Gradient descent
- Update p_(k+1)=p_k-alpha grad f(p_k), where alpha is a step size or learning rate.
- A very small alpha converges slowly; a very large alpha can overshoot or diverge.
- Direction and step length both matter. Parameter scaling can make convergence slow or ill-conditioned.
- Stopping can use gradient norm, objective change, parameter change or a maximum iteration count.

4. Numerical gradients
- Central differences estimate a partial derivative at p_j as [f(p+h e_j)-f(p-h e_j)]/(2h).
- Step h must balance truncation error and floating-point noise. A gradient estimated numerically is an approximation.
- Modern and library optimisers may calculate or estimate derivatives differently; do not assume a specific finite-difference formula unless stated.

5. Better gradient-based methods
- Gradient descent is a simple first-order method.
- SLSQP and L-BFGS-B are available examples in the project context. SLSQP supports constraints; L-BFGS-B is a bounded quasi-Newton method that approximates curvature and is typically more efficient than simple steepest descent.
- State only high-level distinctions; do not claim SLSQP or L-BFGS-B is always fastest.
- Quasi-Newton methods build or approximate second-order curvature information from gradients, unlike basic gradient descent.

6. Hessian and convergence interpretation
- A Hessian describes local curvature. Large curvature needs careful step selection; poorly scaled parameters can cause slow or unstable progress.
- The Hessian is not always known explicitly in nonlinear image fitting. Library methods may approximate it.
- Repeat/restart is useful for nonlinear local minima. A gradient-based method may converge to different local solutions for different starts.

7. Thermography project connection
- The project Gaussian model G=A exp(-((x-x0)^2+(y-y0)^2)/(2sigma^2)).
- It has parameters p=(x0,y0,sigma,A) and box constraints.
- A gradient-based method can minimize the same objective used by Nelder-Mead and PSO.
- Central differences can estimate the objective gradient numerically if implementation options are chosen.
- The project may use SLSQP because it accepts bounds directly and is gradient-based.
- Keep result claims qualitative: do not invent fit parameters, residual numbers or convergence counts.

SUGGESTED SLIDE FLOW
1. Title and question: how can derivative information guide a parameter fit?
2. Objective and gradient as a map downhill.
3. Stationary points and Hessian classification.
4. Gradient-descent update and step-size effect.
5. Central-difference gradient and finite-difference trade-off.
6. Gradient-based library methods: SLSQP/L-BFGS-B conceptually.
7. Thermography Gaussian fitting and fair comparison.
8. Take-away and exam questions.

VISUAL AND DESIGN REQUIREMENTS
- Use contour/arrow diagrams, a 1D minimum curve and a Hessian eigenvalue mini-table.
- Restrained accent, strong contrast, consistent alignment.
- No fake convergence graph or fit results.
- Define symbols and units.

SPEAKER NOTES
- Natural first-person notes for every slide, approximate times and transitions.
- Include concise answers:
  1. How is a gradient different from an image gradient?
  2. Why does negative gradient give a descent direction?
  3. Why can grad f=0 not prove a global minimum?
  4. Why can a large step size make gradient descent fail?
  5. What does central difference estimate, and what are its trade-offs?
  6. How does a Hessian or quasi-Newton method use curvature?
  7. What makes SLSQP suitable for the bounded thermography objective?

REFERENCES
- Cite Week 6 Problem 3 and Problem 4: from images to functions and stationary points.
- Cite the final thermographic project notebook's gradient-based optimisation section and central-difference self-study option.
- Dataset reference: J. Lecompagnon, A. Sarhadi, R. Albuquerque, and M. A. Eder, “Thermographic Reference Dataset: Experimentally simulated Gaussian-shaped internal defects in GFRP,” Zenodo, 2025, DOI: 10.5281/zenodo.17378682.

DELIVERABLE
Create an editable PowerPoint (.pptx) with speaker notes, slide outline and limitations. Do not fabricate values or claim to have run the optimiser.`;

process.stdout.write(prompt);
