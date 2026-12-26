export const bcoc134 = {
  code: "BCOC-134",
  title: "Business Mathematics and Statistics",
  credits: 6,
  category: "Discipline Specific Core (DSC)",
  officialBlocks: "6 Blocks • 18 Units (Part A: 11, Part B: 7)",
  description:
    "Part A Business Mathematics — matrices, determinants, inverse, differential calculus and business applications, interest and discounting. Part B Business Statistics — central tendency, dispersion, correlation, regression, index numbers and time series.",
  chapters: [
    {
      id: "bcoc134-ch1",
      number: 1,
      title: "Matrices, Determinants & Inverse",
      summary: "Matrix types and operations, determinants, Cramer's rule, inverse of a matrix and business applications including input-output analysis.",
      topics: [
        {
          id: "bcoc134-t1",
          title: "Matrices: Types, Operations & Business Applications",
          content: `A matrix is a rectangular arrangement of numbers in rows and columns. Order m × n means m rows and n columns. A matrix with the same number of rows and columns is square; the elements aij lie in row i and column j.

Types: row matrix (one row), column matrix (one column), square matrix, diagonal matrix (all non-diagonal elements zero), scalar matrix (diagonal elements equal), identity/unit matrix (diagonal elements 1, others 0), null/zero matrix, transpose (rows and columns interchanged), symmetric (A = A'), skew-symmetric (A' = −A) and inverse (A A⁻¹ = I).

Operations:
- Addition/subtraction: only if orders are the same; add corresponding elements.
- Scalar multiplication: multiply every element by the scalar.
- Matrix multiplication: A (m × n) × B (n × p) is defined only when columns of A = rows of B; result is m × p. Element cij = sum of row i of A × column j of B. Matrix multiplication is generally not commutative.

Business application examples:
- A shopkeeper's purchases from different suppliers can be written as a matrix; multiplying by a price column vector gives each supplier's bill.
- Input-output analysis (Leontief model): if A is the input coefficient matrix and D is final demand, total output X = (I − A)⁻¹ D, where I is the identity matrix. It shows how industries depend on each other.
- Solving a system of linear equations (AX = B) gives sales, production or cost values.`,
          mnemonic: "Matrix multiplication: Row × Column; columns of first must equal rows of second.",
          example: "If A = [[2, 3]] (1×2) and B = [[4], [5]] (2×1), then AB = [2×4 + 3×5] = [23].",
          keyFormulas: [
            "A (m×n) × B (n×p) = C (m×p), cij = Σk aik bkj",
            "(A')' = A; (AB)' = B'A'",
            "Input-Output: X = (I − A)⁻¹ D",
          ],
          flashcards: [
            { front: "When can two matrices be multiplied?", back: "When the number of columns of the first matrix equals the number of rows of the second matrix." },
            { front: "What is a scalar matrix?", back: "A diagonal matrix in which all diagonal elements are equal (e.g., 3I)." },
          ],
          quiz: [
            {
              id: "q134-1",
              question: "If A is of order 2 × 3 and B is of order 3 × 4, the order of AB is:",
              options: ["3 × 3", "2 × 4", "4 × 2", "Not defined"],
              correctIndex: 1,
              explanation: "Columns of A (3) = rows of B (3), so multiplication is possible; the result has rows of A (2) and columns of B (4): 2 × 4.",
            },
            {
              id: "q134-2",
              question: "A square matrix in which all non-diagonal elements are zero is called:",
              options: ["Row matrix", "Diagonal matrix", "Null matrix", "Symmetric matrix"],
              correctIndex: 1,
              explanation: "A diagonal matrix has non-zero elements only on the principal diagonal; all other elements are zero.",
            },
          ],
        },
        {
          id: "bcoc134-t2",
          title: "Determinants, Cramer's Rule & Inverse of a Matrix",
          content: `A determinant is a scalar value associated with a square matrix. For A = [[a, b], [c, d]], |A| = ad − bc. For a 3×3 matrix, expand along the first row: |A| = a(ei − fh) − b(di − fg) + c(dh − eg).

Properties: |A'| = |A|; interchanging two rows/columns changes the sign; if two rows/columns are identical or proportional, |A| = 0; multiplying a row/column by k multiplies the determinant by k; |AB| = |A||B|; if one row/column is a sum, the determinant can be split; adding a multiple of one row to another does not change the determinant.

Cramer's rule for two equations a1x + b1y = c1, a2x + b2y = c2:
D = a1b2 − a2b1; Dx = c1b2 − c2b1; Dy = a1c2 − a2c1; x = Dx/D, y = Dy/D (if D ≠ 0). If D = 0 and Dx, Dy are non-zero, the system is inconsistent; if D = Dx = Dy = 0, it has infinitely many solutions.

Inverse of a square matrix A exists only if |A| ≠ 0 (non-singular). A⁻¹ = adj(A) / |A|, where adj(A) is the transpose of the cofactor matrix. Cofactor Cij = (−1)^(i+j) × minor Mij. For 2×2, A⁻¹ = (1/(ad − bc)) [[d, −b], [−c, a]]. Verification: A A⁻¹ = A⁻¹ A = I.

For 3×3 inverse: find |A|, cofactors, adjugate (transpose of cofactor matrix), then divide by |A|.`,
          mnemonic: "Inverse = Adjoint ÷ Determinant; Adjoint = Transpose of Cofactors.",
          example: "Solve 2x + 5y = 1, 3x + 2y = 7 by Cramer's rule: D = 4 − 15 = −11; Dx = 2 − 35 = −33; Dy = 14 − 3 = 11; x = 3, y = −1.",
          keyFormulas: [
            "2×2 inverse: A⁻¹ = 1/(ad − bc) [[d, −b], [−c, a]]",
            "3×3 inverse: A⁻¹ = adj(A) / |A|; adj(A) = (cofactor matrix)'",
            "Cramer: x = Dx/D, y = Dy/D",
          ],
          flashcards: [
            { front: "When does a matrix have an inverse?", back: "Only when it is square and its determinant is non-zero (non-singular)." },
            { front: "If |A| = 0 for a square matrix, what is it called?", back: "A singular matrix; it has no inverse." },
          ],
          quiz: [
            {
              id: "q134-3",
              question: "The determinant of A = [[3, 4], [2, 5]] is:",
              options: ["23", "7", "15", "−7"],
              correctIndex: 1,
              explanation: "|A| = (3)(5) − (4)(2) = 15 − 8 = 7.",
            },
            {
              id: "q134-4",
              question: "If a system of equations has D = 0 and Dx ≠ 0, the system has:",
              options: ["A unique solution", "No solution", "Infinite solutions", "Exactly two solutions"],
              correctIndex: 1,
              explanation: "D = 0 with any numerator determinant non-zero makes the equations inconsistent, so there is no solution.",
            },
          ],
        },
      ],
    },
    {
      id: "bcoc134-ch2",
      number: 2,
      title: "Differential Calculus & Optimisation",
      summary: "Functions, limits, differentiation rules and applications to cost, revenue, profit and elasticity.",
      topics: [
        {
          id: "bcoc134-t3",
          title: "Functions, Limits & Differentiation Rules",
          content: `A function y = f(x) assigns exactly one output to each input in its domain. Types: linear (y = mx + c), quadratic (ax² + bx + c), polynomial, exponential (eˣ), logarithmic (log x) and rational functions. Demand, cost, revenue and profit functions are common business functions.

Limit: lim(x→a) f(x) is the value f(x) approaches as x approaches a. Techniques: direct substitution, factorisation, rationalisation and division by the highest power for limits at infinity. L'Hôpital's rule applies to 0/0 or ∞/∞ forms.

Derivative: dy/dx = lim(h→0) [f(x+h) − f(x)]/h measures the instantaneous rate of change. Standard derivatives: d/dx(xⁿ) = n xⁿ⁻¹; d/dx(eˣ) = eˣ; d/dx(log x) = 1/x; d/dx(constant) = 0. Rules:
- Product: (uv)' = u'v + uv'.
- Quotient: (u/v)' = (u'v − uv')/v².
- Chain: dy/dx = dy/du × du/dx.
- Parametric: dy/dx = (dy/dt)/(dx/dt).
- Implicit: differentiate both sides with respect to x and solve for dy/dx.

Economic applications: marginal cost MC = dC/dQ, marginal revenue MR = dR/dQ, marginal profit = dπ/dQ; price elasticity of demand η = (dQ/dP) × (P/Q) (absolute value > 1 elastic, < 1 inelastic).`,
          mnemonic: "Power Rule: bring power down, reduce power by one. Chain Rule: outside derivative × inside derivative.",
          example: "If C(x) = 4,000 + 10x + 0.05x², then MC = dC/dx = 10 + 0.1x; at x = 100, MC = ₹20 per unit.",
          keyFormulas: [
            "d/dx(xⁿ) = n xⁿ⁻¹; d/dx(uv) = u'v + uv'; d/dx(u/v) = (u'v − uv')/v²",
            "dy/dx = dy/du × du/dx (chain rule)",
            "Elasticity η = (dQ/dP) × (P/Q)",
          ],
          flashcards: [
            { front: "What is marginal cost?", back: "The derivative of the total cost function with respect to output: MC = dC/dQ." },
            { front: "State the quotient rule.", back: "d/dx(u/v) = (u'v − uv')/v², where v ≠ 0." },
          ],
          quiz: [
            {
              id: "q134-5",
              question: "The derivative of y = x³ + 5x² − 7x + 4 with respect to x is:",
              options: ["3x² + 10x − 7", "3x² + 5x − 7", "x² + 10x − 7", "3x² + 10x + 4"],
              correctIndex: 0,
              explanation: "Apply the power rule term by term: 3x² + 10x − 7; the derivative of the constant 4 is zero.",
            },
            {
              id: "q134-6",
              question: "If total revenue R = 100Q − 2Q², marginal revenue at Q = 10 is:",
              options: ["80", "60", "100", "20"],
              correctIndex: 1,
              explanation: "MR = dR/dQ = 100 − 4Q. At Q = 10, MR = 100 − 40 = 60.",
            },
          ],
        },
        {
          id: "bcoc134-t4",
          title: "Maxima, Minima & Business Optimisation",
          content: `A function is increasing where f'(x) > 0 and decreasing where f'(x) < 0. Critical points occur where f'(x) = 0 or f'(x) does not exist. First derivative test: if f' changes from positive to negative at c, f has a local maximum at c; negative to positive means local minimum. Second derivative test: if f'(c) = 0 and f''(c) < 0, local maximum; if f''(c) > 0, local minimum; if f''(c) = 0, test is inconclusive.

Profit maximisation: profit π(Q) = R(Q) − C(Q). First-order condition MR = MC (dπ/dQ = 0); second-order condition d²π/dQ² < 0 (MR' < MC'). Revenue is maximised where MR = 0 and d²R/dQ² < 0. Cost is minimised where MC = 0 and d²C/dQ² > 0, or average cost is minimised where MC = AC.

Break-even analysis: Break-even point (BEP) is where total revenue = total cost (profit = 0). Contribution = Selling Price − Variable Cost per unit; BEP (units) = Fixed Cost ÷ Contribution per unit; BEP (sales value) = Fixed Cost ÷ P/V ratio; Margin of Safety = Actual Sales − Break-even Sales; P/V ratio = Contribution ÷ Sales × 100. Required sales for target profit = (Fixed Cost + Target Profit) ÷ Contribution per unit.

Steps for word problems: (1) write demand/price relation, (2) form R = P×Q, (3) form C = Fixed + Variable cost, (4) write π = R − C, (5) differentiate, set to zero, (6) verify second derivative, (7) find price from demand function and maximum profit.`,
          mnemonic: "Profit Max: MR = MC and MC cuts MR from below (π'' < 0). BEP = Fixed Cost ÷ Contribution.",
          example: "Demand Q = 1,200 − 20P → P = 60 − Q/20; R = 60Q − Q²/20. With C = 4,000 + 10Q + 0.05Q², π = 50Q − 0.1Q² − 4,000. π' = 50 − 0.2Q = 0 → Q = 250; P = 60 − 12.5 = ₹47.50; maximum profit = 12,500 − 6,250 − 4,000 = ₹2,250. π'' = −0.2 < 0, so maximum.",
          keyFormulas: [
            "Profit π = R − C; maximum when dπ/dQ = 0 and d²π/dQ² < 0 (MR = MC)",
            "BEP (units) = Fixed Cost ÷ (Selling Price − Variable Cost per unit)",
            "BEP (₹) = Fixed Cost ÷ P/V Ratio; P/V Ratio = Contribution ÷ Sales × 100",
            "Margin of Safety = Actual Sales − Break-even Sales",
          ],
          flashcards: [
            { front: "State the first and second order conditions for profit maximisation.", back: "First order: MR = MC (dπ/dQ = 0). Second order: d²π/dQ² < 0." },
            { front: "What is contribution margin?", back: "Selling price per unit minus variable cost per unit; it contributes towards fixed cost and profit." },
          ],
          quiz: [
            {
              id: "q134-7",
              question: "If fixed cost is ₹90,000, selling price ₹75 and variable cost ₹45 per unit, the break-even point in units is:",
              options: ["1,200 units", "2,000 units", "3,000 units", "1,500 units"],
              correctIndex: 2,
              explanation: "Contribution = 75 − 45 = ₹30. BEP = 90,000 ÷ 30 = 3,000 units.",
            },
            {
              id: "q134-8",
              question: "At a local maximum of f(x), the second derivative f''(x) is:",
              options: ["Positive", "Zero", "Negative", "Undefined always"],
              correctIndex: 2,
              explanation: "For a local maximum, f'(x) = 0 and f''(x) < 0 (the curve is concave downward).",
            },
          ],
        },
      ],
    },
    {
      id: "bcoc134-ch3",
      number: 3,
      title: "Mathematics of Finance",
      summary: "Simple interest, compound interest, growth with changing rates, present value, annuity and discounting.",
      topics: [
        {
          id: "bcoc134-t5",
          title: "Simple & Compound Interest, Present Value & Annuity",
          content: `Simple interest: SI = P × n × i; Amount A = P(1 + ni), where P = principal, n = years (or months/12), i = annual rate as decimal.

Compound interest: interest is added to principal each period, so interest earns interest. Amount A = P(1 + i)ⁿ; Compound Interest CI = A − P. If rates differ each year: A = P(1 + i₁)(1 + i₂)(1 + i₃)… If compounding is m times a year: A = P(1 + i/m)^(mn). Effective annual rate = (1 + i/m)^m − 1. For continuous compounding, A = P e^(rt).

Present value (discounting) is the reverse of compounding: PV = A / (1 + i)ⁿ = A(1 + i)^(-n). Net Present Value = PV of inflows − Initial investment.

Annuity: a series of equal payments at regular intervals. Future value of an ordinary annuity (end of each period): FV = C × [((1 + i)ⁿ − 1) / i]. Present value of an ordinary annuity: PV = C × [(1 − (1 + i)^(-n)) / i]. Annuity due (beginning of period) values are (1 + i) times the ordinary annuity values. Perpetuity PV = C / i.

Compound growth rate: if a quantity grows from V₀ to Vₙ in n years, CAGR = (Vₙ/V₀)^(1/n) − 1. Rule of 72: money doubles in approximately 72 ÷ annual interest rate years.`,
          mnemonic: "Compounding goes forward (P → A); Discounting comes backward (A → PV).",
          example: "₹5,00,000 at 9% compounded annually for 5 years: A = 5,00,000 × (1.09)^5 = 5,00,000 × 1.538624 = ₹7,69,312 (approx.). At 10% simple interest for 5 years: A = 5,00,000 + 5,00,000 × 0.10 × 5 = ₹7,50,000. Compounding gives ₹19,312 more.",
          keyFormulas: [
            "SI = Pni; A = P(1 + ni)",
            "A = P(1 + i)ⁿ; CI = A − P; PV = A/(1 + i)ⁿ",
            "Annuity FV = C[((1 + i)ⁿ − 1)/i]; Annuity PV = C[(1 − (1 + i)^(-n))/i]",
            "CAGR = (Ending Value ÷ Beginning Value)^(1/n) − 1",
          ],
          flashcards: [
            { front: "Write the compound interest formula with different yearly rates.", back: "A = P(1 + i₁)(1 + i₂)…(1 + iₙ), where each i is that year's rate as a decimal." },
            { front: "What is the present value of ₹1,00,000 receivable after 2 years at 10% p.a.?", back: "PV = 1,00,000 ÷ (1.10)² = ₹82,644.63 (approx.)." },
          ],
          quiz: [
            {
              id: "q134-9",
              question: "The compound interest on ₹10,000 at 10% per annum for 2 years (compounded annually) is:",
              options: ["₹2,000", "₹2,100", "₹2,200", "₹1,900"],
              correctIndex: 1,
              explanation: "A = 10,000 × (1.10)² = ₹12,100; CI = 12,100 − 10,000 = ₹2,100.",
            },
            {
              id: "q134-10",
              question: "The process of finding the present value of a future amount is called:",
              options: ["Compounding", "Discounting", "Annuity", "Amortisation"],
              correctIndex: 1,
              explanation: "Discounting converts a future sum into its equivalent value today using PV = A/(1 + i)ⁿ.",
            },
          ],
        },
      ],
    },
    {
      id: "bcoc134-ch4",
      number: 4,
      title: "Business Statistics & Time-Based Data",
      summary: "Central tendency, dispersion, correlation, regression, index numbers and time series.",
      topics: [
        {
          id: "bcoc134-t6",
          title: "Central Tendency & Measures of Dispersion",
          content: `Statistics is the collection, organisation, presentation, analysis and interpretation of numerical data. It is used in business for demand forecasting, quality control, finance, marketing research and government policy. Limitations: it studies aggregates, not individuals; results can be misused; data must be homogeneous and comparable.

Measures of central tendency:
- Arithmetic Mean (AM): AM = Σx/n (ungrouped) or Σfx/Σf (grouped). AM = Σf d/Σf + A using assumed mean A and d = x − A. Affected by extreme values.
- Median: middle value when data are arranged; for grouped data, Median = L + [(N/2 − cf)/f] × h. Not affected by extreme values.
- Mode: most frequent value; for grouped data, Mode = L + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h. Empirical relation: Mode = 3 Median − 2 Mean.
- Geometric Mean (GM) = (x₁x₂…xₙ)^(1/n), useful for growth rates; Harmonic Mean (HM) = n/Σ(1/x), useful for average speed/rates. AM ≥ GM ≥ HM; GM² = AM × HM for two numbers.
- Quartiles: Q₁ = L + [(N/4 − cf)/f] × h; Q₃ = L + [(3N/4 − cf)/f] × h; QD = (Q₃ − Q₁)/2.

Dispersion measures the spread of data around the average:
- Range = L − S (or H − L).
- Quartile Deviation = (Q₃ − Q₁)/2.
- Mean Deviation = Σ|x − mean|/n (or from median).
- Variance σ² = Σ(x − x̄)²/n (population) or Σf(x − x̄)²/Σf; sample variance divides by n − 1.
- Standard Deviation σ = √variance; Coefficient of Variation CV = (σ / x̄) × 100%. A lower CV means more consistent/homogeneous data.
- For grouped data, use midpoints x and formula σ = √[(Σfx²/Σf) − (Σfx/Σf)²].`,
          mnemonic: "Mean = balance point, Median = middle, Mode = most repeated. CV = SD ÷ Mean × 100.",
          example: "Sales (₹ lakh): 24, 28, 20, 30, 26, 22, 40, 10. Mean = 200/8 = 25; arranged: 10, 20, 22, 24, 26, 28, 30, 40 → Median = (24 + 26)/2 = 25. Deviations from 25: −1, 3, −5, 5, 1, −3, 15, −15; squares: 1+9+25+25+1+9+225+225 = 520; variance = 520/8 = 65; SD = √65 = 8.06; CV = 8.06/25 × 100 = 32.25%.",
          keyFormulas: [
            "Mean = Σfx/Σf; Median = L + [(N/2 − cf)/f] × h; Mode = L + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h",
            "σ = √[(Σfx²/Σf) − (Σfx/Σf)²]; CV = (σ/x̄) × 100",
            "AM ≥ GM ≥ HM; QD = (Q₃ − Q₁)/2",
          ],
          flashcards: [
            { front: "Which measure of central tendency is most affected by extreme values?", back: "Arithmetic mean; median is resistant to outliers." },
            { front: "What does a lower coefficient of variation indicate?", back: "Greater consistency/homogeneity relative to the mean." },
          ],
          quiz: [
            {
              id: "q134-11",
              question: "For a moderately skewed distribution, the empirical relation between mean, median and mode is:",
              options: ["Mode = 3 Median − 2 Mean", "Mean = 3 Median − 2 Mode", "Median = 3 Mode − 2 Mean", "Mode = 2 Median − 3 Mean"],
              correctIndex: 0,
              explanation: "The empirical relationship is Mode = 3 Median − 2 Mean (equivalently Mean − Mode = 3(Mean − Median)).",
            },
            {
              id: "q134-12",
              question: "If the mean is 50 and standard deviation is 10, the coefficient of variation is:",
              options: ["5%", "10%", "20%", "500%"],
              correctIndex: 2,
              explanation: "CV = (σ / mean) × 100 = (10/50) × 100 = 20%.",
            },
          ],
        },
        {
          id: "bcoc134-t7",
          title: "Correlation, Regression, Index Numbers & Time Series",
          content: `Correlation measures the degree and direction of linear relationship between two variables. Karl Pearson's coefficient r = [nΣxy − ΣxΣy] / √([nΣx² − (Σx)²][nΣy² − (Σy)²]) = Cov(X,Y)/(σx σy). r lies between −1 and +1; +1 perfect positive, −1 perfect negative, 0 no linear correlation. Spearman's rank correlation ρ = 1 − [6Σd²]/[n(n² − 1)] (with correction factor for tied ranks). Properties: independent of origin and scale, symmetric, measures only linear relationship.

Regression estimates one variable (dependent Y) from another (independent X). Line of regression of Y on X: Y − Ȳ = byx (X − X̄), where byx = Σ(x − x̄)(y − ȳ)/Σ(x − x̄)² = Cov(X,Y)/σx². Intercept a = Ȳ − bX̄. Slope b measures change in Y for a one-unit change in X. Regression of X on Y: X − X̄ = bxy(Y − Ȳ), where bxy = Cov(X,Y)/σy². Relationship: r² = byx × bxy (r = ±√(byx bxy)); both regression lines pass through (X̄, Ȳ).

Index numbers measure relative change in a variable over time. Price index = (Current price ÷ Base price) × 100. Simple aggregate index = (Σp₁/Σp₀) × 100. Weighted indices: Laspeyres = Σp₁q₀/Σp₀q₀ × 100 (base quantities), Paasche = Σp₁q₁/Σp₀q₁ × 100 (current quantities), Fisher's ideal = √(Laspeyres × Paasche), Marshall-Edgeworth = [Σp₁(q₀ + q₁) / Σp₀(q₀ + q₁)] × 100. Problems: base year, current year, weights, choice of formula. Inflation, cost of living and deflators use index numbers.

Time series is data arranged chronologically. Components: trend (T), seasonal variation (S), cyclical variation (C) and irregular/random variation (I). Models: additive Y = T + S + C + I; multiplicative Y = T × S × C × I. Trend can be measured by freehand curve, moving averages (e.g., 3-yearly, 4-yearly centred) or least squares. Seasonal index = (Seasonal average ÷ Overall average) × 100.`,
          mnemonic: "Correlation r ∈ [−1, +1]; Regression predicts; r² = byx × bxy. Index = Current ÷ Base × 100.",
          example: "Advertising X: 2, 4, 6, 8, 10; Sales Y: 20, 25, 29, 34, 40. X̄ = 6, Ȳ = 29.6. Σ(x−x̄)(y−ȳ) = 98; Σ(x−x̄)² = 40; byx = 98/40 = 2.45; a = 29.6 − 2.45×6 = 14.9. Regression line: Y = 14.9 + 2.45X. At X = 7, expected sales = 14.9 + 17.15 = ₹32.05 lakh.",
          keyFormulas: [
            "Karl Pearson r = [nΣxy − ΣxΣy] / √([nΣx² − (Σx)²][nΣy² − (Σy)²])",
            "Regression Y on X: Y − Ȳ = byx(X − X̄), byx = Σ(x − x̄)(y − ȳ)/Σ(x − x̄)²",
            "Spearman ρ = 1 − 6Σd²/[n(n² − 1)]",
            "Laspeyres = Σp₁q₀/Σp₀q₀ × 100; Paasche = Σp₁q₁/Σp₀q₁ × 100; Fisher = √(L × P)",
            "Time series: Additive Y = T + S + C + I; Multiplicative Y = T × S × C × I",
          ],
          flashcards: [
            { front: "What are the limits of Karl Pearson's correlation coefficient?", back: "−1 ≤ r ≤ +1; sign shows direction and magnitude shows strength of linear relationship." },
            { front: "Which index number is called Fisher's ideal index?", back: "Geometric mean of Laspeyres and Paasche index numbers." },
          ],
          quiz: [
            {
              id: "q134-13",
              question: "If Laspeyres index is 150 and Paasche index is 120, Fisher's ideal index is approximately:",
              options: ["135", "270", "134.16", "130"],
              correctIndex: 2,
              explanation: "Fisher = √(L × P) = √(150 × 120) = √18000 ≈ 134.16.",
            },
            {
              id: "q134-14",
              question: "In the multiplicative model of time series, Y is expressed as:",
              options: ["T + S + C + I", "T × S × C × I", "T − S + C − I", "T / S × C + I"],
              correctIndex: 1,
              explanation: "The multiplicative model assumes the components are interdependent and multiply together: Y = T × S × C × I.",
            },
          ],
        },
      ],
    },
  ],
};
