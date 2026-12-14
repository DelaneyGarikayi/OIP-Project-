// Run with Node.js and copy the printed prompt into Claude.
const prompt = String.raw`You are an expert image-processing lecturer and presentation designer. Create a polished PowerPoint presentation for my 5-10 minute oral exam on:

Topic 3: Image processing - morphological operations and labeling

PURPOSE
Help me explain binary morphology and connected-component labeling clearly, predict their effects, distinguish topology-preserving thinning from ordinary erosion, and connect them to the thermographic defect-detection workflow. Keep slides visual and uncluttered, with complete spoken explanations in presenter notes.

AUDIENCE AND TIMING
- Aim for 7-8 main slides and 6-8 minutes.
- Audience knows basic images and pixels but should hear concepts explained rather than just names.
- Include a short opening, logical progression, concise takeaway, and likely questions in speaker notes.

CONTENT TO COVER

1. Binary morphology and structuring elements
- Morphology acts on a binary foreground/background image. The foreground polarity must be stated because SciPy may use True or white as foreground.
- A structuring element or footprint is a small shape, commonly a 3x3 square or disk, that determines which neighbourhood affects each pixel.
- Explain set interpretation: erosion is the set of positions where the footprint fits completely inside the foreground. Dilation is the set of positions where the footprint overlaps the foreground.
- Use a simple 1-pixel or 3-pixel diagram rather than a dense definition.

2. Erosion and dilation
- Erosion shrinks/erodes foreground and removes small protrusions or isolated foreground pixels. It can split a thin bridge and enlarge background holes.
- Dilation expands foreground and fills small holes or gaps. It can merge nearby objects and thicken boundaries.
- Border assumptions matter: SciPy normally treats outside the image as background for binary erosion/dilation. Other software or library conventions may differ.

3. Opening and closing
- Opening is erosion followed by dilation with the same footprint. It removes small bright foreground components and thin protrusions while largely preserving larger objects.
- Closing is dilation followed by erosion. It fills small holes and closes narrow gaps, but can merge nearby objects.
- Opening and closing are nonlinear and not mathematical inverses in all images.
- Footprint size and shape control the scale of features removed or repaired.

4. Morphological cleanup and thinning
- Ordinary repeated erosion reduces an object but is not guaranteed to preserve one-pixel width or connectivity. It can split components or change the Euler/topology number.
- Thinning aims to reduce objects to approximately one-pixel-wide structures while preserving important connectivity.
- Explain Zhang-Suen thinning conceptually: repeated symmetric deletion subiterations examine foreground-neighbour counts and 0-to-1 transitions, retaining endpoints and preventing immediate scan-order-dependent deletion.
- Do not claim that every thinning result is exactly the Euclidean medial axis. Skeleton pixels and implementation details can differ.
- Morphological reconstruction or hole filling may be mentioned briefly, but do not make them a separate major topic unless time permits.

5. Connected-component labeling
- Labeling assigns a unique integer to each connected foreground component.
- 4-connectivity considers north, south, east and west neighbours. 8-connectivity additionally considers diagonals.
- Diagonal-only contact is one component under 8-connectivity but may be separate under 4-connectivity. Therefore connectivity choice can change object count.
- Region properties include area, centroid, bounding box, extent, perimeter and eccentricity. Explain area and centroid as useful examples rather than listing every property.
- Component selection can remove small objects, keep the largest component, or calculate properties for later filtering.

6. Linking morphology and labeling
- A common pipeline is threshold -> remove small noise -> fill gaps or smooth boundaries -> label -> filter regions -> select objects.
- Morphology cleans a mask; labeling identifies and measures objects in that mask.
- Parameters must match the scale of the data. A footprint or minimum area that removes noise may also remove genuine small defects.

7. Thermography project connection
- The project workflow estimates a background, subtracts it, clips negative values, smooths, thresholds, applies morphological cleanup and selects components.
- Morphological opening/closing can be justified in the notebook as possible cleanup, but do not claim a specific validated result that is not supplied.
- In the final project, foreground/background polarity and component selection determine what is reported as the defect region.
- The smooth Gaussian thermal feature is not guaranteed to form a binary mask at a chosen threshold. Threshold choice, noise and background correction affect region shape.
- Qualitative observation only: do not invent dimensions, component counts, accuracy or detection-performance values.

SUGGESTED SLIDE FLOW
1. Title and motivating question: how do we clean a binary defect mask and count meaningful regions?
2. Foreground, structuring element and erosion/dilation diagrams.
3. Opening and closing with before/after masks and feature scale.
4. Thinning and topology: erosion vs Zhang-Suen skeleton.
5. 4- vs 8-connected labeling and region properties.
6. A compact threshold -> cleanup -> label -> filter pipeline.
7. Thermography project example and parameter trade-offs.
8. Take-away and exam-ready questions.

VISUAL AND DESIGN REQUIREMENTS
- Clean engineering/scientific style, strong contrast, one restrained accent color, consistent alignment.
- Use original binary-grid diagrams and labelled before/after masks. Avoid decorative tissue.
- Add alt text or descriptive labels for diagrams where supported.
- Do not present schematic masks as real experimental results.
- Keep slide text short; put natural first-person spoken explanations in notes.

SPEAKER NOTES
- Write natural first-person notes for every slide, including an approximate time and transition.
- Target 6-8 minutes.
- Include concise answers to:
  1. How does erosion differ from dilation?
  2. Why is opening used for small protrusions?
  3. Why can closing fill holes but merge objects?
  4. Can repeated erosion guarantee a one-pixel skeleton? Why not?
  5. What changes between 4- and 8-connectivity?
  6. What is the difference between cleaning a mask and labeling its objects?
- Distinguish course theory from the project notebook.

REFERENCES
- Cite course materials: Week 5 morphology notebook, Week 5 thinning notebook, Week 6 Problem 1 connected components and region analysis, and the final thermographic defect-detection project notebook.
- Include the Zenodo dataset only as a dataset reference: J. Lecompagnon, A. Sarhadi, R. Albuquerque, and M. A. Eder, “Thermographic Reference Dataset: Experimentally simulated Gaussian-shaped internal defects in GFRP,” Zenodo, 2025, DOI: 10.5281/zenodo.17378682.

DELIVERABLE
Create an editable PowerPoint (.pptx) with speaker notes. Provide a short slide-by-slide outline and limitations. Do not claim to have generated measurements or opened source notebooks beyond the material supplied.`;

process.stdout.write(prompt);
