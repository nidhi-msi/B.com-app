export const bcoc136 = {
  code: "BCOC-136",
  title: "Income Tax Law and Practice",
  credits: 6,
  category: "Discipline Specific Core (DSC)",
  officialBlocks: "5 Blocks • 19 Units",
  description:
    "Basic concepts, residential status, exempt income, salaries, house property, business/profession, capital gains, other sources, clubbing, deductions and computation of total income and tax liability under the Income Tax Act, 1961.",
  chapters: [
    {
      id: "bcoc136-ch1",
      number: 1,
      title: "Fundamentals & Residential Status",
      summary: "Basic concepts, casual and agricultural income, residential status, scope of total income and exempt incomes.",
      topics: [
        {
          id: "bcoc136-t1",
          title: "Basic Concepts, Casual Income & Agricultural Income",
          content: `Income tax is a direct tax on income of the previous year, charged in the assessment year at rates prescribed by the Finance Act. Key terms: assessee (Sec 2(7)), person (Sec 2(31) — individual, HUF, firm, company, AOP/BOI, local authority, artificial juridical person), income (Sec 2(24) — includes profits, dividends, interest, salary, capital gains, lottery winnings etc.), previous year (year in which income is earned, usually 1 April–31 March) and assessment year (the following financial year in which income is taxed).

Income is classified under five heads: Salaries; Income from House Property; Profits and Gains of Business or Profession; Capital Gains; Income from Other Sources. Gross Total Income (GTI) = sum of incomes under the five heads after clubbing and set-off; Total Income = GTI − deductions under Chapter VI-A (Sec 80C–80U). Tax is computed on Total Income at slab rates, plus surcharge (if applicable) and Health & Education Cess @ 4%.

Casual income: income from winning lotteries, crossword puzzles, races (including horse races), card games, betting/gambling, online games etc. It is taxable under "Income from Other Sources" at a flat rate of 30% (plus surcharge and cess) without any basic exemption, deduction or set-off of losses. TDS applies on such winnings (Sec 194B/194BA etc.). Expenses incurred to earn casual income (e.g., cost of lottery tickets) are not deductible.

Agricultural income (Sec 2(1A)): rent/revenue from agricultural land, income from agricultural operations, and income from farm buildings used for agriculture. It is exempt under Sec 10(1), but partly agricultural income (e.g., sale of tea/coffee/rubber after processing) is apportioned by the Rule 7/7A/7B/8 percentages, and the agricultural share is exempt while the business share is taxable. Agricultural income is also included for rate purposes (partial integration) if it exceeds ₹5,000 and total income exceeds the basic exemption limit, so the exempt income pushes the taxpayer into a higher slab.`,
          mnemonic: "Five Heads = S-H-B-C-O (Salary, House, Business, Capital gains, Other sources). GTI − Chapter VI-A = Total Income.",
          example: "Ms. Meera wins ₹1,00,000 in a lottery. She cannot adjust it against the basic exemption limit and cannot deduct the ₹10,000 spent on lottery tickets; tax is levied at 30% plus cess on ₹1,00,000.",
          keyFormulas: [
            "Gross Total Income = Σ Income under 5 heads (after clubbing/set-off)",
            "Total Income = GTI − Deductions under Sec 80C to 80U",
            "Casual income tax = 30% + surcharge (if any) + 4% cess; no deduction/basic exemption",
          ],
          flashcards: [
            { front: "Why is casual income taxed at a flat 30%?", back: "It is windfall income; the Act taxes lottery, betting, card game and similar winnings at a flat 30% without allowing basic exemption, deductions or loss set-off." },
            { front: "Is agricultural income fully exempt? Explain partial integration.", back: "Agricultural income is exempt under Sec 10(1), but if it exceeds ₹5,000 and non-agricultural income exceeds the basic exemption limit, it is added for rate purposes to determine the slab." },
          ],
          quiz: [
            {
              id: "q136-1",
              question: "Winning from a lottery is taxable under which head?",
              options: ["Salaries", "Income from Other Sources", "Capital Gains", "Business or Profession"],
              correctIndex: 1,
              explanation: "Casual income such as lottery, betting and card-game winnings is taxed under Income from Other Sources at a flat 30%.",
            },
            {
              id: "q136-2",
              question: "Agricultural income is exempt under which section of the Income Tax Act?",
              options: ["Section 10(1)", "Section 10(13A)", "Section 80C", "Section 24(b)"],
              correctIndex: 0,
              explanation: "Section 10(1) exempts agricultural income; it may still be considered for rate purposes under partial integration.",
            },
          ],
        },
        {
          id: "bcoc136-t2",
          title: "Residential Status & Scope of Total Income",
          content: `Residential status of an individual for a previous year (Sec 6):
Basic conditions: (1) stayed in India for at least 182 days in the previous year; OR (2) stayed in India for at least 60 days in the previous year AND 365 days or more during the 4 preceding previous years. Exceptions: for an Indian citizen leaving India for employment abroad, or a person of Indian origin visiting India, or an Indian citizen visiting India (w.e.f. AY 2021-22), the 60-day condition is replaced by 182 days. For a citizen of India not liable to tax in any other country (deemed resident), he is resident if Indian income exceeds ₹15 lakh and he is not liable to tax anywhere.

If neither basic condition is met, the person is Non-Resident (NR). If at least one is met, he is Resident. Resident is "Resident but Not Ordinarily Resident" (RNOR) if he satisfies either: (a) resident in India in at least 2 of the 10 previous years preceding the current year, OR (b) stayed in India for 730 days or more during the 7 preceding previous years — and is resident in India in the current year. If neither (a) nor (b) is satisfied, he is Resident and Ordinarily Resident (ROR).

Scope of total income (Sec 5):
- ROR: global income — income received or accrued/arising in India, plus income received or accruing outside India from any source.
- RNOR: income received or accruing/arising in India, plus income accrued or arising outside India from a business controlled in or a profession set up in India. Foreign income from other sources is not taxable unless received in India.
- NR: only income received or deemed to be received in India, or accruing/arising or deemed to accrue/arise in India. Business income from outside India is not taxable unless controlled from India.

Income deemed to be received in India includes contributions by employer to recognised PF in excess of limits, and interest credited to unrecognised PF. Income deemed to accrue/arise in India includes income from property/business/assets in India, salary for services rendered in India, dividends from Indian companies (Sec 9), interest on government securities, etc. Exempt incomes (Sec 10) include agricultural income, HRA to the prescribed extent, LTC, PF withdrawals, gratuity/leave encashment within limits, scholarships, PPF interest, etc.`,
          mnemonic: "Resident test = 182 days OR (60 days + 365 days in last 4 years). RNOR = resident but fails 2-of-10-years OR 730-days test.",
          example: "Mr. Anil, a citizen of Spain, has stayed in India since 1987. In PY 2023-24 he leaves India on 16 July 2023 and returns on 4 January 2024. His stay = 15 days (April–15 July) + 87 days (4 Jan–31 Mar) ≈ 102 days; as he stayed in India ≥365 days in the last 4 years, he satisfies 60+365, so he is Resident. He satisfies 2 of 10 years and 730 days, so he is ROR.",
          keyFormulas: [
            "Resident: stay ≥182 days OR (stay ≥60 days + ≥365 days in preceding 4 PYs)",
            "RNOR: resident current year AND [resident in ≥2 of last 10 years OR stay ≥730 days in last 7 years] fails",
            "ROR scope: global income; RNOR: Indian income + foreign business controlled in India; NR: Indian income only",
          ],
          flashcards: [
            { front: "Who is an RNOR?", back: "A resident individual who does not satisfy the 2-of-10-years test or the 730-days-in-7-years test; taxed on Indian income plus foreign business/profession controlled/set up in India." },
            { front: "State the basic conditions for residential status.", back: "Stay in India ≥182 days in the PY, or stay ≥60 days in the PY plus ≥365 days in the preceding four years (182-day substitution in specified cases)." },
          ],
          quiz: [
            {
              id: "q136-3",
              question: "An individual stays in India for 200 days in the previous year, was resident in India in only 1 of the last 10 years, and stayed in India for 500 days in the last 7 years. His residential status is:",
              options: ["Non-resident", "Resident but not ordinarily resident", "Resident and ordinarily resident", "Deemed resident"],
              correctIndex: 1,
              explanation: "He is resident because he stayed 200 days (≥182). He fails both the 2-of-10-years test and the 730-days-in-7-years test, so he is Resident but Not Ordinarily Resident (RNOR).",
            },
            {
              id: "q136-4",
              question: "A non-resident is taxable in India on:",
              options: ["Global income", "Income received or accruing in India only", "Foreign income from all sources", "Only salary income"],
              correctIndex: 1,
              explanation: "Under Section 5(2), a non-resident is taxable only on income received/deemed received in India or accruing/arising/deemed to accrue in India.",
            },
          ],
        },
      ],
    },
    {
      id: "bcoc136-ch2",
      number: 2,
      title: "Income from Salaries",
      summary: "Salary components, allowances, HRA, perquisites, PF, gratuity, pension and retirement benefits.",
      topics: [
        {
          id: "bcoc136-t3",
          title: "Salary, Allowances & House Rent Allowance",
          content: `Salary (Sec 15–17) is taxable on due or receipt basis, whichever is earlier. Components: basic pay, dearness allowance, bonus, commission, fees, advance salary, arrears, leave encashment (during service taxable; on retirement exempt within limits), gratuity, pension, annuity, employer's contribution to recognised PF in excess of 12% of salary, and perquisites. Deductions: entertainment allowance (government employees — lower of ₹5,000, 20% of salary, actual), professional tax paid, and standard deduction (₹50,000 under old regime for AY 2025-26; ₹75,000 under new regime).

Allowances: fully taxable (dearness allowance, city compensatory allowance, overtime, servant, warden, non-practising, deputation), partly exempt (HRA, special allowances for transport/children education/hostel, prescribed by Rule 2BB) and fully exempt (allowances for official duties, foreign service, etc.).

HRA exemption (Sec 10(13A) read with Rule 2A): least of:
1. Actual HRA received.
2. Rent paid − 10% of salary (salary = basic + DA forming part + commission on turnover).
3. 50% of salary if residing in Delhi, Mumbai, Kolkata or Chennai; 40% of salary for other places.
HRA exemption is available only under the old tax regime and only to the extent of rent actually paid; the employee must provide rent receipts (PAN of landlord if annual rent exceeds ₹1,00,000; w.e.f. 2023 TDS threshold etc.). If the employee lives in his own house, no HRA exemption; if he pays rent to a parent, it is allowed if genuine and rent is taxable in the parent's hands.

Perquisites (Sec 17(2)): rent-free/concessional accommodation, motor car, interest-free/concessional loans, employer-provided movable assets, medical facilities (exempt up to prescribed limits for employer/employee/family treatment in approved hospitals), ESOPs, club membership, gifts over ₹5,000, credit card expenses etc. Tax-free perquisites include employer's contribution to recognised PF up to 12% of salary, NPS employer contribution up to 10% of salary (14% for government), gratuity within limits, leave encashment on retirement, and Group Medical Insurance under specified schemes.`,
          mnemonic: "HRA Exemption = Least of (Actual HRA, Rent − 10% Salary, 50%/40% Salary).",
          example: "Basic pay ₹30,000 p.m., fixed DA ₹7,200 p.m., HRA received ₹15,000 p.m., rent paid ₹18,000 p.m. in Chennai. Salary for HRA = ₹37,200 p.m. Actual HRA = ₹15,000; Rent − 10% salary = ₹18,000 − ₹3,720 = ₹14,280; 50% of salary = ₹18,600. Exempt HRA = ₹14,280 p.m.",
          keyFormulas: [
            "HRA Exemption = min(Actual HRA, Rent paid − 10% of salary, 50%/40% of salary)",
            "Taxable HRA = Actual HRA − Exempt HRA",
            "Recognised PF exemption: employer contribution up to 12% of salary; interest up to prescribed rate",
          ],
          flashcards: [
            { front: "What is included in 'salary' for HRA exemption?", back: "Basic salary + dearness allowance forming part of retirement benefits + commission on turnover (if any)." },
            { front: "Can HRA exemption be claimed if the taxpayer lives in his own house?", back: "No. HRA exemption requires actual payment of rent for residential accommodation; no exemption is available for living in one's own house." },
          ],
          quiz: [
            {
              id: "q136-5",
              question: "HRA exemption is NOT available for which city at 50% of salary?",
              options: ["Delhi", "Mumbai", "Kolkata", "Bengaluru"],
              correctIndex: 3,
              explanation: "Only Delhi, Mumbai, Kolkata and Chennai get the 50% limit; other cities get 40% of salary." ,
            },
            {
              id: "q136-6",
              question: "Under the old tax regime, the standard deduction from salary for AY 2025-26 is:",
              options: ["₹40,000", "₹50,000", "₹75,000", "₹1,00,000"],
              correctIndex: 1,
              explanation: "Under the old regime the standard deduction is ₹50,000 (₹75,000 in the new regime) or the salary amount, whichever is less.",
            },
          ],
        },
        {
          id: "bcoc136-t4",
          title: "Retirement Benefits: Gratuity, Pension, Leave Encashment & PF",
          content: `Gratuity: lump-sum payment by employer for long service, exempt under Sec 10(10) to the least of:
- For employees covered by the Payment of Gratuity Act, 1972: (i) actual gratuity; (ii) 15 days' salary × years of service (part of a year over 6 months counts as a full year), where salary = last drawn basic + DA; 15/26 × monthly salary × years; (iii) ₹20 lakh.
- For employees not covered by the Act: (i) actual gratuity; (ii) half month's average salary for each completed year of service (fraction ignored); (iii) ₹10 lakh (₹20 lakh where gratuity paid on death/disablement in specified cases). Average salary = average of basic + DA (forming part) + commission on turnover for the 10 months immediately preceding retirement. In the year of retirement, salary includes the month of retirement.
- Government employees: full gratuity exempt.

Pension: monthly pension is taxed as salary under "Salaries". Commuted pension (lump sum taken in lieu of part of pension): for government employees, full commuted pension exempt; for non-government employees: if gratuity is also received, 1/3 of commuted value exempt; if no gratuity, 1/2 of commuted value exempt.

Leave encashment on retirement (Sec 10(10AA)): government employees fully exempt; other employees: least of (i) actual cash equivalent; (ii) ₹25 lakh (prescribed limit) for specified employees, or for others as notified; (iii) 10 months' average salary; (iv) cash equivalent of leave to the credit (maximum 30 days for every completed year of service) based on average salary of last 10 months. Encashment during service is fully taxable.

Provident Fund: Statutory PF (exempt within limits), Recognised PF (employer contribution up to 12% of salary exempt; employee contribution qualifies for Sec 80C; interest exempt up to prescribed rate; withdrawal after 5 years continuous service exempt), Unrecognised PF (employer contribution and interest taxable in year of withdrawal to the extent not taxed earlier), Public Provident Fund (PPF — interest exempt, contribution qualifies for 80C up to ₹1.5 lakh).

Retrenchment compensation (Sec 10(10B)): exempt to the least of actual amount, amount calculated under the Industrial Disputes Act (15 days' average pay for each completed year of continuous service), and ₹5,00,000 (notified limit). Voluntary retirement compensation (Sec 10(10C)): exempt up to ₹5,00,000 subject to conditions.`,
          mnemonic: "Gratuity (not covered by Act) = ½ month's average salary × completed years, capped at ₹10 lakh (₹20 lakh in specified cases).",
          example: "Mr. Vishesh (not covered by the Payment of Gratuity Act) retires on 23 June 2024 after 34 years 9 months 23 days. Basic ₹30,000 p.m.; DA ₹7,200 p.m. (fixed); increment ₹1,200 p.m. due on 1 January each year. Salary for 10 months (Sep 2023–Jun 2024): Sep–Dec 2023 = (30,000 + 7,200) × 4 = ₹1,48,800; Jan–Jun 2024 = (31,200 + 7,200) × 6 = ₹2,30,400; total = ₹3,79,200; average = ₹37,920. Completed years = 34 (fraction ignored). Exemption = ½ × 37,920 × 34 = ₹6,44,640, but actual gratuity ₹5,76,000 and statutory cap ₹10,00,000; least = ₹5,76,000, fully exempt.",
          keyFormulas: [
            "Gratuity (covered by Act) = 15/26 × last drawn monthly salary × years of service (part >6 months = 1 year)",
            "Gratuity (not covered) = ½ × average salary of last 10 months × completed years (fraction ignored)",
            "Commuted pension (non-govt): exempt 1/3 if gratuity received; 1/2 if no gratuity",
            "Leave encashment: min(actual, 10 months' average salary, ₹25 lakh, 30 days' leave per completed year)",
          ],
          flashcards: [
            { front: "For a non-government employee not covered by the Gratuity Act, how is exempt gratuity calculated?", back: "Least of actual gratuity, ½ month's average salary (last 10 months) × completed years, and ₹10 lakh (₹20 lakh in specified death/disablement cases)." },
            { front: "What is the exemption for commuted pension of a non-government employee who also receives gratuity?", back: "One-third of the commuted value of pension is exempt; if no gratuity is received, one-half is exempt." },
          ],
          quiz: [
            {
              id: "q136-7",
              question: "For gratuity of an employee NOT covered by the Payment of Gratuity Act, 1972, the years of service are counted:",
              options: ["Including part years over 6 months as full years", "Only completed years (fraction ignored)", "Rounded up to the next year always", "Only the last 5 years"],
              correctIndex: 1,
              explanation: "For employees not covered by the Act, only completed years of service are counted; fractions are ignored. Covered employees round part of a year over 6 months to a full year.",
            },
            {
              id: "q136-8",
              question: "Leave encashment received during service (not on retirement) is:",
              options: ["Fully exempt", "Partly exempt", "Fully taxable", "Exempt up to ₹25 lakh"],
              correctIndex: 2,
              explanation: "Leave encashment while in service is fully taxable as salary; exemption under Sec 10(10AA) applies only on retirement/termination.",
            },
          ],
        },
      ],
    },
    {
      id: "bcoc136-ch3",
      number: 3,
      title: "House Property & Business Income",
      summary: "Annual value, deductions, self-occupied/let-out property, business/profession income, depreciation and presumptive taxation.",
      topics: [
        {
          id: "bcoc136-t5",
          title: "Income from House Property",
          content: `Income from house property (Sec 22–27) is the annual value of property consisting of buildings/lands appurtenant thereto, owned by the assessee and not used for his own business or profession. Gross Annual Value (GAV) is the higher of Expected Rent (municipal value or fair rent, subject to standard rent) and Actual Rent received/receivable (if let out). Where the property is let out and remains vacant for part of the year, actual rent for the let period is considered.

Net Annual Value (NAV) = GAV − Municipal taxes actually paid by the owner during the year (not merely payable; tenant-paid taxes not deductible). Deductions under Sec 24:
1. Standard deduction: 30% of NAV (for let-out property; not available for self-occupied property).
2. Interest on borrowed capital: full interest allowed for let-out property (pre-construction interest allowed in 5 equal instalments from the year of completion/possession); for self-occupied property, interest deductible up to ₹2,00,000 per year (₹30,000 in specified cases) subject to conditions. Interest on loan taken for repairs/renewal is also allowed.

Self-occupied property (SOP): if the owner occupies it for his own residence (or cannot occupy due to employment/business elsewhere) and does not derive any rental income, NAV is taken as NIL. Only interest deduction up to ₹2,00,000 is allowed, so the loss from SOP = interest (maximum ₹2 lakh). If more than two houses are self-occupied, the additional houses are treated as deemed let out (w.e.f. AY 2020-21, two houses can be claimed as SOP).

Part self-occupied and part let out: the annual value is determined for the let-out portion on a reasonable basis (e.g., proportion of area or rent), municipal taxes apportioned, and deductions under Sec 24 allowed proportionately. A portion used for own business/profession is excluded from house property and treated under business income.

Composite rent: rent of building plus amenities/services — if separable, rent of building is house property and services are other sources/business; if inseparable, the whole may be taxed as business income (depending on facts).

Unrealised rent (Sec 25A) and arrears of rent (Sec 25B): arrears received are taxed in the year of receipt after deducting 30% standard deduction; unrealised rent recovered is taxed similarly, with adjustment if conditions of Rule 4 are satisfied. Property income can be negative (loss) and set off against other heads up to ₹2,00,000 per year; excess loss carries forward for 8 years.`,
          mnemonic: "NAV = GAV − Municipal Taxes; Let-out: 30% standard + full interest; SOP: NAV = Nil, interest up to ₹2 lakh.",
          example: "A house is let out for ₹90,000 p.a. Municipal tax ₹10,000 is paid directly by the tenant as per agreement, so not deductible by owner. Water charges ₹1,500, lift ₹1,000, stair lighting ₹800 and gardener ₹700 are borne by owner under an agreement — these are not deductible from house property income. Repairs ₹20,000, land revenue ₹2,000, collection charges ₹6,000 and legal expenses ₹24,000 for purchase of land are not allowable (only standard 30% deduction is allowed). NAV = ₹90,000; deduction 30% = ₹27,000; taxable income = ₹63,000.",
          keyFormulas: [
            "GAV = max(Expected Rent, Actual Rent received/receivable)",
            "NAV = GAV − Municipal taxes actually paid by owner",
            "Income from let-out HP = NAV − 30% of NAV − Interest on borrowed capital",
            "Self-occupied HP loss = Interest on borrowed capital (max ₹2,00,000)",
          ],
          flashcards: [
            { front: "What is Gross Annual Value (GAV)?", back: "Higher of expected rent (municipal value/fair rent, subject to standard rent) and actual rent received or receivable." },
            { front: "What deductions are allowed from house property income?", back: "Municipal taxes actually paid (to arrive at NAV), 30% standard deduction for let-out property, and interest on borrowed capital (up to ₹2 lakh for self-occupied)." },
          ],
          quiz: [
            {
              id: "q136-9",
              question: "For a self-occupied house, the annual value is taken as:",
              options: ["Fair rent", "Municipal value", "Nil", "Actual rent"],
              correctIndex: 2,
              explanation: "Under Section 23(2), the annual value of a self-occupied house (up to two houses) is taken as nil; only interest deduction up to ₹2 lakh is allowed.",
            },
            {
              id: "q136-10",
              question: "Standard deduction from Net Annual Value of a let-out house is:",
              options: ["10%", "20%", "30%", "50%"],
              correctIndex: 2,
              explanation: "Section 24(a) allows a flat 30% of NAV as standard deduction for repairs, collection, etc., for let-out property.",
            },
          ],
        },
        {
          id: "bcoc136-t6",
          title: "Profits & Gains of Business or Profession (PGBP)",
          content: `PGBP (Sec 28–44D) covers income from business, profession, trade, manufacture, speculation, commission, brokerage, interest on securities held as stock-in-trade, and incentives. Expenses are deductible under Sec 30–37 if incurred wholly and exclusively for business, of a revenue nature, and not prohibited by Sec 40, 40A or 43B.

Key allowables: rent, rates, repairs, insurance, depreciation on plant & machinery, furniture, building (written down value method; additional depreciation 20% for new manufacturing plant; 15%/10% rates etc.), scientific research, patent rights, bad debts, gratuity/PF contributions, interest on business loans, and specified business expenses. Disallowables: personal expenses, capital expenses, income tax, wealth tax, interest on late payment of taxes, contributions to unrecognised PF, cash payments exceeding ₹10,000 (₹35,000 for transporters) under Sec 40A(3), and expenses unpaid by due date under Sec 43B (GST, bonus, PF, etc.).

Depreciation (Sec 32): allowed on assets owned (or leased under finance lease) and used for business; WDV method for most blocks; SLM for power units. Assets are grouped into blocks; if a block becomes empty, the difference is short-term capital gain/loss.

Presumptive taxation:
- Sec 44AD: eligible assessees (resident individual/HUF/firm, not LLP) with turnover/gross receipts up to ₹2 crore (₹3 crore if 95% of receipts are digital) may declare 8% of turnover as income (6% for digital receipts) and are exempt from maintaining regular books and audit under Sec 44AB. They must pay advance tax by 15 March.
- Sec 44AE: for taxpayers owning up to 10 goods carriages, income is presumed at ₹1,000 per ton of gross vehicle weight per month for heavy goods vehicles (>12 MT) and ₹7,500 per month per vehicle for light goods vehicles (≤12 MT), or actual income if higher; no separate deduction for expenses.
- Sec 44ADA: professionals (legal, medical, engineering, architectural, accountancy, technical consultancy, interior decoration, authorised representative, film artist, IT, company secretary) with gross receipts up to ₹50 lakh (₹75 lakh if 95% digital) may declare 50% of gross receipts as income.

Book-keeping and audit: Sec 44AA prescribes books for specified professions and businesses above income/turnover thresholds; Sec 44AB tax audit applies if turnover exceeds ₹1 crore (₹10 crore if 95% cashless) or professional receipts exceed ₹50 lakh. GST compliance is separate.`,
          mnemonic: "PGBP Deductions = Revenue + Wholly for Business + Not prohibited (Sec 40/40A/43B). Presumptive: 44AD 6%/8%, 44ADA 50%, 44AE ₹1,000/ton or ₹7,500/month.",
          example: "A retailer has turnover ₹1.2 crore, all receipts through UPI/bank. Under Sec 44AD, he can offer 6% = ₹7,20,000 as business income (since turnover ≤ ₹3 crore for digital receipts) and avoid detailed books/audit under Sec 44AB.",
          keyFormulas: [
            "Sec 44AD: deemed income = 8% of cash turnover + 6% of digital turnover (eligible turnover ≤ ₹2 crore / ₹3 crore)",
            "Sec 44ADA: deemed income = 50% of gross receipts (limit ₹50 lakh / ₹75 lakh digital)",
            "Sec 44AE: ₹1,000 per ton per month (heavy >12 MT) or ₹7,500 per month per vehicle (light ≤12 MT)",
          ],
          flashcards: [
            { front: "What is the presumptive income rate under Section 44AD?", back: "8% of turnover (6% for receipts through banking/digital modes), subject to turnover limits of ₹2 crore (₹3 crore if 95% digital)." },
            { front: "Who can use Section 44AE?", back: "A taxpayer (other than a company/LLP etc. as specified) owning not more than 10 goods carriages, with deemed income per vehicle per month." },
          ],
          quiz: [
            {
              id: "q136-11",
              question: "Under Section 44AD, the presumptive income rate for turnover received through digital modes is:",
              options: ["8%", "6%", "10%", "50%"],
              correctIndex: 1,
              explanation: "Section 44AD prescribes 8% of turnover, reduced to 6% for receipts via account payee cheque, bank draft, electronic modes etc.",
            },
            {
              id: "q136-12",
              question: "Section 44ADA applies to eligible professionals and presumes income at:",
              options: ["8% of gross receipts", "50% of gross receipts", "6% of turnover", "₹7,500 per month"],
              correctIndex: 1,
              explanation: "Eligible professionals under Section 44ADA declare 50% of gross receipts as presumptive income, subject to the prescribed receipt limits.",
            },
          ],
        },
      ],
    },
    {
      id: "bcoc136-ch4",
      number: 4,
      title: "Capital Gains, Other Sources, Clubbing & Computation",
      summary: "Capital gains and exemptions, income from other sources, clubbing, set-off, deductions, computation and e-filing.",
      topics: [
        {
          id: "bcoc136-t7",
          title: "Capital Gains, Other Sources & Exemptions",
          content: `Capital asset (Sec 2(14)): property of any kind held by an assessee, whether connected with business or not, including securities, land, building, shares, debentures, jewellery, art, patents, trademarks, leasehold rights, and rights in Indian companies. Exclusions: stock-in-trade, consumable stores/raw materials, personal effects (except jewellery, archaeological collections, drawings, paintings, sculptures or art), agricultural land in rural India, specified gold bonds/deposit certificates, and foreign currency/units.

Capital gains arise on transfer of a capital asset. Types: short-term (holding period ≤36 months for immovable property, unlisted shares, etc.; ≤24 months for listed shares/units/zero-coupon bonds; ≤12 months for listed securities/units of equity-oriented funds where STT paid) and long-term (holding period >24 months, etc., as amended by Finance Act 2024). Indexation (CII) is generally available for long-term assets but not for listed equity shares/equity-oriented fund units (where STT is paid); Finance Act 2024 changed rates (LTCG on listed equity 12.5% above ₹1.25 lakh; STT-paid STCG 20%; other LTCG 12.5% without indexation for options, with grandfathering). For exams, state the rate applicable for the relevant assessment year.

Computation: Full Value of Consideration − Cost of Acquisition (indexed if applicable) − Cost of Improvement (indexed if applicable) − Expenditure wholly and exclusively in connection with transfer = Capital Gain. Exemptions: Sec 54 (sale of residential house, reinvest in residential house; capped at ₹10 crore; two-house option once in lifetime if gain ≤₹2 crore), Sec 54B (agricultural land), Sec 54D (compulsory acquisition of industrial undertaking), Sec 54EC (bonds of NHAI/REC etc., up to ₹50 lakh, within 6 months), Sec 54F (any long-term asset other than residential house, reinvest in residential house; proportionate exemption; conditions — should not own more than one residential house on date of transfer; purchase within 1 year before/2 years after or construct within 3 years), Sec 54G/54GA (shifting from urban area), Sec 54GB (start-ups). Capital Gains Account Scheme, 1988 is used to park unutilised sale consideration before the due date of filing return to claim exemption; amount utilised for the specified purpose within the time limit is exempt, unutilised amount is taxable in the year of expiry.

Income from Other Sources (Sec 56): dividends, interest on deposits/securities, winnings from lottery/card games/betting (casual income at 30%), rental income from plant & machinery/furniture, gifts received (Sec 56(2)(x) — money/property exceeding ₹50,000 in aggregate from non-relatives; exceptions for relatives, marriage, will/inheritance etc.), contributions to PF etc. Deductions under Sec 57: collection charges, interest on loan for investment, repairs/depreciation for let-out plant & machinery; family pension deduction (1/3 up to ₹15,000; ₹25,000 in case of disability etc.).`,
          mnemonic: "Capital Gain = Sale Consideration − Cost of Acquisition − Cost of Improvement − Transfer Expenses − Exemptions (54/54F/54EC).",
          example: "Mr. Madhur receives ₹4,000 p.m. pension from a private company and commutes 2/3 of it, receiving ₹1,86,000 (commuted value of 2/3). Commuted value of full pension = ₹1,86,000 × 3/2 = ₹2,79,000. If he also received gratuity, exempt commuted pension = 1/3 × ₹2,79,000 = ₹93,000. If no gratuity, exemption = 1/2 × ₹2,79,000 = ₹1,39,500; balance taxable as salary.",
          keyFormulas: [
            "Capital Gain = Full Value of Consideration − Cost of Acquisition − Cost of Improvement − Transfer Expenditure",
            "Sec 54F exemption = Capital Gain × Amount invested in residential house ÷ Net sale consideration",
            "Sec 54EC limit = ₹50 lakh (bonds within 6 months)",
          ],
          flashcards: [
            { front: "What is the holding period for a listed equity share (STT paid) to be long-term?", back: "More than 12 months; otherwise short-term. For unlisted shares and immovable property, generally more than 24 months (as amended)." },
            { front: "State two conditions for claiming exemption under Section 54F.", back: "The asset transferred is long-term and not a residential house; the assessee does not own more than one residential house (other than the new one) on the date of transfer and invests the net consideration in a residential house within the prescribed time." },
          ],
          quiz: [
            {
              id: "q136-13",
              question: "Exemption under Section 54EC is available by investing capital gain in specified bonds within:",
              options: ["3 months", "6 months", "1 year", "2 years"],
              correctIndex: 1,
              explanation: "Investment in bonds of NHAI/REC/PFC etc. must be made within 6 months from the date of transfer, up to ₹50 lakh.",
            },
            {
              id: "q136-14",
              question: "Gifts received from a non-relative during the year are taxable under Income from Other Sources if the aggregate exceeds:",
              options: ["₹5,000", "₹10,000", "₹50,000", "₹1,00,000"],
              correctIndex: 2,
              explanation: "Section 56(2)(x) taxes money or property received without consideration (or inadequate consideration) exceeding ₹50,000 in aggregate, with exceptions for relatives and specified occasions such as marriage.",
            },
          ],
        },
        {
          id: "bcoc136-t8",
          title: "Clubbing, Set-off, Deductions & Computation",
          content: `Clubbing of income (Sec 60–64): income earned by one person may be taxed in the hands of another to prevent tax avoidance:
- Transfer of income without transfer of asset (Sec 60) or revocable transfer of assets (Sec 61–63): income taxed in transferor's hands.
- Spouse (Sec 64(1)): remuneration from a concern in which the individual has substantial interest (≥20% voting power/profit share), unless due to technical/professional qualifications; income from assets transferred to spouse without adequate consideration; income from assets transferred to son's wife; income from transfers for the benefit of spouse (Sec 64(1)(iv)/(vi)/(vii)/(viii)). However, income from assets transferred to spouse after marriage? If adequate consideration, no clubbing; income from accretion is not clubbed. Once clubbed, income is included in the higher-earning spouse's income when both have substantial interest.
- Minor child (Sec 64(1A)): income of a minor child is clubbed with the income of the parent whose total income (excluding minor's income) is greater. Exceptions: income of a minor child suffering from disability specified under Sec 80U, and income from manual work or activity involving skill/talent (e.g., child actor, sportsperson). Once clubbed, parent can claim exemption up to ₹1,500 per child under Sec 10(32). Income on income (accretion) is not clubbed.

Set-off and carry forward (Sec 70–80): intra-head set-off (e.g., loss from one house property against another; speculative loss against speculative profit only) and inter-head set-off (e.g., house property loss against salary, up to ₹2 lakh per year; business loss against other heads except salary; capital loss against capital gains only). Carry forward: house property loss (8 years), business loss (8 years, only against business income; speculative 4 years), capital loss (short-term 8 years against STCG/LTCG; long-term 8 years against LTCG only), unabsorbed depreciation (indefinite). Loss from owning and maintaining race horses (4 years), lottery/casual loss cannot be carried forward.

Deductions under Chapter VI-A (old regime; many not available under new regime): Sec 80C — LIC premium, PPF, EPF, ELSS, NSC, tuition fees, principal repayment of housing loan, 5-year bank deposit, Sukanya Samriddhi, etc., up to ₹1,50,000 (combined with 80CCC and 80CCD(1)); Sec 80CCD(1B) — additional NPS up to ₹50,000; Sec 80D — health insurance premiums (₹25,000 self/family; ₹50,000 senior citizens; preventive health check-up within limits; parents' premium additional); Sec 80E — interest on education loan (no cap, 8 years); Sec 80EE/80EEA — interest on housing loan for first-time buyers; Sec 80G — donations (50%/100%, cash limit ₹2,000); Sec 80GG — house rent paid (₹60,000 p.a. limit); Sec 80TTA — interest on savings bank up to ₹10,000; Sec 80TTB — senior citizens' interest up to ₹50,000; Sec 80U — disability deduction (₹75,000/₹1,25,000); Sec 80DDB — medical treatment of specified diseases.

Procedure for computation: (1) classify income under five heads, (2) apply clubbing, (3) set off losses, (4) compute GTI, (5) deduct Chapter VI-A, (6) Total Income, (7) tax at slab rates (old/new regime), (8) surcharge and 4% cess, (9) rebate under Sec 87A if eligible (old regime: taxable income up to ₹5 lakh; new regime limits as per the Finance Act in force), (10) deduct TDS/advance tax/self-assessment tax, (11) file ITR (ITR-1 Sahaj for resident individuals with income up to ₹50 lakh from salary, one house property, other sources; ITR-2/3/4 for others) by the due date (usually 31 July; 31 October for audit cases). E-filing benefits: quick processing, refunds, loan/visa proof, carry forward losses, compliance.`,
          mnemonic: "Clubbing: spouse/ minor/ HUF/ transfer without consideration. Deductions: 80C ₹1.5L + 80CCD(1B) ₹50k + 80D health + 80E education + 80G donations.",
          example: "Smt. Suman Garg (AY 2025-26, Delhi, old regime): Basic salary ₹10,000 × 12 = ₹1,20,000; DA @10% = ₹12,000; HRA 30% of basic = ₹36,000; medical allowance ₹200 × 12 = ₹2,400 (fully taxable); wardenship allowance ₹400 × 12 = ₹4,800. HRA is fully exempt: least of actual HRA ₹36,000; rent paid ₹72,000 − 10% of salary (basic + DA = ₹1,32,000; 10% = ₹13,200) = ₹58,800; 50% of salary ₹66,000 → ₹36,000 exempt. Gross salary = ₹1,20,000 + ₹12,000 + ₹4,800 + ₹2,400 + Nil HRA = ₹1,39,200; less standard deduction ₹50,000 = ₹89,200. House property: rent ₹36,000 − 30% standard deduction ₹10,800 = ₹25,200. GTI = ₹1,14,400. Less 80C RPF 10% of salary (10% of ₹1,32,000) = ₹13,200 → adjusted GTI ₹1,01,200. 80G: qualifying limit = 10% of ₹1,01,200 = ₹10,120; 50% deduction = ₹5,060. Total Income = ₹1,01,200 − ₹5,060 = ₹96,140. Tax under old regime = NIL (below basic exemption ₹2,50,000). This follows IGNOU's own illustration in Unit 16 of the BCOC-136 study material.",
          keyFormulas: [
            "Minor's income clubbed with higher-earning parent; exemption up to ₹1,500 per child under Sec 10(32)",
            "80C limit ₹1,50,000 + 80CCD(1B) ₹50,000 + 80D (₹25,000/₹50,000) + 80E (no cap) + 80G (50%/100%)",
            "Old regime slabs (AY 2025-26): 0–2.5L Nil; 2.5–5L 5%; 5–10L 20%; >10L 30% + 4% cess",
          ],
          flashcards: [
            { front: "With whom is a minor child's income clubbed?", back: "With the parent whose total income (before including minor's income) is greater; exemption up to ₹1,500 per child under Sec 10(32)." },
            { front: "What is the maximum deduction under Section 80C?", back: "₹1,50,000 per financial year (old tax regime), covering specified investments and expenses." },
          ],
          quiz: [
            {
              id: "q136-15",
              question: "Income earned by a minor child from a bank fixed deposit is generally:",
              options: ["Always exempt", "Clubbed with the higher-earning parent's income (with ₹1,500 exemption per child)", "Taxed separately at 30%", "Clubbed with the lower-earning parent's income"],
              correctIndex: 1,
              explanation: "Section 64(1A) clubs a minor's income with the parent having higher total income; Section 10(32) allows exemption up to ₹1,500 per child.",
            },
            {
              id: "q136-16",
              question: "Under the old tax regime for AY 2025-26, the basic exemption limit for an individual below 60 years is:",
              options: ["₹2,00,000", "₹2,50,000", "₹3,00,000", "₹5,00,000"],
              correctIndex: 1,
              explanation: "The basic exemption limit under the old regime is ₹2,50,000 for individuals below 60; rebate under Sec 87A makes tax nil up to ₹5,00,000 taxable income.",
            },
          ],
        },
      ],
    },
  ],
};
