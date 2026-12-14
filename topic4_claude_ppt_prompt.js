// Run with Node.js and copy the printed prompt into Claude.
const prompt = String.raw`You are an expert image-processing lecturer and presentation designer. Create a polished PowerPoint presentation for my 5-10 minute oral exam on:

Topic 4: Optimisation - non-gradient-based optimisation

PURPOSE
Help me explain objective functions, parameter search, and derivative-free optimisers; compare Nelder-Mead and particle swarm optimisation; and connect them to fitting a Gaussian thermal-defect model. Keep slides visual and uncluttered, with complete spoken explanations in presenter notes.

AUDIENCE AND TIMING
- Aim for 7-8 main slides and 6-8 minutes.
- Audience knows basic calculus and image processing but wants conceptual comparisons rather than implementation details.
- Include opening, logical sequence, takeaway and likely examiner questions in notes.

CONTENT TO COVER

1. Optimisation as a search problem
- Choose parameters p and minimize a scalar objective f(p). A good objective should measure mismatch or cost.
- In the project, p=(x0,y0,sigma,A) describes a Gaussian thermal feature. The objective compares the model prediction with measured or synthetic image data.
- Residual: r_i(p)=model_i(p)-observed_i. A least-squares objective is often sum_i r_i^2 or mean r_i^2. Other norm choices are possible but use the course objective as the anchor.
- A minimum is a parameter set with low objective value; minimization does not prove the model is physically correct.

2. Search landscapes
- A contour plot shows equal objective values. Valleys, local minima, flat regions and steep regions describe the optimisation landscape.
- A local optimiser searches from or around an initial region and may miss a better minimum elsewhere.
- A global method can explore a wider parameter space but is stochastic and gives no guarantee of finding the global optimum in one run.

3. Nelder-Mead
- Nelder-Mead is derivative-free and maintains a simplex of parameter vectors. It compares objective values at simplex vertices and applies reflection, expansion, contraction or shrink steps.
- Its search can adapt to scale and shape and works on a nonsmooth or noisy objective.
- It is a local method. The starting simplex matters; bounds must be enforced or penalized.
- In the project, SciPy Nelder-Mead is used with simple box constraints. The result should be compared using the same objective and bounds as other methods.
- The method does not expose a standard gradient or Hessian in the same way as gradient-based methods.

4. Particle swarm optimisation (PSO)
- PSO uses a population of particles, each with a position p and velocity v.
- Each particle remembers its personal best and is influenced by the best position found by the swarm.
- Explain the update conceptually: movement combines momentum, a personal-best attraction and a global or neighbourhood-best attraction.
- PSO is population-based and stochastic. It can explore global regions but convergence and result quality vary with random seed and parameter settings.
- Standard PSO variants include inertia and coefficients; do not imply that all PSO implementations use identical equations.

5. Algorithm comparison
- Nelder-Mead: one simplex, local search, often efficient near a good starting point, sensitive to the start and simplex scale.
- PSO: population, stochastic global exploration, can escape some local basins, usually many objective evaluations, seed-sensitive.
- Compare using the same objective, bounds, initial information and stopping rule. Report final objective, iteration or evaluation count, parameter result and repeatability.
- Do not claim PSO is always better: for a smooth low-dimensional problem, a local method can outperform or match a stochastic method.

6. Reproducibility and stopping
- Nelder-Mead convergence may be judged with parameter/coordinate spread or objective-change tolerances.
- PSO may use maximum iterations, no-improvement conditions, population convergence or an objective tolerance.
- A random seed makes a run reproducible. Repeat PSO seeds to observe variability.
- Starting at bounds or with bad parameter scaling can produce misleading results.

7. Thermography project connection
- The project fits p=(x0,y0,sigma,A) to the measured or synthetic thermal field under box bounds: x0 and y0 inside the image, sigma within a positive range, and amplitude within a positive range.
- Nelder-Mead and PSO both minimize the same least-squares objective and use the same bounds.
- The project compares image-processing-only estimates with optimised estimates and plots measured data, fitted model and residual.
- Keep claims qualitative: the prompt does not provide verified final parameter values or a winning optimiser from the student implementation.
- Explain what optimisation improves, but distinguish fitting quality from real defect characterization.

SUGGESTED SLIDE FLOW
1. Title and question: how do we find a good model when derivatives are unavailable or unnecessary?
2. Objective and residual in the Gaussian fitting problem.
3. Contours and local vs global search.
4. Nelder-Mead simplex: reflect, expand, contract, shrink.
5. PSO: particles, personal best and swarm best.
6. Fair comparison and stopping/reproducibility.
7. Thermography project result workflow.
8. Take-away and exam questions.

VISUAL AND DESIGN REQUIREMENTS
- Use contour plots, simplex diagrams, particle population arrows and a compact parameter table.
- One restrained accent color, strong contrast, consistent alignment.
- No fabricated numerical fit, PSO animation as real data or unverified performance claim.
- Equations only when they explain selection; define every symbol.

SPEAKER NOTES
- Natural first-person notes for every slide, with approximate times and transitions.
- Include concise answers:
  1. What is a derivative-free optimiser?
  2. What is the difference between a local and global method?
  3. How does Nelder-Mead adapt a simplex?
  4. What does each particle remember in PSO?
  5. Why should all methods use the same objective and bounds?
  6. Why are PSO random seeds important?
  7. Why can optimisation improve fitting but not prove physical truth?

REFERENCES
- Cite Week 6 Problem 3/4 for objective and gradient concepts, Week 6 or course material on Nelder-Mead/PSO, and the final thermographic project notebook.
- Dataset reference: J. Lecompagnon, A. Sarhadi, R. Albuquerque, and M. A. Eder, “Thermographic Reference Dataset: Experimentally simulated Gaussian-shaped internal defects in GFRP,” Zenodo, 2025, DOI: 10.5281/zenodo.17378682.

DELIVERABLE
Create an editable PowerPoint (.pptx) with speaker notes, a slide outline and limitations. Do not invent experimental results or expose unsupported numerical claims.`;

process.stdout.write(prompt);
