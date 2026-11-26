/* course.js - Calculus of Variations and Boundary Problems. DRAFT: Module 1 only.
   Source texts: V. M. Adamyan, M. Ya. Sushko, "Calculus of Variations" (Odesa: Astroprint, 2005) and
   "Introduction to Mathematical Physics. Calculus of Variations and Boundary Problems" (Odesa, 2013).
   Authoring helpers below only shorten the data; the course itself is plain data.
   Lesson text is written in String.raw templates, so LaTeX is typed exactly as in a .tex file:
   write \(x^2\) and \[ ... \], with single backslashes (plain "..." strings, e.g. quiz options, still need doubled ones). */
const raw = String.raw;
const single = (id, prompt, options, answer, explanation) => ({ id, type: "single", prompt, options, answer, explanation });
const multiple = (id, prompt, options, answer, explanation) => ({ id, type: "multiple", prompt, options, answer, explanation });
const numeric = (id, prompt, unit, answer, tolerance, explanation) => ({ id, type: "numeric", prompt, unit, answer, tolerance, explanation });
const quiz = (id, title, questions) => ({ id, type: "quiz", title, description: "Formative self-check. Results are recorded but do not affect the course score.", contributesToTotal: false, questions });
const book = (b2013, b2005) => `<div class="callout"><strong>Textbooks:</strong> Adamyan &amp; Sushko, <em>Introduction to Mathematical Physics. Calculus of Variations and Boundary Problems</em> (2013), ${b2013}; <em>Calculus of Variations</em> (2005), ${b2005}. Exercises and review questions are at the end of the sections.</div>`;

window.COURSE = {
  id: "calculus-of-variations",
  brand: "Open Science",
  title: "Calculus of Variations and Boundary Problems",
  description: "From the brachistochrone to the vibrating string and the heat equation: extremal problems for functionals and boundary-value problems of mathematical physics.",
  passingScore: 60,
  /* Default look of hidden "more" blocks, set once for the whole course; block.kind picks a named style. */
  blockStyle: { color: "#fff4d6", markColor: "#b45309", markStyle: "dashed", close: "corner" },
  blockStyles: {
    refresher: { color: "#e8f1fb", markColor: "#1d5fa8" },
    detail:    { color: "#fff4d6", markColor: "#b45309" },
    proof:     { color: "#e6f4ea", markColor: "#2b8a3e", markStyle: "text", close: "side" },
    history:   { color: "#f6ecf7", markColor: "#7b3f8e" }
  },
  modules: [
    {
      id: "from-bernoulli-to-functionals",
      title: "Module 1. From Bernoulli's problem to functionals",
      lessons: [
    {
    id: "m1-bernoulli",
    title: "1.1 Bernoulli's challenge: the brachistochrone",
    estimatedMinutes: 15,
    basePath: "materials/module01/Lesson1.1/",
    body: raw`${book("§1.3, Task 1.3.4 and the footnote on Bernoulli’s note (printed pp. 22–23)", "the epigraph (p. 3) and §1.5, Task 1.5.4 (pp. 24–25)")}

<p>We begin with a puzzle that gave birth to a whole branch of mathematics.</p>

<h2>The challenge</h2>
<p>In June 1696 the Swiss mathematician Johann Bernoulli published in the Leipzig journal <em>Acta Eruditorum</em> a short note entitled <em>Problema novum ad cujus solutionem Mathematici invitantur</em> &mdash; &ldquo;A new problem, to whose solution mathematicians are invited&rdquo;. It contained these lines:</p>

<blockquote lang="la"><p><em>Datis in plano verticali duobus punctis A et B, assignari mobili M viam AMB, per quam gravitate sua descendens, et moveri incipiens a puncto A, brevissimo tempore perveniat ad alterum punctum B.</em></p></blockquote>

<blockquote><p>Given two points A and B in a vertical plane, determine the path AMB for a moving body M which, descending by its own gravity and starting to move from point A, arrives at the other point B in the shortest possible time.</p>
<p><small>Johann Bernoulli, <em>Problema novum ad cujus solutionem Mathematici invitantur</em>, Acta Eruditorum Lipsiae, Junii A.MDCXCVI (1696), p. 269.</small></p></blockquote>

<p>Bernoulli stressed that this is no idle mental exercise: the problem has real practical interest, in mechanics and beyond. Solutions came from Bernoulli himself, his brother Jakob, Leibniz, l&rsquo;H&ocirc;pital and Newton {{more:l1-hist|(a few historical remarks)}}, and the methods they invented grew into the <strong>calculus of variations</strong> &mdash; the subject of this course.</p>

<h2>The problem in modern words</h2>
<p>Let us restate the problem in a form we can work with.</p>
<ul>
<li>Two points <em>A</em> and <em>B</em> are given in a vertical plane. <em>B</em> is lower than <em>A</em> and does not lie on the vertical line through <em>A</em>.</li>
<li>A small body (think of a bead on a smooth wire) slides from <em>A</em> to <em>B</em> along a {{more:l1-curve|curve}} that we are free to choose.</li>
<li>Only gravity acts: there is no friction and no air resistance. The body starts at <em>A</em> with zero speed.</li>
<li><strong>Question.</strong> Along which curve does the descent from <em>A</em> to <em>B</em> take the least time?</li>
</ul>
<p>The sought curve is called the <strong>brachistochrone</strong>, from the Greek <em>brachistos</em> (&ldquo;shortest&rdquo;) and <em>chronos</em> (&ldquo;time&rdquo;).</p>

<svg viewBox="0 0 420 270" role="img" aria-label="Three paths from A to B: a straight segment, a circular arc and a cycloid arc" style="max-width:100%;height:auto;display:block;margin:1em auto" fill="none" stroke="currentColor" stroke-width="1.5">
  <line x1="20" y1="30" x2="400" y2="30" stroke-dasharray="4 4" opacity="0.35"/>
  <path d="M50,30 L350,220" stroke="currentColor" opacity="0.6"/>
  <path d="M50,30 L50,44 L52,58 L54,72 L58,86 L62,99 L67,112 L73,125 L80,137 L87,149 L96,161 L105,171 L114,181 L125,191 L136,200 L148,208 L160,215 L172,221 L185,226 L199,231 L212,235 L226,237 L240,239 L254,240 L268,240 L282,239 L296,237 L310,234 L324,230 L337,226 L350,220" stroke="#d6552b" stroke-width="2"/>
  <path d="M50,30 L50,30 L50,31 L50,33 L50,35 L51,37 L52,40 L53,44 L54,48 L55,53 L57,58 L60,63 L63,69 L66,76 L70,82 L74,89 L79,96 L85,103 L91,110 L97,118 L105,125 L112,133 L121,140 L130,148 L139,155 L149,162 L160,169 L171,175 L183,181 L195,187 L208,193 L221,198 L234,202 L248,206 L262,210 L276,213 L291,216 L305,218 L320,219 L335,220 L350,220" stroke="#2b7bd6" stroke-width="2.5"/>
  <circle cx="50" cy="30" r="4" fill="currentColor"/><circle cx="350" cy="220" r="4" fill="currentColor"/>
  <g fill="currentColor" stroke="none" font-size="15" font-family="sans-serif">
    <text x="30" y="24">A</text><text x="358" y="226">B</text>
    <text x="238" y="106" opacity="0.8">straight segment</text>
    <text x="112" y="256" fill="#d6552b">circular arc</text>
    <text x="232" y="256" fill="#2b7bd6">another path (cycloid arc)</text>
    <text x="20" y="62" opacity="0.7">g</text>
  </g>
  <path d="M26,70 L26,110" stroke="currentColor" opacity="0.7"/><path d="M21,102 L26,111 L31,102" stroke="currentColor" opacity="0.7"/>
</svg>
<p style="text-align:center"><small>Three of the infinitely many paths from <em>A</em> to <em>B</em>. All three are sketched with the same scale; which one is the fastest?</small></p>

<h2>What kind of question is this?</h2>
<p>In school calculus we look for a <em>number</em> \(x_0\) at which a function \(f(x)\) is smallest. Here the unknown is a whole <em>curve</em>, and the quantity to be minimised &mdash; the descent time &mdash; is a number that is attached to a curve. A rule that attaches a number to every curve (or function) from some family is called a <strong>functional</strong>; we shall define it carefully at the end of this module. Searching for curves that make a functional smallest (or largest) is exactly what the calculus of variations does.</p>

<h2>The obvious guess does not work</h2>
<p>The straight segment is the shortest path from <em>A</em> to <em>B</em>. But we are asked about the shortest <em>time</em>, not the shortest <em>distance</em>. A falling body gains speed as it descends, so a path that dives steeply at the start builds up speed early and may cover a longer way in less time. We shall see this quantitatively soon: it turns out that the straight segment is <em>not</em> the fastest path.</p>

<h2>Plan for Module 1</h2>
<ol>
<li>To compare paths by time we must first understand how to measure a curve. So we begin with a simpler problem: the <strong>shortest curve</strong> between two points.</li>
<li>We make precise what the length of a curve is, and solve the shortest-curve problem.</li>
<li>Armed with this experience we return to Bernoulli's problem and solve it. The answer is a famous curve &mdash; and it is not a circle.</li>
<li>Finally we step back and define the notions that were used silently all the time: <strong>function</strong>, <strong>numerical function</strong> and <strong>functional</strong>.</li>
</ol>
`,
    resources: [{ title: "Brachistochrone curve (Wikipedia)", description: "History of the problem and its solutions", url: "https://en.wikipedia.org/wiki/Brachistochrone_curve" }, { title: "Cycloid (Wikipedia)", description: "Properties of the curve that solves the problem", url: "https://en.wikipedia.org/wiki/Cycloid" }],
    downloads: [{ title: "Textbook: Variational Calculus (Ukrainian)", description: "Adamyan & Sushko, 2005", file: "{{docs}}V.M.Adamyan_M.Ya.Sushko_Calculus_of_Variations.pdf" }, { title: "Textbook: Calculus of Variations and Boundary Problems, section 1 (Ukrainian)", description: "Adamyan & Sushko, 2013", file: "{{docs}}V.M.Adamyan_M.Ya.Sushko_Introduction_to_Mathematical_Physics_Calculus_of_Variations_and_Boundary_Value_Problems.pdf" }],
    blocks: [
      {
        id: "l1-curve",
        kind: "refresher",
        title: "What is a curve?",
        body: raw`
<p>Intuitively, a <strong>curve</strong> is the trace left by a point that moves continuously in the plane: it can be drawn without lifting the pencil. We shall need only two ways of describing curves.</p>
<ul>
<li><strong>As a graph.</strong> A function \(y=y(x)\), \(x_1\le x\le x_2\), defines the curve consisting of all points \((x,y(x))\). Examples: the line \(y=2x+1\), the parabola \(y=x^2\). A graph cannot turn back: every vertical line meets it at most once. So a circle, or a vertical segment, is not the graph of a single function.</li>
<li><strong>Parametrically.</strong> The position of the moving point at &ldquo;time&rdquo; \(t\) is \((x(t),\,y(t))\), \(a\le t\le b\), where \(x(t)\) and \(y(t)\) are continuous functions. For instance \(x=R\cos t,\ y=R\sin t\), \(0\le t\le 2\pi\), is a circle of radius \(R\). Parametric description allows curves to turn back and to have vertical parts.</li>
</ul>
<p>A curve is <em>smooth</em> if it has a tangent line at every point and the tangent turns continuously: there are no corners and no cusps. A curve made of finitely many smooth pieces (a polygon, for example) is <em>piecewise smooth</em>. We do not need a more formal definition of &ldquo;curve&rdquo; in this module.</p>`
      },
      {
        id: "l1-hist",
        kind: "history",
        title: "Historical remarks",
        body: raw`
<p>Galileo had discussed the problem of quickest descent in 1638 and believed that the arc of a circle is the fastest path; this turned out to be wrong. (In the figure the circular arc is drawn in orange; the true answer is the blue curve, which we shall derive in Lesson 1.4.)</p>
<p>Bernoulli posed the problem to challenge the mathematicians of Europe. Newton is reported to have solved it in a single evening and to have sent the solution anonymously; Bernoulli recognised the author at once &mdash; <em>tanquam ex ungue leonem</em>, &ldquo;the lion by his claw&rdquo;. The general ideas that Euler and Lagrange later developed in the 18th century are the core of this course.</p>`
      }
    ],
    activities: [
      quiz("a-bernoulli", "Check your understanding: Bernoulli's problem", [
        single("q1", "In Bernoulli's problem, what is the unknown?",
          ["A number: the shortest possible time", "A curve joining A to B", "A point between A and B", "The speed of the body at B"], 1,
          "The unknown is a path (a curve). The least time is then found as a by-product, but what we must determine is the curve itself."),
        multiple("q2", "Which of the following belong to the classical formulation of the problem?",
          ["Only gravity acts on the body", "The body starts from rest at A", "There is no friction along the path", "The path must be a straight segment", "Air resistance is taken into account"],
          [0, 1, 2],
          "Gravity is the only force, friction and air resistance are neglected, and the initial speed is zero. The shape of the path is exactly what we are looking for, so it cannot be prescribed."),
        single("q3", "Why is the straight segment AB not obviously the fastest path?",
          ["Because it is not the shortest path from A to B",
           "Because the time depends on the speed along the way, not only on the length of the path",
           "Because gravity does not act along straight lines",
           "Because a body cannot slide along a straight line"], 1,
          "The segment is the shortest path, but the body speeds up as it descends, so a longer path that gains speed early can take less time.")
      ])
    ]
    },


    {
    id: "m1-shortest-curve",
    title: "1.2 A simpler problem: the shortest curve",
    estimatedMinutes: 25,
    basePath: "materials/module01/Lesson1.2/",
    body: raw`${book("§1.1 (pp. 7–9)", "§1.1–1.2 (pp. 5–7)")}

<h2>Why start with length?</h2>
<p>To compare paths by the time of descent we first have to understand how to <em>measure</em> a path. The simplest measurement is its length. The problem &ldquo;find the shortest path&rdquo; has the same structure as Bernoulli's problem, but everything in it is easier &mdash; a perfect training ground.</p>

<h2>The problem</h2>
<p>Let \(A=(x_1,y_1)\) and \(B=(x_2,y_2)\) be two points of the plane with \(x_1<x_2\).</p>
<blockquote><p><strong>Problem.</strong> Among all curves joining \(A\) to \(B\), find the one of the least length.</p></blockquote>
<p>Everybody &ldquo;knows&rdquo; the answer: the straight segment. But a mathematician wants more than a feeling. What exactly are the competing curves? What does &ldquo;length&rdquo; mean? And how can we prove that nothing is shorter than the segment, when there are infinitely many curves to compare? Answering these questions is the first lesson in the calculus of variations.</p>

<h2>Which curves compete?</h2>
<p>For now we describe the competing curves as graphs of functions \(y=y(x)\), \(x_1\le x\le x_2\), with the following properties:</p>
<ul>
<li>\(y\) has a continuous {{more:l2-deriv|derivative}} \(y'\) on \([x_1,x_2]\) (we write \(y\in C^1[x_1,x_2]\)); geometrically, the curve is smooth;</li>
<li>the curve passes through the end points: \(y(x_1)=y_1\) and \(y(x_2)=y_2\).</li>
</ul>
<p>Such functions are called <strong>admissible</strong>. The set of all of them will be denoted by \(\mathcal A\). (Graphs cannot turn back; in the next lesson we shall see that this restriction can be removed.)</p>

<h2>The length of a curve</h2>
<p>The length of the graph of an admissible function \(y\) is
\[
L[y]=\int_{x_1}^{x_2}\sqrt{1+y'(x)^2}\,dx. \tag{1}
\]
The idea behind this formula is simple. On a tiny interval of width \(dx\) the curve rises by \(dy=y'\,dx\), and by Pythagoras the tiny piece of the curve has length \(\sqrt{dx^2+dy^2}=\sqrt{1+y'^2}\,dx\); the integral adds up all the pieces. For a straight line \(y=kx+c\) formula (1) gives \(\sqrt{1+k^2}\,(x_2-x_1)\), which is just the Pythagorean distance between the end points.</p>
<p>Is (1) a definition or a theorem? How is the length of a general curve defined, which curves have a length at all, and why does an integral appear? All this is explained in {{more:l2-length|the definition of the length of a curve}}.</p>

<h2>An experiment</h2>
<p>Take \(A=(0,0)\) and \(B=(1,0)\); the straight segment \(AB\) has length \(1\). Compare it with the curves \(y_a(x)=a\sin(n\pi x)\), which also join \(A\) to \(B\). Change the amplitude \(a\) and the number \(n\) of half-waves and watch the shape; then look at how the length depends on \(a\).</p>
{{plot:shapes}}
{{plot:lengths}}
<p>For every \(n\) the length is at least \(1\), and it equals \(1\) only for \(a=0\), that is, for the segment itself. This supports our guess but proves nothing: sine waves are only a tiny family among all admissible curves.</p>

<h2>The problem, stated precisely</h2>
<blockquote><p>Find a function \(y_0\in\mathcal A\) such that \(L[y_0]\le L[y]\) for <em>every</em> \(y\in\mathcal A\).</p></blockquote>
<p>Notice the new feature: we minimise over an <em>infinite</em> set of competitors, and each competitor is itself a function. We cannot check them one by one. In the next lesson we find a short argument that handles all of them at once.</p>
`,
    resources: [{ title: "Arc length (Wikipedia)", description: "Length of curves and rectifiability", url: "https://en.wikipedia.org/wiki/Arc_length" }],
    plots: [
      {
        id: "shapes",
        title: raw`Curves \(y=a\sin(n\pi x)\) joining \(A=(0,0)\) to \(B=(1,0)\)`,
        caption: raw`The dashed segment is the straight path \(AB\). Move the sliders or press Play to sweep the amplitude \(a\).`,
        x: { label: "x", min: 0, max: 1 },
        y: { label: "y", min: -1.6, max: 1.6 },
        params: [
          { name: "a", label: raw`amplitude \(a\)`, min: -1.5, max: 1.5, value: 0.5, step: 0.05, short: "a" },
          { name: "n", label: raw`half-waves \(n\)`, min: 1, max: 6, value: 1, step: 1, short: "n" }
        ],
        curves: [
          { expr: "a*sin(n*pi*x)", label: "curve y(x)", color: 0 },
          { expr: "0", label: "segment AB", style: "dashed", color: 1 }
        ],
        animate: "a",
        animateSeconds: 6
      },
      {
        id: "lengths",
        title: raw`Length of the curve \(y=a\sin(n\pi x)\) as a function of the amplitude \(a\)`,
        caption: raw`The length is computed numerically from formula (1). The dashed line is the length \(1\) of the segment \(AB\). The curve touches it only at \(a=0\).`,
        x: { label: "amplitude a", min: -1.5, max: 1.5, var: "a" },
        y: { label: "length L" },
        params: [
          { name: "n", label: raw`half-waves \(n\)`, min: 1, max: 6, value: 1, step: 1, short: "n" }
        ],
        curves: [
          { expr: "sum(k,0,399,sqrt(1+pow(a*n*pi*cos(n*pi*(k+0.5)/400),2)))/400", label: "L(a)", color: 0 },
          { expr: "1", label: "segment AB", style: "dashed", color: 1 }
        ]
      }
    ],
    blocks: [
      {
        id: "l2-deriv",
        kind: "refresher",
        title: "Reminder: derivative and the class C¹",
        body: raw`
<p>The <strong>derivative</strong> of \(f\) at the point \(x\) is
\[
f'(x)=\lim_{h\to 0}\frac{f(x+h)-f(x)}{h}.
\]
Geometrically it is the slope of the tangent line to the graph at \((x,f(x))\); physically it is the instantaneous rate of change.</p>
<p>If \(f'\) exists at every point of an interval and is itself continuous, we say that \(f\) is <em>continuously differentiable</em>, or of class \(C^1\). Its graph is a smooth curve. For example \(y=x^2\) is of class \(C^1\), whereas \(y=|x|\) is not differentiable at \(0\): its graph has a corner there.</p>
<p>Notation we shall use: \(C[a,b]\) is the set of functions continuous on \([a,b]\); \(C^k[a,b]\) is the set of functions that have continuous derivatives up to order \(k\) on \([a,b]\) (at the end points one-sided derivatives are meant).</p>`
      },
      {
        id: "l2-length",
        kind: "detail",
        title: "What exactly is the length of a curve?",
        body: raw`
<p><strong>Idea: approximate by broken lines.</strong> Choose points \(P_0=A,P_1,\dots,P_n=B\) on the curve, in the order in which the moving point passes them. The broken line \(P_0P_1\dots P_n\) has length \(\sum_i |P_{i-1}P_i|\), which we can compute with Pythagoras. Adding more points never decreases this length (triangle inequality: \(|PQ|\le|PM|+|MQ|\)). Therefore it is natural to <em>define</em> the length of the curve as the least upper bound (supremum) of the lengths of all inscribed broken lines. If this supremum is finite, the curve is called <em>rectifiable</em> and the supremum is its length.</p>
<svg viewBox="0 0 440 190" role="img" aria-label="A curve with an inscribed broken line" style="max-width:100%;height:auto;display:block;margin:0.5em auto" fill="none" stroke="currentColor" stroke-width="1.5">
  <path d="M40,150 L46,145 L52,141 L58,136 L64,132 L70,128 L76,124 L82,119 L88,115 L94,111 L100,108 L106,104 L112,101 L118,97 L124,94 L130,91 L136,88 L142,85 L148,83 L154,80 L160,78 L166,76 L172,74 L178,73 L184,71 L190,70 L196,69 L202,68 L208,67 L214,67 L220,66 L226,66 L232,66 L238,66 L244,66 L250,67 L256,68 L262,68 L268,69 L274,70 L280,71 L286,73 L292,74 L298,76 L304,77 L310,79 L316,81 L322,83 L328,84 L334,86 L340,89 L346,91 L352,93 L358,95 L364,97 L370,99 L376,101 L382,104 L388,106 L394,108 L400,110" stroke="#2b7bd6" stroke-width="2"/>
  <path d="M40,150 L91,113 L143,85 L194,69 L246,67 L297,75 L349,92 L400,110" stroke="#d6552b" stroke-width="1.5" stroke-dasharray="5 3"/>
  <g fill="currentColor" stroke="none" font-size="13" font-family="sans-serif">
    <circle cx="40" cy="150" r="3"/><circle cx="91" cy="113" r="3"/><circle cx="143" cy="85" r="3"/><circle cx="194" cy="69" r="3"/><circle cx="246" cy="67" r="3"/><circle cx="297" cy="75" r="3"/><circle cx="349" cy="92" r="3"/><circle cx="400" cy="110" r="3"/>
    <text x="24" y="166">A = P0</text><text x="392" y="128">B = Pn</text>
  </g>
</svg>
<p><strong>Which curves have a length?</strong> Not every continuous curve does. The graph of \(f(x)=x\sin(1/x)\) for \(0<x\le 1\), \(f(0)=0\), is continuous, but it oscillates infinitely often near \(0\), and the total &ldquo;up-and-down travel&rdquo; grows like the harmonic series: broken lines can be made arbitrarily long, so the supremum is infinite. (The famous Koch snowflake curve is another continuous curve of infinite length.) On the other hand, length is finite and meaningful for all <em>piecewise smooth</em> curves &mdash; polygons, circles, graphs of \(C^1\) functions &mdash; and, more generally, for graphs of functions with bounded slope. Those are the curves we deal with.</p>
<p><strong>How the integral appears.</strong> For the graph of \(y\in C^1[x_1,x_2]\), take points with abscissas \(x_1=\xi_0<\xi_1<\dots<\xi_n=x_2\) and write \(\Delta x_i=\xi_i-\xi_{i-1}\), \(\Delta y_i=y(\xi_i)-y(\xi_{i-1})\). Then
\[
|P_{i-1}P_i|=\sqrt{\Delta x_i^2+\Delta y_i^2}=\sqrt{1+\Bigl(\frac{\Delta y_i}{\Delta x_i}\Bigr)^2}\,\Delta x_i=\sqrt{1+y'(\eta_i)^2}\,\Delta x_i
\]
for some \(\eta_i\in(\xi_{i-1},\xi_i)\), by the {{more:l2-mvt|mean value theorem}}. The length of the broken line is thus a {{more:l2-riemann|Riemann sum}} of the continuous function \(\sqrt{1+y'^2}\). When the partition becomes finer, these sums converge to the integral (1), and this integral is the supremum of all the broken-line lengths.</p>
<p>For a curve given parametrically, \(x=x(t),\ y=y(t)\), \(a\le t\le b\), with continuous derivatives, the same computation gives
\[
L=\int_a^b\sqrt{x'(t)^2+y'(t)^2}\,dt,
\]
and the result does not depend on how the curve is parametrised. Example: for the circle \(x=R\cos t,\ y=R\sin t\) we get \(\sqrt{x'^2+y'^2}=R\) and \(L=2\pi R\).</p>
<p><strong>A worked example.</strong> For \(y=\tfrac23x^{3/2}\), \(0\le x\le 3\), we have \(y'=\sqrt x\), so
\[
L=\int_0^3\sqrt{1+x}\,dx=\tfrac23(1+x)^{3/2}\Bigr|_0^3=\tfrac23\,(8-1)=\tfrac{14}{3}.
\]</p>`
      },
      {
        id: "l2-mvt",
        kind: "refresher",
        title: "Reminder: the mean value theorem",
        body: raw`
<p>If \(f\) is continuous on \([a,b]\) and differentiable on \((a,b)\), then there is a point \(\eta\in(a,b)\) with
\[
\frac{f(b)-f(a)}{b-a}=f'(\eta).
\]
Geometrically: somewhere between \(a\) and \(b\) the tangent line is parallel to the chord joining the end points of the graph.</p>`
      },
      {
        id: "l2-riemann",
        kind: "refresher",
        title: "Reminder: the definite integral",
        body: raw`
<p>Let \(f\) be continuous on \([a,b]\). Divide the interval into small pieces of widths \(\Delta x_i\), choose a point \(\eta_i\) in each piece and form the <em>Riemann sum</em> \(\sum_i f(\eta_i)\,\Delta x_i\). As all \(\Delta x_i\) tend to zero these sums converge to a number, the <em>definite integral</em> \(\int_a^b f(x)\,dx\). If \(f\ge 0\), it is the area under the graph.</p>
<p>Facts we shall use:</p>
<ul>
<li><em>Fundamental theorem of calculus:</em> if \(F'=f\), then \(\int_a^b f\,dx=F(b)-F(a)\).</li>
<li><em>Linearity:</em> \(\int (\alpha f+\beta g)=\alpha\int f+\beta\int g\).</li>
<li><em>Monotonicity:</em> if \(f\le g\) on \([a,b]\), then \(\int_a^b f\le\int_a^b g\).</li>
<li>If \(f\ge 0\) is continuous and \(\int_a^b f\,dx=0\), then \(f\equiv 0\) on \([a,b]\).</li>
</ul>`
      }
    ],
    activities: [
      quiz("a-length", "Check your understanding: length of a curve", [
        numeric("q1", "Find the length of the straight segment from (0, 0) to (3, 4).", "", 5, 0.001, "By Pythagoras, \\(\\sqrt{3^2+4^2}=5\\)."),
        numeric("q2", "Use formula (1) to find the length of the graph of \\(y=\\tfrac23x^{3/2}\\) on \\([0,3]\\).", "", 4.6667, 0.005, "Here \\(y'=\\sqrt x\\), so \\(\\sqrt{1+y'^2}=\\sqrt{1+x}\\) and \\(\\int_0^3\\sqrt{1+x}\\,dx=\\tfrac23(8-1)=\\tfrac{14}3\\approx4.6667\\)."),
        numeric("q3", "A circle of radius 2 is parametrised by \\(x=2\\cos t,\\ y=2\\sin t\\), \\(0\\le t\\le2\\pi\\). Find its length.", "", 12.566, 0.01, "\\(\\sqrt{x'^2+y'^2}=2\\), so \\(L=\\int_0^{2\\pi}2\\,dt=4\\pi\\approx12.566\\)."),
        single("q4", "Which of these curves has infinite length?",
          [raw`the graph of \(y=x^2\), \(0\le x\le1\)`, "the unit circle",
           raw`the graph of \(y=x\sin(1/x)\) (with \(y(0)=0\)) on \([0,1]\)`, "a broken line with 100 corners"], 2,
          "A continuous curve can oscillate so wildly that no finite number bounds the lengths of inscribed broken lines. The other three curves are piecewise smooth and have finite length.")
      ])
    ]
    },


    {
    id: "m1-shortest-solution",
    title: "1.3 Solving the shortest-curve problem",
    estimatedMinutes: 25,
    basePath: "materials/module01/Lesson1.3/",
    body: raw`${book("§1.3, Task 1.3.1 (p. 20); the proof given here is an elementary alternative to the Euler–Lagrange argument", "§1.2, Task 1.2.1 (p. 7)")}

<p>Recall the setting: \(A=(x_1,y_1)\), \(B=(x_2,y_2)\), \(x_1<x_2\); \(\mathcal A\) is the set of \(C^1\) functions with \(y(x_1)=y_1\), \(y(x_2)=y_2\); and
\[
L[y]=\int_{x_1}^{x_2}\sqrt{1+y'(x)^2}\,dx .
\]
Let \(k=\dfrac{y_2-y_1}{x_2-x_1}\) be the slope of the chord \(AB\). The straight segment is the graph of the function \(y_0(x)=y_1+k\,(x-x_1)\), and its length is \(\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}=|AB|\).</p>

<h2>The result</h2>
<blockquote><p><strong>Theorem.</strong> For every \(y\in\mathcal A\) we have \(L[y]\ge |AB|\), and \(L[y]=|AB|\) only for \(y=y_0\), the straight segment. In particular the straight segment is the unique shortest curve in \(\mathcal A\).</p></blockquote>

<h2>A key inequality</h2>
<p>The whole proof rests on an elementary inequality between two real numbers \(p\) and \(q\):
\[
\sqrt{1+p^2}\;\ge\;\frac{1+pq}{\sqrt{1+q^2}}, \tag{2}
\]
with equality if and only if \(p=q\).</p>
<p><em>Proof.</em> If \(1+pq\le 0\), the right-hand side is not positive while the left-hand side is positive, so (2) holds and is strict (note that for \(p=q\) we have \(1+pq=1+p^2>0\), so equality can occur only in the second case). If \(1+pq>0\), both sides are positive and we may square them; (2) becomes \((1+p^2)(1+q^2)\ge(1+pq)^2\). Expanding,
\[
(1+p^2)(1+q^2)-(1+pq)^2=p^2-2pq+q^2=(p-q)^2\ge 0,
\]
and the difference is zero exactly when \(p=q\). \(\square\)</p>
<p>Inequality (2) has a clear geometric meaning ({{more:l3-geom|see here}}): the right-hand side, as a function of \(p\), is the tangent line to the graph of \(\sqrt{1+p^2}\) at \(p=q\), and the graph lies above its tangent lines. Move \(q\) in the picture below.</p>
{{plot:tangent}}

<h2>The proof of the theorem</h2>
<p>Let \(y\in\mathcal A\). Apply (2) at each point \(x\) with \(p=y'(x)\) and \(q=k\):
\[
\sqrt{1+y'(x)^2}\;\ge\;\frac{1+k\,y'(x)}{\sqrt{1+k^2}}.
\]
Integrate over \([x_1,x_2]\) (an inequality between continuous functions may be integrated):
\[
L[y]\;\ge\;\frac{1}{\sqrt{1+k^2}}\int_{x_1}^{x_2}\bigl(1+k\,y'(x)\bigr)\,dx
=\frac{(x_2-x_1)+k\,\bigl(y(x_2)-y(x_1)\bigr)}{\sqrt{1+k^2}}.
\]
Here we used the fundamental theorem of calculus: \(\int y'\,dx=y(x_2)-y(x_1)\). This is the crucial point: <strong>the value of this integral depends only on the end points and not on the shape of the curve.</strong> Since \(y(x_2)-y(x_1)=y_2-y_1=k\,(x_2-x_1)\),
\[
L[y]\;\ge\;\frac{(x_2-x_1)(1+k^2)}{\sqrt{1+k^2}}=(x_2-x_1)\sqrt{1+k^2}=|AB|.
\]
This proves \(L[y]\ge|AB|\) for all admissible curves.</p>
<p>Now suppose \(L[y]=|AB|\). Then the integral of the function
\[
g(x)=\sqrt{1+y'(x)^2}-\frac{1+k\,y'(x)}{\sqrt{1+k^2}}
\]
over \([x_1,x_2]\) is zero. By (2) the function \(g\) is continuous and \(g\ge0\), hence \(g\equiv0\) (a nonnegative continuous function with zero integral vanishes identically). By the equality case of (2), \(y'(x)=k\) for all \(x\). Thus \(y\) is a linear function with slope \(k\) through \(A\): \(y=y_0\). \(\blacksquare\)</p>

<h2>What have we learned?</h2>
<ul>
<li>The infinitely many competitors were handled <em>all at once</em> by finding a lower bound for \(L[y]\) that does not depend on \(y\) and is attained by one admissible curve.</li>
<li>The minimiser exists and is unique here. This is a <em>theorem</em>, not an obvious fact: see {{more:l3-exist|an example where the infimum is not attained}}.</li>
<li>The segment is also the shortest among curves that are not graphs, as {{more:l3-general|this argument}} shows.</li>
<li>The trick of Lesson 1.3 is neat, but it is a trick: for Bernoulli's problem nobody has a lower bound of this kind at hand. We need a <em>general method</em> that finds candidates for the minimiser. That method is the subject of the rest of the course; Bernoulli himself used a clever physical idea, which we meet in the next lesson.</li>
</ul>
`,
    resources: [{ title: "Cauchy–Schwarz inequality (Wikipedia)", description: "The inequality behind the key step", url: "https://en.wikipedia.org/wiki/Cauchy%E2%80%93Schwarz_inequality" }],
    plots: [
      {
        id: "tangent",
        title: raw`The graph of \(\sqrt{1+p^2}\) lies above its tangent line at \(p=q\)`,
        caption: raw`The dashed line is \(\dfrac{1+pq}{\sqrt{1+q^2}}\), the tangent line at the point \(p=q\). Inequality (2) says that the curve never goes below it.`,
        x: { label: "p", min: -4, max: 4, var: "p" },
        y: { label: "", min: -4, max: 4.5 },
        params: [
          { name: "q", label: raw`\(q\)`, min: -3, max: 3, value: 1, step: 0.1, short: "q" }
        ],
        curves: [
          { expr: "sqrt(1+p^2)", label: "sqrt(1+p^2)", color: 0 },
          { expr: "(1+p*q)/sqrt(1+q^2)", label: "tangent line at p = q", style: "dashed", color: 1 }
        ],
        markers: [{ x: "q", label: "p = q" }],
        animate: "q",
        animateSeconds: 8
      }
    ],
    blocks: [
      {
        id: "l3-geom",
        kind: "detail",
        title: "Geometric meaning of inequality (2)",
        body: raw`
<p>Let \(f(p)=\sqrt{1+p^2}\). Then \(f'(p)=p/\sqrt{1+p^2}\), and the tangent line to the graph at the point \(p=q\) is
\[
f(q)+f'(q)(p-q)=\sqrt{1+q^2}+\frac{q(p-q)}{\sqrt{1+q^2}}=\frac{1+q^2+qp-q^2}{\sqrt{1+q^2}}=\frac{1+pq}{\sqrt{1+q^2}} .
\]
So (2) says that the graph of \(f\) lies above each of its tangent lines and touches it only at the point of tangency. Functions with this property are called <em>strictly convex</em>.</p>
<p>There is also a vector reading. For the vectors \(u=(1,p)\) and \(w=(1,q)\) the dot product is \(u\cdot w=1+pq\) and the lengths are \(|u|=\sqrt{1+p^2}\), \(|w|=\sqrt{1+q^2}\). Inequality (2) is the Cauchy&ndash;Schwarz inequality \(u\cdot w\le|u|\,|w|\), with equality exactly when the vectors are parallel, i.e. \(p=q\).</p>`
      },
      {
        id: "l3-general",
        kind: "proof",
        title: "The segment is shortest among all curves",
        body: raw`
<p>The theorem was proved for graphs of \(C^1\) functions. Here is the argument for an <em>arbitrary</em> curve with a length (see Lesson 1.2), including curves that turn back, or the case \(x_1=x_2\).</p>
<p>Let \(\Gamma\) be a curve from \(A\) to \(B\) and let \(P\) be any point on it. The broken line \(APB\) is inscribed in \(\Gamma\), so by the definition of length \(L(\Gamma)\ge|AP|+|PB|\). By the triangle inequality \(|AP|+|PB|\ge|AB|\). Hence \(L(\Gamma)\ge|AB|\).</p>
<p>If \(L(\Gamma)=|AB|\), then \(|AP|+|PB|=|AB|\) for every point \(P\) of \(\Gamma\), which is possible only if \(P\) lies on the segment \(AB\). So \(\Gamma\) is contained in the segment, i.e. it is the segment (traversed from \(A\) to \(B\)).</p>`
      },
      {
        id: "l3-exist",
        kind: "detail",
        title: "A minimum need not exist",
        body: raw`
<p>In ordinary calculus a continuous function on a closed interval always attains its smallest value. For functionals nothing like this is automatic. Consider the problem: <em>among all curves from \(A\) to \(B\) that do not pass through a given point \(P\) lying strictly between \(A\) and \(B\) on the segment \(AB\), find the shortest one.</em></p>
<p>By the theorem above every such curve is longer than \(|AB|\) (it is not the segment, as it misses \(P\)). On the other hand, a tiny detour around \(P\) gives curves whose lengths are as close to \(|AB|\) as we please. So the greatest lower bound of the lengths is \(|AB|\), but no admissible curve realises it: <strong>there is no shortest curve.</strong></p>
<p>Lesson: before looking for a minimiser, one must know (or prove) that it exists. In this course we mostly derive <em>necessary conditions</em> that a minimiser must satisfy, and then check the candidates.</p>`
      }
    ],
    activities: [
      quiz("a-solution", "Check your understanding: the proof", [
        single("q1", raw`What is \((1+p^2)(1+q^2)-(1+pq)^2\)?`,
          [raw`\((p-q)^2\)`, raw`\((p+q)^2\)`, raw`\(p^2q^2\)`, "0"], 0,
          "Expand: \\(1+p^2+q^2+p^2q^2-1-2pq-p^2q^2=p^2-2pq+q^2=(p-q)^2\\)."),
        single("q2", raw`In the proof, why does \(\int_{x_1}^{x_2}(1+k\,y'(x))\,dx\) not depend on the shape of the curve?`,
          [raw`because \(y'=0\)`,
           raw`because \(\int y'\,dx=y(x_2)-y(x_1)\) is determined by the end points`,
           raw`because \(k=0\)`,
           raw`because the integrand is constant`], 1,
          "By the fundamental theorem of calculus the integral of \\(y'\\) is the difference of the end values of \\(y\\), which are prescribed."),
        numeric("q3", "Find the length of the shortest admissible curve joining A = (0, 1) and B = (4, 4).", "", 5, 0.001, "It is the length of the segment \\(AB\\): \\(\\sqrt{4^2+3^2}=5\\)."),
        multiple("q4", "Which statements about the proof are correct?",
          ["It shows that the segment is the only minimiser in the class of C¹ graphs through A and B.",
           "It requires solving a differential equation for the minimiser.",
           "Inequality (2) becomes an equality exactly when p = q.",
           "The lower bound |AB| obtained for L[y] does not depend on the curve y."],
          [0, 2, 3],
          "No differential equation is used: the argument is a lower bound that is attained by one curve. The other three statements are exactly the key steps of the proof.")
      ])
    ]
    },


    {
    id: "m1-brachistochrone",
    title: "1.4 Solving the brachistochrone problem",
    estimatedMinutes: 40,
    basePath: "materials/module01/Lesson1.4/",
    body: raw`${book("§1.3, Task 1.3.4 (pp. 22–23); §1.4, Task 1.4.1 (p. 26)", "§1.5, Tasks 1.5.4–1.5.5 (pp. 24–27); §1.6, Task 1.6.3 (pp. 35–36)")}

<p>Now we return to Bernoulli's problem. Put the origin of coordinates at \(A\), direct the \(x\)-axis horizontally and the \(y\)-axis <em>vertically downwards</em>. Then \(A=(0,0)\), \(B=(l,h)\) with \(l>0\), \(h>0\), and \(y\) is the depth below \(A\).</p>

<h2>Step 1. The time functional</h2>
<p>Conservation of {{more:l4-energy|energy}} gives the speed of the body at depth \(y\): the kinetic energy gained equals the potential energy lost, \(\tfrac12mv^2=mgy\), so
\[
v=\sqrt{2gy}. \tag{3}
\]
The speed depends only on the depth: not on the mass of the body and not on the shape of the path. On a short piece of the path of length \(ds\) the speed is almost constant, so the piece is traversed in time \(dt=ds/v\). With \(ds=\sqrt{1+y'^2}\,dx\) (Lesson 1.2) the total time of descent along the curve \(y=y(x)\) is
\[
T[y]=\int_0^l\frac{\sqrt{1+y'(x)^2}}{\sqrt{2g\,y(x)}}\,dx. \tag{4}
\]
This is the functional to be minimised &mdash; a close relative of the length functional \(L\). A few remarks about the class of competing curves:</p>
<ul>
<li>\(y\) is continuous on \([0,l]\), \(y(0)=0\), \(y(l)=h\), \(y>0\) for \(x>0\), and \(y\) is of class \(C^1\) on \((0,l]\).</li>
<li>The derivative \(y'\) is <em>allowed to be infinite at \(A\)</em>: we shall see that the best curve leaves \(A\) vertically. The integrand in (4) is then unbounded near \(x=0\), but the integral still converges for reasonable curves ({{more:l4-improper|why}}).</li>
</ul>
<p>Example: for the straight segment \(y=hx/l\) the integral (4) can be computed exactly:
\[
T_{\text{line}}=\sqrt{\frac{2\,(l^2+h^2)}{g\,h}}.
\]
For \(l=h=1\) m this is \(2/\sqrt g\approx0.639\) s.</p>

<h2>Step 2. Bernoulli's idea: borrow a law from optics</h2>
<p>Imagine instead of the falling body a ray of light travelling in a medium in which the speed of light at depth \(y\) is \(v(y)=\sqrt{2gy}\). By Fermat's principle the ray follows the path of least time ({{more:l4-fermat|more on this}}). So the brachistochrone is the path of a light ray in such a medium &mdash; and the behaviour of light in layered media is easy to describe. The mathematics below does not depend on any physics of light; light is just a picture for the following lemma.</p>

<p><strong>Two layers.</strong> Suppose the plane is divided by a horizontal line into two layers in which the speeds are constant, \(v_1\) above and \(v_2\) below. Let \(P\) be a point above the line and \(Q\) a point below it. The fastest path from \(P\) to \(Q\) consists of two straight pieces (in a layer of constant speed, time is proportional to length, and the shortest path is a segment &mdash; Lesson 1.3) meeting at a point \(X\) of the dividing line. The only question is where \(X\) lies. Let \(\alpha_1\) and \(\alpha_2\) be the angles that the two pieces make with the vertical.</p>

<svg viewBox="0 0 440 300" role="img" aria-label="Refraction at a horizontal interface" style="max-width:100%;height:auto;display:block;margin:1em auto" fill="none" stroke="currentColor" stroke-width="1.5">
  <line x1="20" y1="150" x2="420" y2="150" opacity="0.5"/>
  <line x1="210" y1="50" x2="210" y2="260" stroke-dasharray="4 4" opacity="0.5"/>
  <path d="M80,40 L210,150 L370,260" stroke="#2b7bd6" stroke-width="2.5"/>
  <path d="M210,120 A30,30 0 0 0 187,131" stroke="#d6552b"/>
  <path d="M210,180 A30,30 0 0 0 235,167" stroke="#d6552b"/>
  <circle cx="80" cy="40" r="3.5" fill="currentColor"/><circle cx="210" cy="150" r="3.5" fill="currentColor"/><circle cx="370" cy="260" r="3.5" fill="currentColor"/>
  <g fill="currentColor" stroke="none" font-size="15" font-family="sans-serif">
    <text x="64" y="34">P</text><text x="216" y="168">X</text><text x="376" y="268">Q</text>
    <text x="168" y="112" fill="#d6552b">&#945;&#8321;</text><text x="238" y="190" fill="#d6552b">&#945;&#8322;</text>
    <text x="30" y="140" opacity="0.8">speed v&#8321;</text><text x="30" y="172" opacity="0.8">speed v&#8322;</text>
  </g>
</svg>

<blockquote><p><strong>Lemma (law of refraction).</strong> The path through \(X\) is the fastest if and only if
\[
\frac{\sin\alpha_1}{v_1}=\frac{\sin\alpha_2}{v_2}. \tag{5}
\]</p></blockquote>
<p>The proof is a one-variable calculus exercise ({{more:l4-snell|see here}}).</p>

<p><strong>Many layers.</strong> Cut the medium into many horizontal layers with constant speeds \(v_1,v_2,\dots\) The fastest path is a broken line, and (5) holds at <em>every</em> boundary between neighbouring layers (vary the crossing point at one boundary and keep all the others fixed). Hence the quantity \(\sin\alpha/v\) has the same value in all layers.</p>

<p><strong>Passing to the limit.</strong> Make the layers thinner and thinner, so that the layered speed approaches \(v(y)=\sqrt{2gy}\). The broken line approaches a smooth curve, and we arrive at the conclusion that along the fastest curve
\[
\frac{\sin\alpha}{\sqrt{2gy}}=\text{const}, \tag{6}
\]
where \(\alpha\) is the angle between the tangent to the curve and the vertical. This last step is a <em>heuristic</em> limit argument &mdash; it is how Bernoulli reasoned. What it really gives is a <strong>necessary condition</strong>: if a smooth fastest curve exists, it must satisfy (6). The general theory in the following modules will justify this condition rigorously (it is a special case of the Euler&ndash;Lagrange equation), so we can safely go on.</p>

<h2>Step 3. A differential equation</h2>
<p>The tangent direction of the curve is \((1,y')\), the vertical direction is \((0,1)\). Hence \(\cos\alpha=y'/\sqrt{1+y'^2}\) and \(\sin\alpha=1/\sqrt{1+y'^2}\). Condition (6) turns into \(1/\sqrt{y\,(1+y'^2)}=\text{const}\), that is,
\[
y\,\bigl(1+y'^2\bigr)=2R, \tag{7}
\]
where \(R>0\) is a constant (the factor 2 is chosen for convenience).</p>

<h2>Step 4. Solving the equation: the cycloid</h2>
<p>At the starting point \(y=0\), so (7) forces \(y'\to+\infty\): the curve leaves \(A\) vertically. This suggests introducing an angle \(\varphi\) by
\[
y'=\cot\frac{\varphi}{2},\qquad \varphi\to0^+\ \text{at } A.
\]
Then \(1+y'^2=1/\sin^2(\varphi/2)\), and (7) gives
\[
y=2R\sin^2\frac{\varphi}{2}=R\,(1-\cos\varphi).
\]
Differentiating, \(dy=R\sin\varphi\,d\varphi\), and therefore
\[
dx=\frac{dy}{y'}=R\sin\varphi\,\tan\frac\varphi2\,d\varphi=R\,(1-\cos\varphi)\,d\varphi ,
\]
because \(\sin\varphi\tan\tfrac\varphi2=2\sin^2\tfrac\varphi2=1-\cos\varphi\). Integrating and using \(x=0\) at \(\varphi=0\), we obtain the answer in parametric form:
\[
\boxed{\;x=R\,(\varphi-\sin\varphi),\qquad y=R\,(1-\cos\varphi)\;} \tag{8}
\]
You can check directly that (8) solves (7): \(y'=\dfrac{dy/d\varphi}{dx/d\varphi}=\dfrac{\sin\varphi}{1-\cos\varphi}=\cot\dfrac\varphi2\), and \(y(1+y'^2)=R(1-\cos\varphi)\big/\sin^2\tfrac\varphi2=2R\).</p>
<p>Curve (8) is a <strong>cycloid</strong>: the path of a point on the rim of a circle of radius \(R\) that rolls without slipping along the line \(y=0\) (the circle lies below the line, and the point starts at \(A\)). So the brachistochrone is an arc of a cycloid, with a cusp at \(A\) pointing upwards.</p>

<h2>Step 5. Fitting the end point \(B\)</h2>
<p>The cycloid (8) must pass through \(B=(l,h)\), so we need a value \(\varphi_2\) of the parameter and a radius \(R\) with
\[
R(\varphi_2-\sin\varphi_2)=l,\qquad R(1-\cos\varphi_2)=h .
\]
Dividing one equation by the other, we get an equation for \(\varphi_2\) alone:
\[
\frac{\varphi_2-\sin\varphi_2}{1-\cos\varphi_2}=\frac lh. \tag{9}
\]
The left-hand side increases strictly from \(0\) to \(+\infty\) when \(\varphi_2\) runs over \((0,2\pi)\) ({{more:l4-mono|proof}}). Therefore, <strong>for every \(l>0\) and \(h>0\) equation (9) has exactly one solution \(\varphi_2\in(0,2\pi)\)</strong>, and then \(R=h/(1-\cos\varphi_2)\). Equation (9) cannot be solved in closed form, but it is easily solved numerically. Some values:</p>
<table>
<thead><tr><th>\(l/h\)</th><th>\(\varphi_2\)</th><th>\(R/h\)</th><th>time along cycloid</th><th>time along segment</th></tr></thead>
<tbody>
<tr><td>0.5</td><td>1.401</td><td>1.203</td><td>1.537</td><td>1.581</td></tr>
<tr><td>1</td><td>2.412</td><td>0.573</td><td>1.826</td><td>2.000</td></tr>
<tr><td>\(\pi/2\approx1.571\)</td><td>\(\pi\)</td><td>0.500</td><td>2.221</td><td>2.633</td></tr>
<tr><td>2</td><td>3.508</td><td>0.517</td><td>2.523</td><td>3.162</td></tr>
<tr><td>4</td><td>4.376</td><td>0.752</td><td>3.795</td><td>5.831</td></tr>
</tbody>
</table>
<p><small>Times are measured in units of \(\sqrt{h/g}\).</small></p>
<p>Notice that for \(l/h>\pi/2\) we have \(\varphi_2>\pi\): the best curve first descends <em>below</em> the level of \(B\) (the lowest point of the cycloid is at \(\varphi=\pi\), depth \(2R\)) and only then rises to \(B\). It pays to go deeper to gain speed.</p>

<h2>Step 6. The time of descent</h2>
<p>Along the cycloid, \(ds=2R\sin\tfrac\varphi2\,d\varphi\) and, by (3), \(v=\sqrt{2gR(1-\cos\varphi)}=2\sqrt{gR}\,\sin\tfrac\varphi2\). Hence \(dt=ds/v=\sqrt{R/g}\,d\varphi\): the parameter \(\varphi\) grows <em>uniformly</em> in time, \(\varphi=t\sqrt{g/R}\), and the total time is
\[
T_{\min}=\varphi_2\sqrt{\frac Rg}=\frac{\varphi_2}{\sqrt{1-\cos\varphi_2}}\sqrt{\frac hg}.
\]
For \(l=h=1\) m this gives \(0.583\) s, against \(0.639\) s along the straight segment, a gain of about \(9\%\).</p>

<h2>Step 7. Try other curves</h2>
<p>Let us compare the cycloid with a simple family of competitors, the curves \(y=h\,(x/l)^p\), \(0<p\le1\), for \(l=h\). The value \(p=1\) is the straight segment. The first picture shows the shapes (the vertical axis points <em>up</em> here, so \(B\) is below \(A\)); the second shows the descent time (4) computed numerically for each \(p\).</p>
{{plot:family-shape}}
{{plot:family-time}}
<p>The time is smallest near \(p\approx0.5\), but even this best member of the family is slower than the cycloid (dashed line). That is typical: the cycloid is not in the family, and no member of any <em>particular</em> family can be expected to beat it.</p>

<h2>What exactly have we shown?</h2>
<ul>
<li>If a sufficiently smooth fastest curve exists, then it must be the cycloid arc (8) through \(A\) and \(B\): the only candidate.</li>
<li>We have <em>not</em> yet proved that this curve is indeed the fastest, nor that a fastest curve exists. Our argument was a heuristic derivation of a necessary condition. Putting it on a rigorous footing, and learning how to treat such problems in general, is the job of the calculus of variations.</li>
<li>The answer has a remarkable by-product: along a cycloid the time to the lowest point does not depend on the starting point ({{more:l4-hist|Huygens' tautochrone}}).</li>
</ul>
`,
    resources: [{ title: "Brachistochrone curve (Wikipedia)", description: "Solutions and history", url: "https://en.wikipedia.org/wiki/Brachistochrone_curve" }, { title: "Fermat's principle (Wikipedia)", description: "Least-time principle in optics", url: "https://en.wikipedia.org/wiki/Fermat%27s_principle" }, { title: "Snell’s law (Wikipedia)", description: "The law of refraction", url: "https://en.wikipedia.org/wiki/Snell%27s_law" }],
    plots: [
      {
        id: "family-shape",
        title: raw`Competing curves \(y=-x^p\) (units \(l=h=1\))`,
        caption: raw`Dashed: the straight segment from \(A=(0,0)\) to \(B=(1,-1)\). For smaller \(p\) the curve leaves \(A\) more steeply.`,
        x: { label: "x/l", min: 0, max: 1 },
        y: { label: "height relative to A, in units of h", min: -1.1, max: 0.1 },
        params: [
          { name: "p", label: raw`exponent \(p\)`, min: 0.2, max: 1, value: 0.5, step: 0.01, short: "p" }
        ],
        curves: [
          { expr: "-pow(x,p)", label: "curve", color: 0 },
          { expr: "-x", label: "straight segment", style: "dashed", color: 1 }
        ],
        animate: "p",
        animateSeconds: 8
      },
      {
        id: "family-time",
        title: raw`Descent time along \(y=x^p\) for \(l=h=1\)`,
        caption: raw`Time in units of \(\sqrt{h/g}\), computed numerically from (4). The segment (\(p=1\)) takes \(2\); the cycloid takes \(1.826\).`,
        x: { label: "exponent p", min: 0.2, max: 1, var: "p" },
        y: { label: "time", min: 1.7, max: 2.1 },
        params: [],
        curves: [
          { expr: "sqrt(2)*sum(k,0,399,sqrt(1+pow(pow((k+0.5)/400,2/p-2)/p,2)))/400", label: "time along y = x^p", color: 0 },
          { expr: "1.8257", label: "cycloid (fastest)", style: "dashed", color: 2 },
          { expr: "2", label: "straight segment", style: "dashed", color: 1 }
        ]
      }
    ],
    blocks: [
      {
        id: "l4-energy",
        kind: "refresher",
        title: "Reminder: conservation of energy",
        body: raw`
<p>For a body moving without friction in a gravitational field the sum of the kinetic energy \(\tfrac12mv^2\) and the potential energy is constant. If the body has descended by \(y\) below its starting point, its potential energy has decreased by \(mgy\), and its kinetic energy, which was zero at the start, has increased by the same amount: \(\tfrac12mv^2=mgy\). The force of the (smooth) wire is perpendicular to the motion and does no work.</p>`
      },
      {
        id: "l4-improper",
        kind: "detail",
        title: "Why the integral (4) is finite",
        body: raw`
<p>An integral of the type \(\int_0^l x^{-s}\,dx\) converges when \(s<1\) and diverges when \(s\ge1\). For the cycloid, near \(A\) we have \(y\approx\tfrac R2\varphi^2\) and \(x\approx\tfrac R6\varphi^3\), so \(y\sim x^{2/3}\), \(y'\sim x^{-1/3}\), and the integrand of (4) behaves like \(x^{-1/3}\cdot x^{-1/3}=x^{-2/3}\): the integral converges. For the straight segment the integrand behaves like \(x^{-1/2}\), again integrable.</p>
<p>A curve that leaves \(A\) horizontally, for instance \(y=x^2\), would take infinite time: the integrand behaves like \(1/x\). Physically: a body that starts at rest on a horizontal tangent never gets going.</p>`
      },
      {
        id: "l4-fermat",
        kind: "history",
        title: "Fermat's principle",
        body: raw`
<p>In 1662 Pierre de Fermat proposed that light travelling between two points follows the path that takes the least time. For homogeneous media this gives straight rays and the law of reflection; for two media it gives the law of refraction (5). In a medium where the speed depends on position, the same principle determines curved rays.</p>
<p>Bernoulli noticed that his problem is the same mathematical problem: only the speed function is different. This was one of the earliest examples of one mathematical idea serving two sciences, mechanics and optics.</p>`
      },
      {
        id: "l4-snell",
        kind: "proof",
        title: "Proof of the law of refraction",
        body: raw`
<p>Let \(P\) be at height \(a\) above the dividing line, \(Q\) at depth \(b\) below it, and let the horizontal distance between them be \(c\). If \(X\) is at horizontal distance \(s\) from the foot of the perpendicular from \(P\), the time is
\[
T(s)=\frac{\sqrt{a^2+s^2}}{v_1}+\frac{\sqrt{b^2+(c-s)^2}}{v_2}.
\]
This is an ordinary function of one real variable. Its derivative is
\[
T'(s)=\frac{s}{v_1\sqrt{a^2+s^2}}-\frac{c-s}{v_2\sqrt{b^2+(c-s)^2}}=\frac{\sin\alpha_1}{v_1}-\frac{\sin\alpha_2}{v_2},
\]
because \(s/\sqrt{a^2+s^2}=\sin\alpha_1\) and \((c-s)/\sqrt{b^2+(c-s)^2}=\sin\alpha_2\). The function \(T\) is convex (a sum of two convex functions) and tends to \(+\infty\) as \(s\to\pm\infty\); so it has exactly one minimum point, and it is the point where \(T'(s)=0\), i.e. where (5) holds. \(\square\)</p>`
      },
      {
        id: "l4-mono",
        kind: "proof",
        title: "Why equation (9) has exactly one solution",
        body: raw`
<p>Let \(G(\varphi)=\dfrac{\varphi-\sin\varphi}{1-\cos\varphi}\) for \(0<\varphi<2\pi\). As \(\varphi\to0^+\), \(G\approx\dfrac{\varphi^3/6}{\varphi^2/2}=\dfrac\varphi3\to0\); as \(\varphi\to2\pi^-\) the numerator tends to \(2\pi\) and the denominator to \(0\), so \(G\to+\infty\). Differentiating,
\[
G'(\varphi)=\frac{(1-\cos\varphi)^2-(\varphi-\sin\varphi)\sin\varphi}{(1-\cos\varphi)^2}
=\frac{2-2\cos\varphi-\varphi\sin\varphi}{(1-\cos\varphi)^2}
=\frac{2\sin\frac\varphi2\,\bigl(2\sin\frac\varphi2-\varphi\cos\frac\varphi2\bigr)}{(1-\cos\varphi)^2}.
\]
For \(0<\varphi\le\pi\) we have \(\cos\frac\varphi2\ge0\) and \(\tan\frac\varphi2>\frac\varphi2\), hence \(2\sin\frac\varphi2-\varphi\cos\frac\varphi2>0\). For \(\pi<\varphi<2\pi\) we have \(\cos\frac\varphi2<0\), so both terms are positive. Thus \(G'>0\) on \((0,2\pi)\): \(G\) is strictly increasing and continuous, with range \((0,\infty)\). Therefore every positive value \(l/h\) is taken exactly once. \(\square\)</p>
<p>Note that \(G(\pi)=\pi/2\): for \(l/h=\pi/2\) the point \(B\) is exactly the lowest point of the cycloid.</p>`
      },
      {
        id: "l4-hist",
        kind: "history",
        title: "The tautochrone",
        body: raw`
<p>Christiaan Huygens discovered, a few decades before Bernoulli's problem, that a body sliding down a cycloid reaches the lowest point in the same time no matter where on the curve it starts (the <em>tautochrone</em> property; a pendulum constrained to a cycloid is isochronous). One can see this from (8): the arc length measured from the lowest point (\(\varphi=\pi\)) is \(s=4R\cos\frac\varphi2\), and Newton's second law along the curve reduces to \(\ddot s=-\dfrac{g}{4R}\,s\), the equation of a harmonic oscillator, whose period does not depend on the amplitude.</p>
<p>Thus one and the same curve solves two quite different problems.</p>`
      }
    ],
    activities: [
      quiz("a-brachi", "Check your understanding: the brachistochrone", [
        numeric("q1", "A bead slides without friction along the straight segment from A = (0, 0) to B = (1, 1) (metres; y downwards). Take g = 9.81 m/s². How long does the descent take, in seconds?", "s", 0.639, 0.003, "\\(T_{\\text{line}}=\\sqrt{2(l^2+h^2)/(gh)}=\\sqrt{4/9.81}\\approx0.639\\) s."),
        single("q2", "What is the speed of a body that has descended by y from rest (no friction)?",
          [raw`\(\sqrt{2gy}\), regardless of the path and of the mass`, raw`\(gy\)`, raw`\(\sqrt{gy}\)`, raw`\(2gy\)`], 0,
          "Energy conservation: \\(\\tfrac12mv^2=mgy\\), hence \\(v=\\sqrt{2gy}\\)."),
        single("q3", "How does the brachistochrone leave the starting point A?",
          ["Horizontally", "Vertically", "At 45° to the horizontal", "It depends on the position of B"], 1,
          "From \\(y(1+y'^2)=2R\\) and \\(y(0)=0\\) we get \\(y'\\to\\infty\\) at \\(A\\): the tangent is vertical, whatever the position of \\(B\\)."),
        numeric("q4", "For which ratio l/h does the brachistochrone end exactly at its lowest point (that is, φ₂ = π)?", "", 1.5708, 0.001, "\\(\\dfrac{\\pi-\\sin\\pi}{1-\\cos\\pi}=\\dfrac\\pi2\\approx1.5708\\)."),
        multiple("q5", "Which statements are true?",
          ["The brachistochrone is an arc of a cycloid.",
           "The brachistochrone depends on the mass of the body.",
           "If l/h > π/2, the brachistochrone dips below the level of B before rising to B.",
           "The straight segment AB is the fastest path."],
          [0, 2],
          "The mass cancels in (3). The straight segment is not the fastest (see the table). The cycloid goes below the level of B exactly when \\(\\varphi_2>\\pi\\), i.e. \\(l/h>\\pi/2\\).")
      ])
    ]
    },


    {
    id: "m1-functions",
    title: "1.5 What is a function?",
    estimatedMinutes: 25,
    basePath: "materials/module01/Lesson1.5/",
    body: raw`${book("§1.1, Definition 1.1.1 (p. 7)", "§1.1, Definition 1.1.1 (p. 5)")}

<h2>Why return to the notion of function?</h2>
<p>The length \(L[y]\) and the time \(T[y]\) take a <em>function</em> (a curve) as input and return a <em>number</em>. To speak about such objects precisely we need the general notion of a function, in which the inputs and outputs need not be numbers. We recall it now, step by step.</p>

<h2>Functions in general</h2>
<blockquote><p><strong>Definition.</strong> Let \(X\) and \(Y\) be sets. A <strong>function</strong> \(f\) from \(X\) to \(Y\), written \(f\colon X\to Y\), is a rule that assigns to <em>every</em> element \(x\in X\) <em>exactly one</em> element \(f(x)\in Y\).</p></blockquote>
<ul>
<li>\(X\) is the <strong>domain</strong> of \(f\); \(Y\) is the set in which the values lie (the <em>codomain</em>); \(f(x)\) is the <strong>value</strong> of \(f\) at \(x\). We also write \(x\mapsto f(x)\).</li>
<li>The set of values actually taken, \(f(X)=\{f(x):x\in X\}\subseteq Y\), is the <strong>range</strong>.</li>
<li>&ldquo;Exactly one&rdquo; has two parts: every \(x\) gets a value, and no \(x\) gets two different values. Different inputs may share the same output.</li>
<li>Two functions are equal if they have the same domain and the same value at every point. In particular <strong>the domain is part of the definition</strong>: \(x\mapsto x^2\) on \([0,1]\) and \(x\mapsto x^2\) on \([-1,1]\) are different functions.</li>
</ul>
<p>The sets \(X\), \(Y\) can be anything. Examples:</p>
<ul>
<li>person \(\mapsto\) date of birth;</li>
<li>word \(\mapsto\) number of letters in it;</li>
<li>point \((x,y)\) of the plane \(\mapsto\) its distance \(\sqrt{x^2+y^2}\) from the origin;</li>
<li>real number \(x\mapsto x^2+1\).</li>
</ul>
<p>The rule &ldquo;\(x\mapsto\) the real number \(y\) with \(y^2=x\)&rdquo;, on the other hand, is <em>not</em> a function on \([0,\infty)\): for \(x=4\) it gives both \(2\) and \(-2\). (The rule \(x\mapsto\sqrt x\), the non-negative root, is.)</p>
<p>The notation and the vocabulary of sets, pairs and graphs that make this definition fully rigorous are recalled {{more:l5-sets|here}}.</p>

<h2>Numerical functions</h2>
<blockquote><p><strong>Definition.</strong> A function is <strong>numerical</strong> (real-valued) if its values are real numbers: \(f\colon X\to\mathbb R\).</p></blockquote>
<p>The most familiar case is a numerical function of one real variable, \(X\subseteq\mathbb R\), such as \(x^2\), \(\sin x\), \(1/x\) (domain: all \(x\ne0\)), or a function given by different formulas on different pieces. If \(X\) is a subset of the plane or of space we obtain functions of two or three variables, e.g. \(f(x,y)=x^2+y^2\). Functions with values that are not numbers also appear: for instance \(t\mapsto(x(t),y(t))\) assigns to a moment of time a point of the plane; it is a function \(\mathbb R\to\mathbb R^2\) &mdash; this is exactly a parametrised curve from Lesson 1.1.</p>
<p>The <strong>graph</strong> of a numerical function \(f\) on \(X\subseteq\mathbb R\) is the set of points \(\{(x,f(x)):x\in X\}\) of the plane. For a continuous function on an interval it is a curve. A set of points of the plane is the graph of some function of \(x\) exactly when every vertical line meets it at most once &mdash; this is why a circle is not a graph.</p>
<p>Play with the domain in the picture below: the function is always \(x\mapsto x^2\), but the domain is \([-2,d]\).</p>
{{plot:domain}}

<h2>Classes of functions</h2>
<p>In the calculus of variations one works with <em>sets of functions</em>, usually described by smoothness requirements. We have met their names already:</p>
<ul>
<li>\(C[a,b]\): all functions continuous on \([a,b]\) ({{more:l5-cont|what continuity means}});</li>
<li>\(C^1[a,b]\): functions with a continuous derivative on \([a,b]\); more generally \(C^k[a,b]\): continuous derivatives up to order \(k\).</li>
</ul>
<p>Every function in \(C^1[a,b]\) is also in \(C[a,b]\), because a differentiable function is continuous; thus \(C^1[a,b]\subset C[a,b]\), and similarly \(C^{k+1}\subset C^k\). Each of these classes is a set whose elements are <em>functions</em>. In the next lesson we study functions defined on such sets.</p>
`,
    resources: [{ title: "Function (mathematics) (Wikipedia)", description: "Definitions, domain, codomain, graph", url: "https://en.wikipedia.org/wiki/Function_(mathematics)" }],
    plots: [
      {
        id: "domain",
        title: raw`The domain is part of the function: \(x\mapsto x^2\) on \([-2,d]\)`,
        caption: raw`Move the slider \(d\). For \(d<-2\) the function would not be defined anywhere; for \(d=0\) only the left half of the parabola remains.`,
        x: { label: "x", min: -2, max: 2 },
        y: { label: "f(x)", min: -0.5, max: 4.5 },
        params: [
          { name: "d", label: raw`right end of the domain \(d\)`, min: -2, max: 2, value: 1, step: 0.05, short: "d" }
        ],
        curves: [
          { expr: "if(x<=d,x^2,nan)", label: "f on [-2, d]", color: 0 }
        ],
        markers: [{ x: "d", label: "d" }],
        animate: "d",
        animateSeconds: 6
      }
    ],
    blocks: [
      {
        id: "l5-sets",
        kind: "refresher",
        title: "Reminder: sets, pairs and the graph of a function",
        body: raw`
<p>\(x\in X\) means that \(x\) is an element of the set \(X\); \(X\subseteq Y\) means that every element of \(X\) is in \(Y\). A set is written \(\{x:\ \text{property of }x\}\). The set of real numbers is \(\mathbb R\); intervals: \([a,b]=\{x:a\le x\le b\}\), \((a,b)=\{x:a<x<b\}\).</p>
<p>The <em>Cartesian product</em> \(X\times Y\) is the set of all ordered pairs \((x,y)\) with \(x\in X\), \(y\in Y\); e.g. \(\mathbb R\times\mathbb R=\mathbb R^2\) is the plane.</p>
<p>The <em>graph</em> of \(f\colon X\to Y\) is the subset \(\Gamma_f=\{(x,f(x)):x\in X\}\) of \(X\times Y\). A subset \(G\subseteq X\times Y\) is the graph of some function exactly when for each \(x\in X\) there is exactly one pair in \(G\) with first component \(x\). This leads to the strictly formal definition: <em>a function is its graph</em>, a set of pairs with this property.</p>`
      },
      {
        id: "l5-cont",
        kind: "refresher",
        title: "Reminder: continuity",
        body: raw`
<p>A function \(f\) is <em>continuous at \(x_0\)</em> if \(f(x)\) is as close to \(f(x_0)\) as we wish whenever \(x\) is close enough to \(x_0\): for every \(\varepsilon>0\) there is \(\delta>0\) such that \(|f(x)-f(x_0)|<\varepsilon\) whenever \(|x-x_0|<\delta\). It is continuous on \([a,b]\) if it is continuous at every point. Intuitively: the graph has no jumps.</p>
<p>Two important facts: a function continuous on a closed interval \([a,b]\) is bounded and attains its largest and smallest values there; and every differentiable function is continuous.</p>`
      }
    ],
    activities: [
      quiz("a-functions", "Check your understanding: functions", [
        multiple("q1", "Which of these rules define a function (each input gets exactly one output)?",
          ["person → date of birth", raw`real number \(x\ge0\) → the real number \(y\) with \(y^2=x\)`, raw`real number \(x\) → \(x^2+1\)`, "word → number of letters in it"],
          [0, 2, 3],
          "For \\(x=4\\) the second rule gives both \\(2\\) and \\(-2\\), so it is not a function. The other three give exactly one output for each input."),
        single("q2", raw`Let \(f(x)=x^2\) on \([0,1]\) and \(g(x)=x^2\) on \([-1,1]\). Then`,
          ["f and g are the same function", "f and g are different functions, since their domains differ",
           "f and g are the same, because the formulas coincide", "neither is a function"], 1,
          "A function includes its domain. The formulas agree but the domains differ."),
        numeric("q3", raw`For \(f(x)=x^2-3x\) find \(f(4)\).`, "", 4, 0.001, "\\(16-12=4\\)."),
        single("q4", "Which set of points is NOT the graph of a function of x?",
          [raw`the parabola \(y=x^2\)`, raw`the unit circle \(x^2+y^2=1\)`, raw`the line \(y=2x+1\)`, "the x-axis"], 1,
          "A vertical line, e.g. x = 0, meets the circle at two points (0, 1) and (0, −1), so one x would have two values.")
      ])
    ]
    },

    {
    id: "m1-functionals",
    title: "1.6 Functionals: functions of functions",
    estimatedMinutes: 30,
    basePath: "materials/module01/Lesson1.6/",
    body: raw`${book("§1.1, Definition 1.1.1 and Task 1.1.1 (pp. 7–8)", "§1.1, Definition 1.1.1 and Task 1.1.1 (pp. 5–6)")}

<h2>Functions whose inputs are functions</h2>
<p>By the general definition of Lesson 1.5 nothing prevents the elements of the domain \(X\) from being <em>themselves functions</em>. Let \(\mathcal F\) be a set of functions &mdash; say \(C[a,b]\) or \(C^1[a,b]\). A rule that assigns something to every \(y\in\mathcal F\) can produce three different kinds of output.</p>

<h2>1. Function \(\to\) graph</h2>
<p>The rule \(y\mapsto\Gamma_y=\{(x,y(x)):a\le x\le b\}\) assigns to a function its graph: a set of points of the plane, a curve. We used this assignment silently whenever we said &ldquo;the curve \(y=y(x)\)&rdquo;. The output is a <em>curve</em>, not a number, so this rule is not a functional.</p>

<h2>2. Function \(\to\) function (operators)</h2>
<p>A rule that turns a function into another function is called an <strong>operator</strong>. Examples:</p>
<ul>
<li>differentiation \(D\colon C^1[a,b]\to C[a,b]\), \((Dy)(x)=y'(x)\);</li>
<li>integration \(I\colon C[a,b]\to C^1[a,b]\), \((Iy)(x)=\int_a^x y(t)\,dt\);</li>
<li>shift \((S_cy)(x)=y(x-c)\), multiplication by \(x\): \((My)(x)=x\,y(x)\), squaring \(y\mapsto y^2\).</li>
</ul>
<p>Choose \(y(x)=\sin(wx)\) and watch what the first two operators do to it:</p>
{{plot:operators}}

<h2>3. Function \(\to\) number (functionals)</h2>
<blockquote><p><strong>Definition.</strong> A <strong>functional</strong> \(J\) is said to be defined on a class \(\mathcal F\) of functions if a rule is given by which every function \(y\in\mathcal F\) is assigned a definite number \(J[y]\). The class \(\mathcal F\) is the <strong>domain</strong> of the functional.</p></blockquote>
<p>In other words, a functional is a numerical function whose domain is a set of functions. As for every function, <strong>both the rule and the domain must be specified.</strong> Square brackets, \(J[y]\), remind us that the argument is a whole function and not a number. Examples:</p>
<table>
<thead><tr><th>Functional</th><th>Rule</th><th>Natural domain</th></tr></thead>
<tbody>
<tr><td>value at a point \(x_0\)</td><td>\(J[y]=y(x_0)\)</td><td>\(C[a,b]\)</td></tr>
<tr><td>integral (area under the graph if \(y\ge0\))</td><td>\(S[y]=\int_a^b y\,dx\)</td><td>\(C[a,b]\)</td></tr>
<tr><td>largest absolute value</td><td>\(\|y\|=\max_{a\le x\le b}|y(x)|\)</td><td>\(C[a,b]\)</td></tr>
<tr><td>length of the graph</td><td>\(L[y]=\int_a^b\sqrt{1+y'^2}\,dx\)</td><td>\(C^1[a,b]\)</td></tr>
<tr><td>time of descent</td><td>\(T[y]=\int_0^l\dfrac{\sqrt{1+y'^2}}{\sqrt{2gy}}\,dx\)</td><td>the class of Lesson 1.4</td></tr>
<tr><td>mean square slope</td><td>\(J[y]=\int_a^b y'^2\,dx\)</td><td>\(C^1[a,b]\)</td></tr>
</tbody>
</table>
<p>Note how the domain matters: \(L\) needs \(y'\) and so cannot be evaluated on a merely continuous function (think of \(y=|x|\) at \(0\), or of \(x\sin(1/x)\) from Lesson 1.2); and \(T\) makes sense only for curves with \(y>0\) for \(x>0\) and a convergent integral.</p>
<p>Some values. For the functional \(S[y]=\int_0^1y\,dx\): \(S[x]=\tfrac12\), \(S[x^2]=\tfrac13\), \(S[\cos]=\sin 1\approx0.841\). For \(L\) on \([0,1]\): \(L[x]=\sqrt2\), the length of the diagonal of the unit square. The functionals \(y\mapsto y(x_0)\) and \(S\) are special, because they are {{more:l6-linear|linear}}; \(L\) and \(T\) are not.</p>

<h2>Curves and functions: two views of the same thing</h2>
<p>The length is naturally a number attached to a <em>curve</em>; formula (1) of Lesson 1.2 expresses it through the <em>function</em> whose graph the curve is. The two views are linked by the assignment \(y\mapsto\Gamma_y\) from item 1: we first draw the graph, then measure the curve. This is why one may speak either of &ldquo;functionals on curves&rdquo; (as Bernoulli did) or of &ldquo;functionals on functions&rdquo; (as we do).</p>

<h2>The idea that makes everything work</h2>
<p>A functional becomes an ordinary function if we restrict it to a family of functions that depends on a number. In Lesson 1.2 we took the family \(y_a(x)=a\sin(n\pi x)\) and studied the <em>function of the number \(a\)</em>
\[
\varphi(a)=L[y_a],
\]
whose graph you saw there; it has its smallest value at \(a=0\), where \(y_a\) is the segment. Remember this construction: if \(y_0\) minimises a functional \(J\), then for any fixed function \(h\) that vanishes at the end points the ordinary function \(\varphi(a)=J[y_0+a\,h]\) has a minimum at \(a=0\), and so \(\varphi'(0)=0\). Reading off the consequences of this simple observation is how the necessary conditions for a minimum of a functional will be derived later in the course.</p>

<h2>Looking back and forward</h2>
<p>We can now state both problems of this module in the same language.</p>
<ul>
<li><strong>Shortest curve.</strong> Minimise the functional \(L\) on the class \(\mathcal A=\{y\in C^1[x_1,x_2]:y(x_1)=y_1,\ y(x_2)=y_2\}\). Solution: the linear function through \(A\) and \(B\).</li>
<li><strong>Brachistochrone.</strong> Minimise the functional \(T\) on the class of curves from \(A\) to \(B\). Candidate for the solution: the cycloid arc (8).</li>
</ul>
<p>A problem of finding a function on which a given functional attains its smallest (or largest) value is a <strong>variational problem</strong>, and its solutions are called <strong>extremals</strong>. To make sense of a <em>local</em> minimum we shall need to say what it means for two functions to be &ldquo;close&rdquo; to each other, a notion that has no counterpart for numbers alone. This is where we go next.</p>
`,
    resources: [{ title: "Functional (mathematics) (Wikipedia)", description: "Functionals and their examples", url: "https://en.wikipedia.org/wiki/Functional_(mathematics)" }, { title: "Calculus of variations (Wikipedia)", description: "Overview of the subject", url: "https://en.wikipedia.org/wiki/Calculus_of_variations" }],
    plots: [
      {
        id: "operators",
        title: raw`Two operators applied to \(y=\sin(wx)\)`,
        caption: raw`Solid: \(y\). Dashed: the derivative \(Dy=y'=w\cos wx\) and the integral \(Iy=\int_0^xy\,dt=(1-\cos wx)/w\). The output of an operator is again a function.`,
        x: { label: "x", min: 0, max: 6.2832 },
        y: { label: "" },
        params: [
          { name: "w", label: raw`frequency \(w\)`, min: 0.5, max: 4, value: 1, step: 0.1, short: "w" }
        ],
        curves: [
          { expr: "sin(w*x)", label: "y", color: 0 },
          { expr: "w*cos(w*x)", label: "Dy = y'", style: "dashed", color: 1 },
          { expr: "(1-cos(w*x))/w", label: "Iy = integral of y from 0 to x", style: "dashed", color: 2 }
        ],
        animate: "w",
        animateSeconds: 8
      }
    ],
    blocks: [
      {
        id: "l6-linear",
        kind: "detail",
        title: "Linear functionals",
        body: raw`
<p>A functional \(J\) on a class of functions closed under addition and multiplication by numbers is <em>linear</em> if
\[
J[y_1+y_2]=J[y_1]+J[y_2],\qquad J[\alpha y]=\alpha J[y]
\]
for all functions \(y_1,y_2\) of the class and all numbers \(\alpha\). Evaluation \(y\mapsto y(x_0)\) and the integral \(\int_a^by\,dx\) are linear. The length is not: for \(y=x\) on \([0,1]\) we have \(L[2y]=\sqrt5\ne2\sqrt2=2L[y]\). Linearity is the same property as the superposition principle you will meet in boundary problems later.</p>`
      }
    ],
    activities: [
      quiz("a-functionals", "Check your understanding: functionals", [
        multiple("q1", raw`Which of the following are functionals on \(C[0,1]\)?`,
          [raw`\(y\mapsto y(1/2)\)`, raw`\(y\mapsto y'\)`, raw`\(y\mapsto\int_0^1y^2\,dx\)`, raw`\(y\mapsto\) the graph of \(y\)`, raw`\(y\mapsto\max y\)`],
          [0, 2, 4],
          "A functional assigns a number. The derivative gives a function (and is not even defined on all of C[0,1]); the graph is a set of points."),
        numeric("q2", raw`Let \(S[y]=\int_0^1y\,dx\). Find \(S[y]\) for \(y(x)=x^2\).`, "", 0.3333, 0.001, "\\(\\int_0^1x^2\\,dx=\\tfrac13\\)."),
        numeric("q3", raw`Let \(J[y]=y(2)\). Find \(J[y]\) for \(y(x)=x^3-x\).`, "", 6, 0.001, "\\(2^3-2=6\\)."),
        numeric("q4", raw`Find the length \(L[y]\) of the graph of \(y=x\) on \([0,1]\).`, "", 1.4142, 0.001, "\\(L=\\int_0^1\\sqrt{1+1}\\,dx=\\sqrt2\\approx1.4142\\)."),
        single("q5", raw`Differentiation \(y\mapsto y'\) is`,
          ["a functional", "an operator: it turns a function into a function", "a graph", "neither of these"], 1,
          "Its output is again a function, not a number.")
      ])
    ]
    },

      ],
      /* weight 100 while this is the only module: rebalance when more modules and a final assessment are added */
      assessment: {
        id: "module1-assessment", type: "quiz", title: "Module 1 assessment",
        description: "Eight questions on the whole module. The result counts towards the final score.", contributesToTotal: true, weight: 100,
        questions: [
            single("t1", "Bernoulli's brachistochrone problem asks for",
              ["the straight segment joining A to B", "the curve along which a body, sliding from rest under gravity, descends from A to B in the least time",
               "the curve of the least length between A and B", "the speed of the body at B"], 1,
              "The unknown is the curve of fastest descent."),
            numeric("t2", "Find the length of the shortest admissible curve joining A = (1, 2) and B = (7, 10).", "", 10, 0.001, "The segment: \\(\\sqrt{6^2+8^2}=10\\)."),
            single("t3", raw`For \(p=y'(x)\) and the chord slope \(q=k\), which inequality is the key to the proof that the segment is shortest?`,
              [raw`\(\sqrt{1+p^2}\ge\dfrac{1+pq}{\sqrt{1+q^2}}\)`, raw`\(\sqrt{1+p^2}\le\dfrac{1+pq}{\sqrt{1+q^2}}\)`, raw`\(\sqrt{1+p^2}\ge p\,q\)`, raw`\(\sqrt{1+p^2}\ge 1+pq\)`], 0,
              "It is a lower bound whose integral depends only on the end points, with equality for p = q."),
            numeric("t4", "A bead slides without friction along the straight segment from A = (0, 0) to B = (2, 2) (metres, y downwards). With g = 9.81 m/s², find the time in seconds.", "s", 0.903, 0.005, "\\(T=\\sqrt{2(l^2+h^2)/(gh)}=\\sqrt{2\\cdot8/(9.81\\cdot2)}=\\sqrt{16/19.62}\\approx0.903\\) s."),
            multiple("t5", "Which statements about the brachistochrone are correct?",
              ["It is an arc of a cycloid.", "It leaves the starting point vertically.", "It depends on the mass of the body.", "It is always the straight segment AB."],
              [0, 1],
              "The mass cancels from the speed formula; the straight segment is not the fastest."),
            single("t6", raw`Which of the following is a functional on \(C^1[0,1]\)?`,
              [raw`\(y\mapsto y'\)`, raw`\(y\mapsto\int_0^1y'(x)^2\,dx\)`, raw`\(y\mapsto\) the graph of \(y\)`, raw`\(y\mapsto y+x\)`], 1,
              "Only the second rule assigns a number to each function."),
            single("t7", raw`The functions \(f(x)=x^2\) on \([0,1]\) and \(g(x)=x^2\) on \([0,2]\) are`,
              ["equal", "different, because they have different domains", "both not functions", "equal, because their graphs are parabolas"], 1,
              "The domain is part of the definition of a function."),
            multiple("t8", "Which statements about the shortest-curve problem are correct?",
              ["The straight segment is the unique minimiser of L in the class of C¹ graphs through A and B.",
               "The proof requires solving a differential equation.",
               "The value of ∫(1 + k y′) dx is the same for all admissible curves.",
               "A curve that avoids a point of the segment AB can be shorter than AB."],
              [0, 2],
              "The proof uses an elementary inequality, and the integral depends only on the end points. No curve is shorter than the segment.")
          ]
      }
    }
  ],
  finalAssessment: null   // added when the remaining modules are written
};
