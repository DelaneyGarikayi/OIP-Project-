// Run with Node.js and copy the printed prompt into Claude.
const prompt = String.raw`You are an expert image-processing lecturer and presentation designer. Create a polished PowerPoint presentation for my 5-10 minute oral exam on:

Topic 2: Image processing - nonlinear filters, edge and corner detection

PURPOSE
Help me demonstrate that I understand the ideas, can explain the mathematics and algorithm stages in plain language, can predict filter and detector behaviour, and can connect the concepts to my thermographic defect-detection project. This is an oral exam, not a textbook chapter. Keep slides visual and uncluttered, and put the full explanation I should say in speaker notes.

AUDIENCE AND TIMING
- Audience: an examiner familiar with image processing, but expecting concepts to be explained rather than only named.
- Aim for about 7 minutes, with 7-8 main slides. Keep the whole talk within 5-10 minutes.
- Include a short opening, a logical progression, a concise take-away, and likely oral-exam questions with concise answers in the speaker notes.
- Use clear, technically accurate language. Define symbols when they first appear.

CONTENT TO COVER

1. Nonlinear filters and why they differ
- A neighbourhood filter is nonlinear if its output cannot be written as a fixed weighted sum of the input values.
- Median filtering replaces the centre pixel by the median of a neighbourhood. For example, in a one-dimensional 3-pixel window [20,21,255], the median is 21, removing an isolated high value. It does not preserve additive linearity.
- The median is useful for salt-and-pepper or impulse noise while preserving many thin edges better than a mean filter. It can remove small bright/dark features and may leave streaking or shift details if the window is too large.
- Explain, at a high level, weighted median and rank filters: weighted median repeats values according to weights and then selects the median. It is still nonlinear because the selected input value or rank, rather than a fixed weighted sum, determines the output.
- Contrast this with topic 1: a Gaussian or box filter is linear; median filtering is nonlinear. Scaling or mixing inputs does not necessarily give correspondingly scaled or mixed median outputs.

2. Image gradients and edge theory
- Define the image gradient:
  grad I = (I_x, I_y), with I_x the partial derivative in the horizontal direction and I_y in the vertical direction.
- Its magnitude M = sqrt(I_x^2 + I_y^2) is large where intensity changes strongly. Its phase/direction theta = atan2(I_y, I_x) points across the edge normal. The edge tangent is perpendicular to the gradient direction.
- Central differences are one simple estimate: I_x(x,y) approximately I(x+1,y)-I(x-1,y), and I_y(x,y) approximately I(x,y+1)-I(x,y-1). Sign conventions are implementation-dependent; the magnitude is sign-invariant.
- Prewitt and Sobel are derivative filters combined with smoothing. Sobel emphasizes the three central row or column weights and is less sensitive to noise than bare central differences.
- Explain that derivatives amplify high-frequency noise, so gradient-based edge detection may require smoothing first.

3. Canny edge detection
- Present Canny as a pipeline, not a single filter:
  1. Smooth the image, usually with a Gaussian.
  2. Compute gradient magnitude and orientation.
  3. Apply non-maximum suppression to retain only local maxima across the gradient direction.
  4. Hysteresis thresholding uses a high threshold and a low threshold.
  5. Accept strong-edge pixels and weak pixels only if connected to a strong edge through edge-path connectivity.
- Weak pixels not connected to strong pixels are discarded.
- Sigma controls smoothing scale. A larger sigma suppresses finer detail and noise but can merge nearby edges or move detected boundaries. Low and high thresholds control sensitivity and edge continuity. Tune these parameters for a specific scale and noise level.
- Canny is intentionally designed to find thin, well-localized edges, unlike a simple threshold of the gradient magnitude.

4. Corners and Harris corner detection
- A corner is usually detected using local changes of appearance in all directions. An edge changes strongly in only one normal direction, while a flat region changes little in all directions.
- Describe the local structure tensor or second-moment matrix:
  M = sum_w [I_x^2  I_x I_y; I_x I_y I_y^2]
  with I_x and I_y gradients in a local window w. A flat region has small eigenvalues; an edge has one large eigenvalue; a corner has two large eigenvalues.
- Harris corner response is commonly R = det(M) - k trace(M)^2. Large positive R marks a corner. Negative R is associated with edge-like structure and small R represents a relatively flat region.
- Mention that smoothing and window scale determine what is observed, and local maxima of R must be selected to avoid many detections in the same corner area.
- In plain language: Canny answers "where are thin edge curves?", while Harris asks "where does local structure vary in two directions?" They solve related but different problems.

5. Hough transform and parameter spaces
- The Hough transform can turn edge evidence into votes in a parameter space.
- A line can be represented as rho = x cos(theta) + y sin(theta). An image point (x,y) maps to a sinusoidal curve of possible (rho,theta) values; points lying on one line produce votes that meet at the corresponding accumulator peak.
- Convert edges to a binary edge map, then detect prominent peaks in the accumulator. Threshold and minimum-distance/minimum-peak separation influence duplicate or missed detections.
- Do not overgeneralize Hough: it is useful for parameterizable shapes such as lines or circles, while each shape requires its own voting model.
- Keep Hough secondary unless slide count permits. It is in the course materials and helps connect edge detection to line detection.

6. Robust trade-offs and likely mistakes
- Median vs mean: median is nonlinear and rank-based; mean is linear and additive. Median often preserves impulse-corrupted edges better, but it is not guaranteed to preserve every edge.
- Strong smoothing before derivatives removes noise but also reduces weak edges and can shift or merge boundaries.
- Gradient magnitude is noisy and thick without extra steps; thresholding alone discards weaker connected edge evidence and produces disconnected curves.
- Canny sigma and thresholds, Harris scale and k/threshold, and Hough peak thresholds are not universal constants. They depend on image scale, noise, and the structure of interest.
- Distinguish edge localization from segmentation: edge pixels identify boundaries, but do not by themselves form the complete interior mask of a defect.

7. Connect to my thermography project
- My course project is thermographic defect detection in a glass-fibre-reinforced polymer sample: heating produces a temperature field, and a subsurface defect can appear as a smooth, Gaussian-like warm region.
- The project warm-up has a synthetic image with a smooth background, Gaussian-shaped thermal feature, additive noise, and known ground truth. It is useful for comparing denoising and evaluating whether processing preserves feature position and shape.
- The notebook compares Gaussian and median filtering. Median filtering can remove isolated pixel corruption, but for the smooth thermal feature it is less natural than modest Gaussian smoothing. Gaussian smoothing with sigma=1 is used on the background-corrected field for segmentation in the notebook. Stronger Gaussian sigma values are explored in the synthetic example.
- This is a filter-choice example: Gaussian smoothing reduces high-frequency noise while approximately following the smooth thermal model; median filtering provides a useful nonlinear comparison, especially for impulse-like noise.
- Keep the claim qualitative. The notebook reports observations, not validated numerical edge/corner or detection performance. Do not invent defect dimensions, false-positive rates, detection accuracy, or fit parameters.
- General link to Topic 2: gradient magnitude could mark the transition around a thermal region, Canny could thin that boundary, and Harris could find genuine corner-like structures, but a broad smooth Gaussian thermal blob is generally better described by contour/segmentation than by a strong Harris corner.
- Do not claim that Canny or Harris was the validated project pipeline unless it appears in the supplied project evidence. The project emphasizes background subtraction, Gaussian smoothing, thresholding, morphological cleanup and component selection.

SUGGESTED SLIDE FLOW
1. Title and motivating question: how do we remove impulse noise and find meaningful boundaries or corners?
2. Linear vs nonlinear filtering: mean/Gaussian versus median; show a 3-pixel example and explain the rule difference.
3. Gradients: simple 1D/2D intensity profile, I_x/I_y, magnitude and phase, noise-amplification warning.
4. Canny pipeline: Gaussian smoothing -> gradient -> non-maximum suppression -> hysteresis. Use a mini diagram.
5. Corners: flat/edge/corner classification from eigenvalues or Harris response, with a small structure-tensor diagram.
6. Hough transform and an end-to-end edge-to-structure example: rho/theta voting and accumulator peaks.
7. Thermography project: synthetic/real workflow, Gaussian vs median trade-off, and why the smooth thermal blob is not naturally a corner.
8. Take-away and exam-ready questions: state one prediction/interpretation question and answers in speaker notes.

VISUAL AND DESIGN REQUIREMENTS
- Use a clean, professional engineering/scientific style with strong contrast, one restrained accent color, and consistent alignment.
- Prefer original diagrams, small neighbourhood examples, intensity profiles, and one compact algorithm pipeline. Use a thermal palette only for the project example.
- Keep each slide to one central message, short labels, and no dense paragraphs. Put full explanations, transitions and spoken phrasing in presenter notes.
- Add alt text or descriptive labels for meaningful diagrams where supported. Do not use decorative visuals that do not teach the concept.
- Do not use fabricated results or images presented as real experimental data. A schematic or clearly labelled illustrative example is fine.
- Include equations only when they help explain a concept; ensure every symbol is explained on the slide or in notes.

SPEAKER NOTES AND LEARNING CHECK
- Write natural first-person speaker notes for every slide, with an approximate time per slide and transitions between slides. Target roughly 6-8 minutes total.
- Include likely examiner questions and concise, correct answers, especially:
  1. Why is median filtering nonlinear?
  2. How do I_x and I_y change across a horizontal or vertical edge?
  3. Why does the gradient point across an edge rather than along it?
  4. What do Gaussian smoothing and non-maximum suppression do in Canny?
  5. Why does a Harris corner need two strong eigenvalues instead of one?
  6. Why is a median filter often preferable to a mean filter for impulse noise?
  7. How can stronger Canny smoothing remove useful detail?
  8. How does the Hough transform turn image points into a peak in parameter space?
  9. Is Harris corner detection a suitable validated boundary detector for every thermographic defect?
- Keep answers within the course concepts above and distinguish general theory from evidence in the project notebook.

REFERENCES AND ACCURACY
- Add a brief references slide or references section in the notes. Cite course materials by notebook title: Week 4 demo (nonlinear filters and image gradients), Problem 4-1 (disk median filter), Problem 4-2 (weighted median filter), Problem 4-3 (image gradient), Problem 4-4 (Sobel and Canny), and Week 5 Canny/Harris/Hough recaps.
- The final thermographic project notebook cites J. Lecompagnon, A. Sarhadi, R. Albuquerque, and M. A. Eder, “Thermographic Reference Dataset: Experimentally simulated Gaussian-shaped internal defects in GFRP,” Zenodo, 2025, DOI: 10.5281/zenodo.17378682. Include it only as the dataset reference, not as evidence for results not supplied here.
- Check all equations and terminology. Do not claim to have opened local notebooks or generated measurements beyond the information included in this prompt.

DELIVERABLE
Create an editable PowerPoint file (.pptx) with speaker notes. Also provide a short slide-by-slide outline and any limitations (for example, if the tool cannot embed speaker notes). Keep the presentation within the requested duration and make the result suitable for an oral exam where I need to demonstrate understanding.`;

process.stdout.write(prompt);
