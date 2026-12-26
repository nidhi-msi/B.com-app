export const bcoc134Assignment = {
  code: "BCOC-134",
  title: "Business Mathematics and Statistics",
  assignmentCode: "BCOC-134/TMA/2026",
  validity: "Valid from 1 January 2026 to 31 December 2026 (as printed on the PDF)",
  session: "Listed by IGNOU under BCOMAPS for July 2026",
  coverage: "All Blocks (Part A: Units 1–11; Part B: Units 12–18)",
  maxMarks: 100,
  weightage: "30%",
  pdfFile: "BCOC-134-2026-E.pdf",
  pdfPath: "/downloads/bcomaps/assignments/BCOC-134-2026-E.pdf",
  officialPdfUrl: "https://www.ignou.ac.in/viewFile/SOVET/assignments/BCOC-134-2026-E.pdf",
  pdfDeadlines: "15 March 2026 (June 2026 TEE) • 15 October 2026 (December 2026 TEE) — as printed in the PDF",
  listingDeadlines: "30 September 2027 for December TEE (per IGNOU's assignment listing)",
  deadlineNote:
    "Important: this PDF is the 2026 assignment (valid 1 Jan–31 Dec 2026), whose printed deadlines are 15 March 2026 / 15 October 2026. IGNOU's online listing nevertheless tags it for the July 2026 session with a 30 September 2027 due date. Confirm with your Study Centre which assignment applies to your TEE before submitting.",
  sections: [
    { id: "A", title: "Section A", instruction: "Attempt all questions. Each question carries 10 marks." },
    { id: "B", title: "Section B", instruction: "Attempt all questions. Each question carries 6 marks." },
    { id: "C", title: "Section C", instruction: "Attempt all questions. Each question carries 10 marks (5 × 2)." },
  ],
  questions: [
    {
      id: "bcoc134-a1",
      number: "Q1",
      section: "Section A",
      marks: 10,
      question:
        "A firm producing packaged snacks operates in a competitive urban market. The estimated monthly demand function is Q = 1,200 − 20P, where Q is quantity demanded and P is price per packet (in ₹). The total cost function is C = 4,000 + 10Q + 0.05Q². (a) Derive total revenue and profit. (b) Using calculus, determine output that maximises profit. (c) Find price and maximum profit. (d) Interpret for managerial decision-making.",
      answer: `## Given
Demand: Q = 1,200 − 20P
Cost: C(Q) = 4,000 + 10Q + 0.05Q²

## (a) Total Revenue and Profit functions
First express price in terms of Q:
20P = 1,200 − Q  →  **P = 60 − 0.05Q**

Total Revenue:
TR = P × Q = (60 − 0.05Q)Q = **60Q − 0.05Q²**

Profit:
π(Q) = TR − C = (60Q − 0.05Q²) − (4,000 + 10Q + 0.05Q²)
**π(Q) = 50Q − 0.10Q² − 4,000**

## (b) Output that maximises profit
First-order condition: dπ/dQ = 0
dπ/dQ = 50 − 0.20Q = 0
0.20Q = 50  →  **Q = 250 packets per month**

Second-order condition: d²π/dQ² = −0.20 < 0, so profit is maximised at Q = 250.

## (c) Price and maximum profit
P = 60 − 0.05(250) = 60 − 12.5 = **₹47.50 per packet**
TR = 47.50 × 250 = ₹11,875
C = 4,000 + 10(250) + 0.05(250)² = 4,000 + 2,500 + 3,125 = ₹9,625
Maximum profit = ₹11,875 − ₹9,625 = **₹2,250 per month**

Check: π(250) = 50(250) − 0.10(62,500) − 4,000 = 12,500 − 6,250 − 4,000 = ₹2,250.

## (d) Managerial interpretation
- The firm should produce and sell **250 packets per month** at a price of **₹47.50** to earn maximum monthly profit of **₹2,250**.
- At this output, marginal revenue equals marginal cost (MR = MC = ₹35); producing more would make MC exceed MR and reduce profit.
- The price is below the maximum possible price because lower price is needed to sell more units in a competitive market.
- Management should monitor demand and cost changes: if costs rise, the optimal output and price will change.`,
      tip: "Always convert demand into inverse demand P = f(Q) first. Show TR, π, first derivative, second derivative and a final statement with units (packets, ₹).",
    },
    {
      id: "bcoc134-a2",
      number: "Q2",
      section: "Section A",
      marks: 10,
      question:
        "The monthly sales (in ₹ lakh) of a regional retail chain across eight outlets are: A 24, B 28, C 20, D 30, E 26, F 22, G 40, H 10. (a) Calculate mean and median sales. (b) Compute standard deviation. (c) Comment on consistency. (d) Suggest one managerial implication.",
      answer: `## (a) Mean and Median
Data: 24, 28, 20, 30, 26, 22, 40, 10; n = 8
Σx = 24 + 28 + 20 + 30 + 26 + 22 + 40 + 10 = 200

**Mean (x̄)** = Σx/n = 200/8 = **₹25 lakh**

Arrange in ascending order: 10, 20, 22, 24, 26, 28, 30, 40
Median = average of 4th and 5th values = (24 + 26)/2 = **₹25 lakh**

## (b) Standard Deviation
| x | x − x̄ (x − 25) | (x − 25)² |
|---|---|---|
| 24 | −1 | 1 |
| 28 | 3 | 9 |
| 20 | −5 | 25 |
| 30 | 5 | 25 |
| 26 | 1 | 1 |
| 22 | −3 | 9 |
| 40 | 15 | 225 |
| 10 | −15 | 225 |
| **Σ** | **0** | **520** |

Variance σ² = Σ(x − x̄)²/n = 520/8 = 65
**Standard Deviation σ = √65 = 8.06 (₹ lakh approx.)**

Coefficient of Variation (CV) = (σ/x̄) × 100 = (8.06/25) × 100 = **32.25%**

## (c) Comment on consistency
The mean and median are both ₹25 lakh, but the standard deviation is ₹8.06 lakh and CV is 32.25%, which is fairly high. Sales are **not very consistent** across outlets. Outlet H (₹10 lakh) is very low and outlet G (₹40 lakh) is very high compared with the others; these extreme values increase dispersion.

## (d) Managerial implication
Management should investigate **Outlet H** for location, staffing, stock or demand problems and set outlet-specific targets. High performers like G can be studied for best practices. A single uniform target of ₹25 lakh may be unfair to small outlets and too easy for large ones.`,
      tip: "Show the deviation table; it earns method marks. Use the population formula ÷ n as standard in IGNOU. Always write units and interpret CV, not just the SD number.",
    },
    {
      id: "bcoc134-a3",
      number: "Q3",
      section: "Section A",
      marks: 10,
      question:
        "A firm deposits ₹5,00,000 today at 9% p.a. compounded annually for 5 years. (a) Amount after 5 years. (b) Maturity value if invested at 10% p.a. simple interest for 5 years. (c) Compare and justify. (d) Relevance of compounding for long-term business planning.",
      answer: `## (a) Compound interest option
P = ₹5,00,000; i = 9% = 0.09; n = 5 years
A = P(1 + i)ⁿ = 5,00,000 × (1.09)⁵

(1.09)⁵ = 1.09 × 1.09 × 1.09 × 1.09 × 1.09 = 1.538624 (approx.)
A = 5,00,000 × 1.538624 = **₹7,69,312** (approx.)

Compound interest = ₹7,69,312 − ₹5,00,000 = **₹2,69,312**

## (b) Simple interest option
P = ₹5,00,000; r = 10% = 0.10; n = 5 years
SI = P × r × n = 5,00,000 × 0.10 × 5 = ₹2,50,000
Maturity value = P + SI = 5,00,000 + 2,50,000 = **₹7,50,000**

## (c) Comparison and justification
- Compound interest (9%): ₹7,69,312
- Simple interest (10%): ₹7,50,000
- Difference = ₹7,69,312 − ₹7,50,000 = **₹19,312 in favour of compounding**

The 9% compound option is financially preferable even though its nominal rate is lower than 10%, because under compounding the interest earned each year also earns interest in subsequent years. Over long periods this compounding effect becomes very powerful.

## (d) Relevance of compounding in long-term business planning
- **Time value of money:** A rupee today is worth more than a rupee tomorrow; compounding helps compare future cash flows with today's investment.
- **Capital budgeting:** Firms use compounding/future value to estimate how much a project or investment will accumulate, and to plan for replacement of machinery, expansion and debt repayment.
- **Sinking funds and retirement benefits:** Regular deposits grow with compound interest, helping plan gratuity, pension and loan repayments.
- **Inflation and return comparison:** Compounding helps compare effective returns of different investment options with different compounding frequencies.
- **Long-term growth:** Small differences in rate or time produce large differences in final wealth; starting early is beneficial.

## Conclusion
The firm should prefer the 9% compounded option, and use compounding principles for long-term financial planning rather than relying on simple interest.`,
      tip: "Write the formula, substitute values and show the powers. In comparison, mention both absolute difference and the reason (interest on interest).",
    },
    {
      id: "bcoc134-a4",
      number: "Q4",
      section: "Section A",
      marks: 10,
      question:
        "Advertising (X, ₹ lakh): 2, 4, 6, 8, 10. Sales (Y, ₹ lakh): 20, 25, 29, 34, 40. (a) Estimate regression equation of sales on advertising. (b) Interpret slope. (c) Estimate sales when advertising is ₹7 lakh. (d) How can regression assist managerial decisions?",
      answer: `## (a) Regression equation of Y on X
Let X = advertising expenditure, Y = sales. n = 5

| X | Y | XY | X² |
|---|---|---|---|
| 2 | 20 | 40 | 4 |
| 4 | 25 | 100 | 16 |
| 6 | 29 | 174 | 36 |
| 8 | 34 | 272 | 64 |
| 10 | 40 | 400 | 100 |
| **ΣX = 30** | **ΣY = 148** | **ΣXY = 986** | **ΣX² = 220** |

X̄ = 30/5 = 6; Ȳ = 148/5 = 29.6

Regression coefficient b (slope):
b = [nΣXY − ΣXΣY] / [nΣX² − (ΣX)²]
= [5(986) − (30)(148)] / [5(220) − (30)²]
= [4,930 − 4,440] / [1,100 − 900] = 490/200 = **2.45**

Intercept a = Ȳ − bX̄ = 29.6 − 2.45(6) = 29.6 − 14.7 = **14.9**

**Regression equation: Y = 14.9 + 2.45X** (or Sales = 14.9 + 2.45 × Advertising)

## (b) Interpretation of slope
The slope b = 2.45 means that for every additional ₹1 lakh spent on advertising, sales are estimated to increase by **₹2.45 lakh on average**. The intercept 14.9 represents estimated sales when advertising expenditure is zero (autonomous sales).

## (c) Estimated sales when advertising = ₹7 lakh
Y = 14.9 + 2.45(7) = 14.9 + 17.15 = **₹32.05 lakh**

## (d) Managerial use
- **Sales forecasting and budgeting:** Managers can estimate sales for different advertising budgets and decide the optimal spend.
- **Cost-benefit analysis:** Compare the extra sales generated (₹2.45 lakh per ₹1 lakh advertising) with the advertising cost and contribution margin.
- **Planning production and inventory:** Forecast sales help arrange raw material, staff and stock.
- **Performance evaluation:** Compare actual sales with predicted sales to judge campaign effectiveness.

(For reference, Karl Pearson's r ≈ 0.998, showing a very strong positive linear relationship.)`,
      tip: "Draw the table, compute b and a, and write the equation in the form Y = a + bX. Always interpret the slope with units (₹ lakh).",
    },
    {
      id: "bcoc134-a5",
      number: "Q5",
      section: "Section A",
      marks: 10,
      question:
        "A firm produces three products using two raw materials. Input requirement per unit is A = [[2, 3, 1], [4, 1, 2]]. The firm plans to produce 100 units of product 1, 80 units of product 2, and 60 units of product 3. (a) Express the plan as a column matrix. (b) Determine total requirement of each raw material using matrix multiplication. (c) Interpret for procurement planning. (d) State two advantages of matrices in business analysis.",
      answer: `## (a) Production plan as a column matrix
Let X be the production plan (3 × 1):
X = [[100], [80], [60]]

The input requirement matrix is (2 × 3):
A = [[2, 3, 1], [4, 1, 2]]
Rows = raw materials (R1, R2); columns = products (P1, P2, P3).

## (b) Total requirement by matrix multiplication
Requirement = A × X (2 × 3 times 3 × 1 = 2 × 1)

A X = [[2(100) + 3(80) + 1(60)], [4(100) + 1(80) + 2(60)]]
= [[200 + 240 + 60], [400 + 80 + 120]]
= **[[500], [600]]**

So the firm needs **500 units of raw material 1** and **600 units of raw material 2**.

## (c) Interpretation for procurement
- Procurement department should arrange at least 500 units of R1 and 600 units of R2 for the planned production.
- It can add a safety stock/buffer for wastage or delay and multiply the requirement matrix by raw material prices to estimate total purchase cost.
- If production quantities change, only the column matrix X changes and the new requirement can be calculated quickly.

## (d) Advantages of matrices in business analysis
1. **Compact and simultaneous calculation:** Large amounts of data and many equations can be represented and solved together.
2. **Useful for input-output and planning:** Matrices show interdependence between products, departments or industries and help solve systems of linear equations, production plans and budgeting problems.

## Conclusion
Matrix multiplication makes multi-product raw material planning quick, accurate and easy to revise when production targets change.`,
      tip: "State the orders (2×3 and 3×1) and check compatibility. Keep units clear: rows = raw materials, columns = products. Multiply row by column.",
    },
    {
      id: "bcoc134-b6",
      number: "Q6",
      section: "Section B",
      marks: 6,
      question: "Explain the role of statistics in modern business decision-making. Illustrate your answer with suitable examples from marketing, production, or finance departments in a firm.",
      answer: `## Role of statistics in business decision-making
Statistics is the science of collecting, organising, presenting, analysing and interpreting numerical data. In modern business it supports decisions by converting raw data into usable information.

1. **Marketing:** Market research and surveys use sampling to estimate demand, customer preferences and brand awareness; correlation/regression links advertising to sales; index numbers track prices and inflation.
2. **Production:** Quality control charts, sampling inspection and measures of dispersion help maintain product quality and reduce defects; time-series trends help forecast demand and plan capacity.
3. **Finance:** Financial ratios, trend analysis and regression help assess profitability, liquidity and risk; statistics aids budgeting, credit scoring and investment analysis.
4. **Human resources:** Recruitment tests, performance data and attrition analysis help in manpower planning and compensation decisions.
5. **Forecasting and planning:** Time-series analysis (moving averages, trend) forecasts sales, costs and demand, helping inventory and production planning.
6. **Control:** Statistical standards and variance analysis compare actual performance with targets and highlight deviations for corrective action.

## Examples
- A marketing manager uses regression of sales on advertising to decide the ad budget.
- A production manager uses a sample of 50 items to decide whether a batch meets quality standards.
- A finance manager uses index numbers to adjust costs for inflation while preparing the budget.

## Conclusion
Statistics provides objective, data-based evidence for business decisions, but it must be used with sound judgement because data can be incomplete or misused.`,
      tip: "Cover at least three functional areas (marketing, production, finance) with concrete examples. Keep it to 6–8 well-structured points.",
    },
    {
      id: "bcoc134-b7",
      number: "Q7",
      section: "Section B",
      marks: 6,
      question:
        "A firm's average cost function is AC = 50 + 0.4Q + 200/Q. (a) Find the output level at which average cost is minimum. (b) Explain the economic significance of this point for the firm.",
      answer: `## (a) Output for minimum average cost
Given: AC(Q) = 50 + 0.4Q + 200/Q = 50 + 0.4Q + 200Q⁻¹

Differentiate with respect to Q:
d(AC)/dQ = 0.4 − 200/Q²

For minimum, set first derivative = 0:
0.4 − 200/Q² = 0
0.4Q² = 200
Q² = 200/0.4 = 500
**Q = √500 ≈ 22.36 units**

Second derivative:
d²(AC)/dQ² = 400/Q³ > 0 (for Q > 0), so this is a minimum.

Minimum AC = 50 + 0.4(22.36) + 200/22.36
= 50 + 8.944 + 8.944 = **₹67.89 (approx.) per unit**

(In practice, output is indivisible, so the firm would produce around 22 units.)

## (b) Economic significance
- **Optimum/efficient scale:** At Q ≈ 22.36 units, average cost is at its lowest (₹67.89). Producing below this leaves room to reduce per-unit cost by expanding; producing beyond it raises average cost.
- **Marginal cost equals average cost:** At the minimum AC point, MC = AC. Here total cost TC = 50Q + 0.4Q² + 200, so MC = 50 + 0.8Q = 50 + 0.8(22.36) = ₹67.89, confirming MC = AC.
- **Pricing and capacity:** The firm should set capacity around this output and ensure selling price covers at least ₹67.89 per unit in the long run.
- **Managerial use:** If the firm can sell more than ~22 units profitably, it may expand plant size to lower the cost curve; if demand is small, it may operate below optimum with higher unit cost.

## Conclusion
The average cost is minimised at about 22.36 units with a minimum average cost of about ₹67.89, which indicates the most efficient operating scale for the firm.`,
      tip: "Differentiate AC, set = 0, solve for Q and verify with second derivative. Mention MC = AC at minimum AC for an extra mark.",
    },
    {
      id: "bcoc134-b8",
      number: "Q8",
      section: "Section B",
      marks: 6,
      question:
        "A company employs workers in three departments with average monthly wages: Production — 50 workers, ₹18,000; Sales — 30 workers, ₹22,000; Administration — 20 workers, ₹25,000. Calculate the overall average monthly wage using the weighted average method and interpret.",
      answer: `## Weighted average wage
Weighted average = Σ(W × X) / ΣW, where W = number of workers and X = average wage.

| Department | Workers (W) | Average Wage X (₹) | W × X (₹) |
|---|---|---|---|
| Production | 50 | 18,000 | 9,00,000 |
| Sales | 30 | 22,000 | 6,60,000 |
| Administration | 20 | 25,000 | 5,00,000 |
| **Total** | **ΣW = 100** | | **ΣWX = 20,60,000** |

Weighted average wage = 20,60,000 / 100 = **₹20,600 per month**

## Interpretation
- The overall average monthly wage of the company is **₹20,600**, not the simple average of ₹21,667 (which would treat all three departments as equally important).
- Production has the largest number of workers (50) and the lowest average wage, so it pulls the weighted average closer to ₹18,000.
- The weighted average gives a true picture because each department's wage is weighted by its actual number of workers.

## Conclusion
The company's overall average monthly wage is ₹20,600, and the weighted average method is more appropriate than a simple average when groups differ in size.`,
      tip: "Draw the W, X, WX table. Show both weighted average and why it differs from the simple average. End with a one-line interpretation in rupees.",
    },
    {
      id: "bcoc134-b9",
      number: "Q9",
      section: "Section B",
      marks: 6,
      question:
        "The marginal revenue function of a firm is MR = 100 − 4Q. (a) Derive total revenue assuming revenue is zero when output is zero. (b) Determine output at which total revenue is maximum. (c) State one managerial implication.",
      answer: `## (a) Total Revenue function
MR = d(TR)/dQ = 100 − 4Q
Integrating with respect to Q:
TR = ∫(100 − 4Q) dQ = 100Q − 2Q² + C
Given TR = 0 when Q = 0:
0 = 100(0) − 2(0)² + C  →  C = 0
**TR = 100Q − 2Q²**

## (b) Output for maximum total revenue
TR is maximum where d(TR)/dQ = 0 and d²(TR)/dQ² < 0.
d(TR)/dQ = MR = 100 − 4Q = 0
4Q = 100  →  **Q = 25 units**

Second derivative: d²(TR)/dQ² = −4 < 0, so TR is maximum at Q = 25.

Maximum TR = 100(25) − 2(25)² = 2,500 − 1,250 = **₹1,250**

## (c) Managerial implication
The firm should plan to sell **25 units** to maximise total revenue. Beyond 25 units, marginal revenue becomes negative and total revenue starts falling, so increasing sales through price cuts beyond this point would reduce revenue.`,
      tip: "Integration is the reverse of differentiation: ∫MR dQ = TR. Use the initial condition TR(0) = 0 to find the constant C. Verify maximum with the second derivative.",
    },
    {
      id: "bcoc134-b10",
      number: "Q10",
      section: "Section B",
      marks: 6,
      question: "Define correlation. Using a suitable business example, explain the difference between positive correlation and negative correlation.",
      answer: `## Correlation
Correlation is a statistical measure that shows the degree and direction of the relationship between two variables. It tells us whether two variables move together and how strong that relationship is. Karl Pearson's correlation coefficient (r) ranges from −1 to +1; 0 means no linear correlation.

## Positive correlation
When one variable increases, the other also tends to increase (both move in the same direction), the correlation is positive.
- **Example:** Advertising expenditure and sales revenue. As advertising increases from ₹2 lakh to ₹10 lakh, sales rise from ₹20 lakh to ₹40 lakh. The correlation is positive (close to +1), suggesting that higher advertising is associated with higher sales.
- Another example: income and expenditure of households; price and supply (law of supply).

## Negative correlation
When one variable increases, the other tends to decrease (they move in opposite directions), the correlation is negative.
- **Example:** Price of a product and quantity demanded (law of demand). As the price rises from ₹20 to ₹50, quantity demanded falls from 1,000 units to 400 units. This shows negative correlation.
- Another example: production defects and worker training (more training tends to reduce defects).

## Key difference
- **Direction:** Positive = same direction; negative = opposite direction.
- **Sign of r:** Positive correlation has r > 0; negative correlation has r < 0.
- **Interpretation:** In both cases, correlation measures association, not causation. A third variable may influence both, so managers should use regression and judgement before concluding cause and effect.

## Conclusion
Correlation helps managers identify relationships (e.g., advertising–sales, price–demand), but the sign and strength must be interpreted in the context of the business.`,
      tip: "Define correlation, give r range, then two examples with numbers for positive and negative. End with 'correlation does not imply causation' for a strong finish.",
    },
    {
      id: "bcoc134-c11",
      number: "Q11",
      section: "Section C",
      marks: 10,
      question: "Write short notes on: (a) Contribution margin and its business relevance (b) Break-even analysis. (5 × 2 = 10)",
      answer: `## (a) Contribution margin and its business relevance
**Contribution margin** is the excess of selling price over variable cost per unit:
Contribution per unit = Selling Price − Variable Cost per unit.
Total contribution = Sales − Variable Costs = Fixed Cost + Profit.

**Business relevance:**
1. **Recovery of fixed cost:** Contribution first covers fixed costs; only after fixed costs are covered does profit begin.
2. **Break-even and target profit:** BEP (units) = Fixed Cost ÷ Contribution per unit; units for target profit = (Fixed Cost + Target Profit) ÷ Contribution per unit.
3. **Product mix decisions:** Products with higher contribution per limiting factor (e.g., machine hour) should be prioritised.
4. **Make-or-buy and pricing:** Helps decide whether to accept a special order at a price above variable cost when idle capacity exists.
5. **Cost structure decisions:** A high contribution ratio (P/V ratio) means profit responds strongly to sales changes, but fixed costs may be high.
6. **Margin of safety:** Contribution × Margin of safety (units) = Profit.

## (b) Break-even analysis
Break-even analysis determines the sales volume at which total revenue equals total cost and profit is zero. It is also called cost-volume-profit (CVP) analysis.

**Formulae:**
- Contribution per unit = Selling Price − Variable Cost per unit
- BEP (units) = Fixed Cost ÷ Contribution per unit
- P/V ratio = Contribution ÷ Sales × 100
- BEP (sales value) = Fixed Cost ÷ P/V ratio
- Margin of Safety = Actual Sales − Break-even Sales
- Required sales for target profit = (Fixed Cost + Target Profit) ÷ Contribution per unit

**Example:** Fixed cost ₹90,000, selling price ₹75, variable cost ₹45. Contribution = ₹30; BEP = 90,000 ÷ 30 = 3,000 units. If actual sales are 4,000 units, margin of safety = 1,000 units and profit = 1,000 × ₹30 = ₹30,000.

**Uses:** Helps set sales targets, assess risk (margin of safety), choose product mix, decide capacity and evaluate the effect of changes in price/cost. **Limitations:** Assumes costs are linear and selling price is constant; ignores stock changes and multi-product complexity.

## Conclusion
Contribution margin is the building block of break-even analysis, and together they help managers understand how costs, volume and price affect profit.`,
      tip: "For each short note, give formula(s), a numerical example and 3–4 points of relevance. Keep the BEP and P/V ratio formulas highlighted.",
    },
    {
      id: "bcoc134-c12",
      number: "Q12",
      section: "Section C",
      marks: 10,
      question: "Distinguish between: (a) Simple index numbers and Weighted index numbers (b) Absolute measure of dispersion and Relative measure of dispersion. (5 × 2 = 10)",
      answer: `## (a) Simple vs Weighted Index Numbers
An index number measures relative change in a variable over time or space. Price index = (Current price ÷ Base price) × 100.

**Simple index numbers:**
- Give **equal importance** to every item; no weights are used.
- Simple aggregate index = (Σp₁/Σp₀) × 100; simple average of price relatives = Σ(p₁/p₀ × 100) ÷ n.
- Easy to calculate but misleading when items differ widely in importance or price.
- Example: A simple index of rice, wheat and pulses treats each item equally even if rice has the largest share of expenditure.

**Weighted index numbers:**
- Assign **weights** reflecting the relative importance of items (quantity, expenditure or value).
- Laspeyres = Σp₁q₀/Σp₀q₀ × 100 (base-year quantities); Paasche = Σp₁q₁/Σp₀q₁ × 100 (current-year quantities); Fisher's ideal = √(Laspeyres × Paasche).
- More realistic and useful for cost-of-living and price indices, but require reliable weight data and more computation.

**Key difference:** Simple indices ignore relative importance; weighted indices account for it. Weighted indices are preferred for economic indicators like the CPI and WPI.

## (b) Absolute vs Relative Measures of Dispersion
**Absolute measures** express dispersion in the **same units** as the data:
- Range (₹ or units), Quartile Deviation, Mean Deviation, Standard Deviation, Variance.
- Used to compare dispersion between two distributions with the **same units, same average and comparable size**.
- Example: SD of sales = ₹8.06 lakh.

**Relative measures** express dispersion as a **ratio or percentage** of an average, independent of units:
- Coefficient of Variation (CV) = (σ/x̄) × 100; Coefficient of Range, Coefficient of Quartile Deviation, Coefficient of Mean Deviation.
- Used to compare variability between distributions with **different units, different averages or different sizes**.
- Example: CV = 32.25% for outlet sales; a lower CV means greater consistency.
- Relative measures are dimensionless and more useful for comparative analysis.

## Conclusion
Simple index vs weighted index depends on whether items are equally or unequally important, while absolute vs relative dispersion depends on whether we need unit-based spread or unit-free comparison.`,
      tip: "Use a two-part answer with clear headings. Include formulas for both sides and one example each. For (b), stress 'same units vs unit-free comparison'.",
    },
  ],
};
