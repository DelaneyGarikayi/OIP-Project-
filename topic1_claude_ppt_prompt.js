// Run with Node.js and copy the printed prompt into Claude.
const prompt = String.raw`You are an expert image-processing lecturer and presentation designer. Create a polished PowerPoint presentation for my 5-10 minute oral exam on:

Topic 1: Image processing - point operations and linear filters

PURPOSE
Help me demonstrate that I understand the ideas, can explain the mathematics in plain language, can predict what operations do to images, and can connect the concepts to my thermographic defect-detection project. This is an oral exam, not a textbook chapter. Keep slides visual and uncluttered, and put the explanation I should say in speaker notes.

AUDIENCE AND TIMING
- Audience: an examiner familiar with image processing, but assume they want me to explain concepts rather than just name them.
- Aim for about 7 minutes, with 7-8 main slides. Keep the whole talk within 5-10 minutes.
- Include a short opening, a logical progression, a concise take-away, and a few likely oral-exam questions with suggested answers in the final notes or a clearly marked backup slide.
- Use clear, technically accurate language. Define symbols when they first appear.

CONTENT TO COVER

1. The key distinction
- A point operation transforms each pixel using only that pixel's own value: J(x,y) = T(I(x,y)). It does not use neighbouring pixel values. A change to one input pixel therefore affects only the corresponding output pixel.
- A spatial neighbourhood operation uses a neighbourhood around each output location. A change to one input pixel can affect multiple nearby output pixels.
- Make this contrast the conceptual spine of the talk.

2. Point-operation examples
- Brightness and contrast: J = clip(a I + b, 0, 1) for normalized intensities. Explain that b shifts brightness and a changes contrast; clipping can lose information at the ends of the range.
- Contrast stretching: map a selected input range [r_low, r_high] to [0,1], clipping values outside it. Percentile limits can improve visibility but discard/clamp outliers.
- Gamma correction: J = I^gamma for I in [0,1]. For gamma < 1, mid/dark values become brighter; for gamma > 1, they become darker. It is nonlinear.
- Inversion and thresholding are also point operations. Thresholding maps each pixel to a binary value based on whether it is above a threshold.
- A histogram counts intensities but discards their spatial arrangement. Histogram equalization uses the cumulative distribution function to remap intensity values; it is a pointwise remapping once its lookup table has been constructed, but the mapping depends on the image histogram.
- Explain the practical purpose and the trade-off: these operations can improve display contrast or make a mask easier to form, but remapped/clipped values may no longer be suitable for quantitative measurements.

3. Linear spatial filtering
- Explain a kernel as a small matrix of weights slid over an image. Each output pixel is a weighted sum of nearby input pixels.
- Give a readable equation, for example O(x,y) = sum_i sum_j h(i,j) I(x-i,y-j), and explain that the exact sign convention depends on whether the operation is written as convolution or correlation.
- A linear filter obeys superposition: filtering a sum of images equals the sum of their filtered results, and scaling an input scales its output. Do not confuse “linear filter” with every neighbourhood filter: a median filter uses neighbours but is nonlinear.
- Correlation uses the kernel as written; convolution flips it in both dimensions. Symmetric kernels (such as a box or Gaussian) give the same result either way. An antisymmetric derivative kernel changes sign when flipped, so its response sign changes.

4. Interpret kernels and effects
- A normalized 3x3 box/mean kernel has nine weights of 1/9. Its weights sum to 1, so a constant image remains constant away from boundary effects. An isolated bright pixel is spread over its neighbourhood and reduced in peak value: this illustrates smoothing and blur.
- A Gaussian kernel gives nearby pixels more weight than distant pixels. Increasing sigma makes smoothing stronger and removes finer detail as well as noise.
- A derivative or Laplacian kernel typically has positive and negative coefficients and a zero sum. It responds to local changes/edges and returns zero on a constant region (away from boundary effects). High-frequency noise can also produce a strong response.
- Link kernel structure to behaviour: coefficient sum, symmetry, signs, spatial support/size, and separability.
- Mention boundaries: filtering needs values beyond the image edge, so modes such as reflect, nearest, or constant make different assumptions and can create different edge artefacts.
- A Gaussian is separable: a 2D Gaussian can be applied as successive 1D filters, reducing computation for larger kernels.
- Distinguish smoothing from sharpening. Unsharp masking forms detail M = I - G_sigma(I), then adds it back: I_sharp = I + wM. Do not describe simply subtracting a blurred image as unsharp masking.

5. Connect to my project (use this as the concrete application, not as a second topic)
- My course project is thermographic defect detection in a glass-fibre-reinforced polymer (GFRP) sample. A surface is heated and an infrared camera records a temperature field; a subsurface defect changes heat flow and can appear as a warm Gaussian-like region.
- The project warm-up uses a synthetic image consisting of a smooth background, a Gaussian-shaped thermal feature, and additive noise. It has known ground truth, so it is useful for judging whether processing preserves the feature's position and shape.
- In the project notebook, linear contrast stretching made the synthetic warm defect easier to see; histogram equalization also increased contrast but amplified background noise. Enhancement is useful for visualization/segmentation, but the original or background-corrected, non-equalized data should be retained for quantitative fitting because remapping alters the intensity scale.
- The project compares Gaussian and median denoising. The notebook's discussion favors modest Gaussian smoothing for the smooth thermal feature. For the measured field, it applies Gaussian smoothing with sigma=1 to the background-corrected image for segmentation; the synthetic example also explores Gaussian sigma=2 and a stronger sigma=4 smoothing stage. Explain that the chosen scale is a trade-off: reduce pixel noise without blurring away the defect boundary or changing its apparent size.
- The project workflow includes estimating a background from the image border, subtracting it and clipping negative values, smoothing, thresholding, and later morphological cleanup/component selection. Keep the emphasis here on the point-operation step (contrast remapping) versus the linear-filter step (Gaussian smoothing). Do not spend time teaching morphology, edge detection, or optimization.
- The project notebook reports qualitative observations, not validated numerical performance claims for this presentation. Do not invent defect dimensions, detection errors, model-fit values, or experimental conclusions.
- Make this a reasoning example: “I enhance a view to help see/segment the feature, but keep calibrated intensity data for measurement”; “I smooth enough to reduce noise, but not so much that I distort the feature.”

SUGGESTED SLIDE FLOW
1. Title and motivating question: how can we change pixel intensities or combine neighbours to reveal useful structure?
2. Point operations vs neighbourhood operations: a simple visual diagram showing one pixel-to-one pixel versus a sliding neighbourhood.
3. Point operations: show original and transformed intensity curves/images; explain brightness/contrast, gamma, threshold, and the histogram/equalization caveat without cramming in every formula.
4. Linear filtering: show a 3x3 window and weighted-sum calculation; introduce the kernel and superposition.
5. What kernels tell us: compare a box blur, Gaussian blur, and zero-sum derivative/Laplacian kernel; predict constant-region, impulse, edge, and noise behaviour.
6. Practical details: convolution vs correlation, boundaries, and scale/separability. Include only what can be explained quickly.
7. My thermography project: a compact pipeline diagram tying contrast stretch and Gaussian smoothing to the synthetic/real thermal feature; state why measurement data remains un-equalized.
8. Take-away and exam-ready question: summarize the distinction and give one prediction question with its answer in speaker notes.

VISUAL AND DESIGN REQUIREMENTS
- Use a clean, professional engineering/scientific style with strong contrast, one restrained accent color, readable fonts, and consistent alignment.
- Prefer original diagrams, simple intensity curves, small kernel matrices, and side-by-side conceptual examples. Use a thermal-style palette only for the project example.
- Keep each slide to one central message, short labels, and no dense paragraphs. Put full explanations, transitions, and spoken phrasing in presenter notes.
- Add alt text or descriptive labels for meaningful diagrams where supported. Do not use decorative visuals that do not teach the concept.
- Do not use fabricated results or images presented as real experimental data. A schematic or clearly labelled illustrative example is fine.
- Include equations only when they help explain a concept; ensure every symbol is explained in the slide or notes.

SPEAKER NOTES AND LEARNING CHECK
- Write natural first-person speaker notes for every slide, with an approximate time per slide and transitions between slides. Target roughly 6-8 minutes total.
- The notes should explain why each operation behaves as it does, not just read the slide text aloud.
- Include likely examiner questions and concise, correct answers, especially:
  1. How do you tell a point operation from a spatial filter?
  2. Why does a normalized averaging kernel preserve a constant image?
  3. Why do convolution and correlation agree for a symmetric Gaussian but differ for an antisymmetric derivative kernel?
  4. Why can stronger Gaussian smoothing remove useful defect detail?
  5. Why should contrast-equalized data not be used directly for quantitative temperature fitting?
  6. Is median filtering a linear filter? Why not?
- Ensure the answers stay within the course concepts above and distinguish evidence in my project notebook from general theory.

REFERENCES AND ACCURACY
- Add a brief references slide or references section in the notes. Cite the course materials by notebook title: Week 2 lecture (histograms and point operations), Week 3 demo (linear filters), Problem 3.1 (box filter), and the final thermographic defect-detection project notebook.
- The project notebook cites: J. Lecompagnon, A. Sarhadi, R. Albuquerque, and M. A. Eder, “Thermographic Reference Dataset: Experimentally simulated Gaussian-shaped internal defects in GFRP,” Zenodo, 2025, DOI: 10.5281/zenodo.17378682. Include it only as the dataset reference, not as evidence for results not supplied here.
- Check all equations and explanations for correctness. Do not claim to have opened local notebooks or generated measurements beyond the information included in this prompt.

DELIVERABLE
Create an editable PowerPoint file (.pptx) with speaker notes. Also provide a short slide-by-slide outline and any limitations (for example, if the tool cannot embed speaker notes). Keep the presentation within the requested duration and make the result suitable for an oral exam where I need to demonstrate understanding.`;

process.stdout.write(prompt);
