export const bcoc131 = {
  code: "BCOC-131",
  title: "Financial Accounting",
  credits: 6,
  category: "Discipline Specific Core (DSC)",
  officialBlocks: "6 Blocks • 21 Units",
  description:
    "Accounting framework, accounting process, final accounts, depreciation, hire purchase, branch and consignment accounts, and computerised accounting with Tally. Covers IGNOU Blocks 1–6.",
  chapters: [
    {
      id: "bcoc131-ch1",
      number: 1,
      title: "Theoretical Framework & Accounting Process",
      summary: "Meaning of accounting, concepts and conventions, accounting standards, journal, ledger, subsidiary books and trial balance.",
      topics: [
        {
          id: "bcoc131-t1",
          title: "Nature, Objectives & Users of Accounting",
          content: `Accounting is the process of identifying, measuring, recording, classifying, summarising and communicating financial information to users for informed decisions. The American Accounting Association calls it "the process of identifying, measuring and communicating economic information to permit informed judgements by users of the information."

Objectives of accounting:
1. Maintain systematic records of transactions.
2. Ascertain profit or loss through Trading and Profit & Loss Account.
3. Show financial position through the Balance Sheet.
4. Provide information to owners, managers, creditors, banks, investors, employees and the government.
5. Assist in control, planning, tax compliance and decision-making.

Accounting information must be relevant, reliable, comparable, understandable and timely. Its limitations are that it records only monetary transactions, uses historical cost, ignores price-level changes and contains personal judgements (for example, choice of depreciation method).

Branches of accounting: Financial Accounting (historical record and reporting), Cost Accounting (cost ascertainment and control) and Management Accounting (information for internal decisions). Book-keeping is only the recording stage; accounting analyses and communicates; accountancy is the wider body of knowledge.`,
          mnemonic: "I-M-R-C-S-C = Identify, Measure, Record, Classify, Summarise, Communicate.",
          example: "A kirana shop records daily sales and purchases (book-keeping), prepares a yearly Profit & Loss Account (accounting) and uses the gross-profit ratio to decide which product line to expand (management accounting).",
          keyFormulas: [
            "Accounting Equation: Assets = Liabilities + Capital",
            "Profit = Total Revenue (Net Sales) − Total Expenses",
            "Opening Capital + Additional Capital + Profit − Drawings = Closing Capital",
          ],
          flashcards: [
            { front: "Define accounting in one line.", back: "Identifying, measuring, recording and communicating economic information to users for informed decisions." },
            { front: "Who are the internal users of accounting information?", back: "Owners/management and employees — they use accounts for planning, control and performance evaluation." },
          ],
          quiz: [
            {
              id: "q131-1",
              question: "Which branch of accounting provides information mainly to internal management for planning and control?",
              options: ["Financial accounting", "Management accounting", "Tax accounting", "Audit accounting"],
              correctIndex: 1,
              explanation: "Management accounting prepares reports and analyses for internal managers; financial accounting reports historical results mainly to external users.",
            },
            {
              id: "q131-2",
              question: "Which of these is a limitation of financial accounting?",
              options: ["It records only monetary transactions", "It follows double entry", "It prepares a balance sheet", "It uses source documents"],
              correctIndex: 0,
              explanation: "Qualitative matters such as employee skill or customer loyalty cannot be measured in money and are therefore omitted from financial accounts.",
            },
          ],
        },
        {
          id: "bcoc131-t2",
          title: "Accounting Principles, Concepts & Conventions",
          content: `Accounting principles are the rules that guide recognition and measurement. Concepts are basic assumptions; conventions are accepted practices.

Key concepts:
1. Business Entity: business and owner are separate. Capital is a liability of the business; drawings reduce capital.
2. Money Measurement: only money-measurable transactions are recorded.
3. Going Concern: the enterprise will continue for the foreseeable future, so assets are depreciated rather than valued at break-up value.
4. Accounting Period: life of the business is divided into equal periods (usually one year).
5. Cost / Historical Cost: assets are recorded at acquisition cost.
6. Dual Aspect: every transaction has a debit and an equal credit; Assets = Liabilities + Capital.
7. Accrual / Matching: revenue is recognised when earned and expenses when incurred; expenses are matched with the revenue of the same period.

Conventions:
- Convention of Conservatism (Prudence): anticipate no profit but provide for all possible losses. Example: provision for doubtful debts, inventory at lower of cost or net realisable value.
- Convention of Materiality: items that would not affect decisions may be treated simply, e.g., small stationery purchases as expense.
- Convention of Consistency: the same accounting policies are followed year after year so statements are comparable.
- Full Disclosure: all material information is disclosed in notes and statements.`,
          mnemonic: "B-M-G-A-C-D-A: Business entity, Money measurement, Going concern, Accounting period, Cost, Dual aspect, Accrual.",
          example: "A proprietor pays ₹8,000 of personal electricity bill from the business bank account. Under the business entity concept it is recorded as Drawings, not as a business expense.",
          keyFormulas: [
            "Conservatism: Inventory = Lower of Cost or Net Realisable Value",
            "Accrual: Revenue earned (not cash received) − Expenses incurred (not cash paid) = Profit",
          ],
          flashcards: [
            { front: "Which concept justifies recording inventory at lower of cost or net realisable value?", back: "Convention of conservatism (prudence), supported by AS-2 for inventories." },
            { front: "What is the matching concept?", back: "Expenses incurred in a period must be matched against the revenue earned in the same period." },
          ],
          quiz: [
            {
              id: "q131-3",
              question: "Recording the proprietor's personal expenses as drawings is an application of which concept?",
              options: ["Money measurement", "Business entity", "Going concern", "Materiality"],
              correctIndex: 1,
              explanation: "The business entity concept treats the owner and the business as separate, so personal withdrawals are shown as drawings.",
            },
            {
              id: "q131-4",
              question: "Under the accrual basis, revenue is recorded when:",
              options: ["Cash is received", "The order is placed", "Goods or services are delivered and the right to receive payment arises", "The financial year ends"],
              correctIndex: 2,
              explanation: "Accrual accounting recognises revenue when it is earned, regardless of when cash is collected.",
            },
          ],
        },
        {
          id: "bcoc131-t3",
          title: "Accounting Standards, IFRS & Accounting Process",
          content: `Accounting Standards (ASs) are written policy documents issued by the Institute of Chartered Accountants of India (ICAI) covering recognition, measurement, presentation and disclosure of accounting transactions. They reduce alternative treatments and improve comparability and reliability. The Accounting Standards Board (ASB) of ICAI studies the topic, issues an exposure draft, considers public comments, finalises the standard and forwards it to the National Financial Reporting Authority (NFRA) / Central Government for notification under the Companies Act, 2013. Ind AS are Indian Accounting Standards converged with IFRS; IFRS are principle-based global standards issued by the IASB that promote a common accounting language across countries.

The accounting process has stages:
1. Identification of transactions and source documents (invoice, receipt, voucher).
2. Recording in the Journal (book of original entry) or subsidiary books.
3. Posting to Ledger accounts (principal book).
4. Preparation of Trial Balance to check arithmetical accuracy.
5. Adjusting entries and preparation of final accounts.

Journal entries are posted to the ledger: debit the account named "To", credit the account named "By"; the word "To" or "By" need not be written in the ledger. After posting, totals of both sides of each account are compared and the balance is carried forward (c/d) and brought down (b/d).`,
          mnemonic: "I-R-P-T-A = Identify, Record, Post, Trial Balance, Adjust & Finalise.",
          example: "ICAI issued AS-2 on Valuation of Inventories. It requires stock to be valued at lower of cost and net realisable value, reducing the choice of methods across companies.",
          keyFormulas: [
            "Trial Balance: Total Debits = Total Credits",
            "Balance c/d is carried forward as Balance b/d on the opposite side",
          ],
          flashcards: [
            { front: "Which body issues Accounting Standards in India?", back: "ICAI (through its Accounting Standards Board); Ind AS are notified by the Ministry of Corporate Affairs." },
            { front: "Why is the Trial Balance prepared?", back: "To check the arithmetical accuracy of posting and balancing, and to provide a base for final accounts." },
          ],
          quiz: [
            {
              id: "q131-5",
              question: "Which of the following is prepared immediately after posting all journal entries to the ledger?",
              options: ["Balance Sheet", "Trial Balance", "Trading Account", "Cash Flow Statement"],
              correctIndex: 1,
              explanation: "The Trial Balance is prepared from ledger balances before adjustments and final accounts.",
            },
            {
              id: "q131-6",
              question: "IFRS are issued by the:",
              options: ["ICAI", "IASB", "RBI", "SEBI"],
              correctIndex: 1,
              explanation: "The International Accounting Standards Board (IASB) issues IFRS; Ind AS are Indian standards converged with IFRS.",
            },
          ],
        },
      ],
    },
    {
      id: "bcoc131-ch2",
      number: 2,
      title: "Subsidiary Books, Errors & Final Accounts",
      summary: "Special purpose books, rectification of errors, depreciation methods and year-end adjustments.",
      topics: [
        {
          id: "bcoc131-t4",
          title: "Subsidiary Books, Trial Balance & Rectification of Errors",
          content: `When transactions are numerous, the journal is sub-divided into special purpose (subsidiary) books:
- Cash Book: all cash and bank receipts and payments; it serves as both journal and ledger. Types: simple, two-column, three-column (discount and bank columns) and petty cash book (imprest system).
- Purchases Book: credit purchases of goods only (not assets, not cash purchases).
- Sales Book: credit sales of goods only.
- Purchases Returns (Returns Outwards) Book and Sales Returns (Returns Inwards) Book.
- Bills Receivable Book and Bills Payable Book.
- Journal Proper: transactions that cannot enter any special book — opening entries, closing entries, adjusting entries, transfer entries, rectification entries, credit purchase/sale of assets, goods withdrawn by proprietor, etc.

Errors are classified as:
1. Errors of Omission — complete (both debit and credit omitted; trial balance agrees) or partial (one side omitted; trial balance disagrees).
2. Errors of Commission — wrong amount, wrong account or wrong side; some affect trial balance, some do not.
3. Errors of Principle — treating capital expenditure as revenue or vice versa; trial balance agrees.
4. Compensating Errors — two or more errors cancel out; trial balance agrees.

One-sided errors are rectified through the Suspense Account or a note; two-sided errors through a Journal Proper entry. Errors detected after preparing the Trial Balance but before final accounts use the Suspense Account; errors found after final accounts are adjusted through a Profit & Loss Adjustment Account (or prior period adjustment).`,
          mnemonic: "O-C-P-C = Omission, Commission, Principle, Compensating errors.",
          example: "A credit sale of ₹5,000 to Rohan is entered in the Sales Book but not posted to Rohan's account. This is a partial omission: the Trial Balance will not tally (credit side short by ₹5,000) and the Suspense Account is used until Rohan's account is debited.",
          keyFormulas: [
            "Credit Purchases (Purchases Book) = List Price − Trade Discount + VAT/GST (if recoverable) + freight/packing if charged by supplier",
            "Cash Book Balance = Opening Cash + Receipts − Payments",
          ],
          flashcards: [
            { front: "Which transactions are recorded in the Journal Proper?", back: "Opening, closing, adjusting, transfer, rectification entries and other transactions not covered by any subsidiary book." },
            { front: "Which type of error does not affect the agreement of the Trial Balance?", back: "Errors of principle, compensating errors and complete omission." },
          ],
          quiz: [
            {
              id: "q131-7",
              question: "Credit purchase of a computer for office use should be recorded in:",
              options: ["Purchases Book", "Journal Proper", "Cash Book", "Sales Book"],
              correctIndex: 1,
              explanation: "The Purchases Book records only credit purchases of goods meant for resale. Credit purchase of a fixed asset goes to the Journal Proper.",
            },
            {
              id: "q131-8",
              question: "Treating wages paid for installation of machinery as wages expense is an error of:",
              options: ["Omission", "Commission", "Principle", "Compensating"],
              correctIndex: 2,
              explanation: "Capital expenditure (installation of machinery) treated as revenue expenditure (wages) is an error of principle; the Trial Balance still agrees.",
            },
          ],
        },
        {
          id: "bcoc131-t5",
          title: "Depreciation: SLM, WDV & Accounting Treatment",
          content: `Depreciation is the systematic allocation of the depreciable cost of a fixed asset over its useful life. Depreciable cost = Cost − Estimated Scrap Value.

Methods:
1. Straight Line Method (SLM) / Fixed Instalment: equal annual depreciation = (Cost − Scrap) ÷ Useful life. Easy to calculate; asset can be reduced to zero; suitable for assets like leases, patents and furniture. Disadvantage: repairs rise with age, so total charge on profit is not uniform, and the asset may be shown at a book value higher than market value.
2. Written Down Value (WDV) / Diminishing Balance: depreciation at a fixed percentage on the opening book value each year. Higher depreciation in initial years matches higher maintenance later; recognised by the Income Tax Act. Disadvantage: the asset never becomes zero and the rate is difficult to determine.
3. Units of Production / Machine Hour method: depreciation per unit or hour = (Cost − Scrap) ÷ Estimated total units/hours.

Accounting treatment:
- When a provision for depreciation account is maintained: Depreciation A/c Dr. To Provision for Depreciation A/c; the asset stays at original cost and the provision is shown as a deduction in the Balance Sheet.
- When depreciation is charged directly: Depreciation A/c Dr. To Asset A/c; the asset appears at written down value.
- On sale: Bank A/c Dr. and Provision for Depreciation A/c Dr.; loss on sale is transferred to Profit & Loss A/c or gain is credited.`,
          mnemonic: "SLM = Same Load Monthly; WDV = Weight Declines Value.",
          example: "Machine cost ₹1,00,000, scrap ₹10,000, life 9 years. SLM depreciation = (1,00,000 − 10,000) ÷ 9 = ₹10,000 per year. Under 10% WDV, year 1 depreciation is ₹10,000 and year 2 is ₹9,000 on the reduced balance.",
          keyFormulas: [
            "SLM Depreciation = (Cost − Scrap Value) ÷ Useful Life",
            "WDV Depreciation = Opening Book Value × Rate of Depreciation",
            "Profit/Loss on Sale = Sale Price − Book Value on Date of Sale",
          ],
          flashcards: [
            { front: "Which depreciation method charges a fixed amount every year?", back: "Straight Line Method (Fixed Instalment Method)." },
            { front: "Why is WDV method accepted under the Income Tax Act?", back: "It gives higher depreciation in early years when the asset is new and lower depreciation as repairs increase, matching cost with benefit." },
          ],
          quiz: [
            {
              id: "q131-9",
              question: "A machine costs ₹5,00,000 with scrap value ₹20,000 and useful life of 8 years. Annual SLM depreciation is:",
              options: ["₹62,500", "₹60,000", "₹50,000", "₹55,000"],
              correctIndex: 1,
              explanation: "(5,00,000 − 20,000) ÷ 8 = 4,80,000 ÷ 8 = ₹60,000 per year.",
            },
            {
              id: "q131-10",
              question: "Under WDV method, depreciation in the second year is calculated on:",
              options: ["Original cost", "Scrap value", "Opening book value after first-year depreciation", "Market value"],
              correctIndex: 2,
              explanation: "WDV applies the fixed rate to the reducing balance (opening book value) each year.",
            },
          ],
        },
        {
          id: "bcoc131-t6",
          title: "Final Accounts & Year-End Adjustments",
          content: `Final accounts of a sole proprietor include the Trading Account (gross profit/loss), Profit & Loss Account (net profit/loss) and Balance Sheet (assets, liabilities and capital).

Trading Account: Debit opening stock, net purchases (purchases − returns outwards), direct expenses (wages, carriage inwards, freight, octroi, manufacturing expenses). Credit net sales (sales − returns inwards) and closing stock. Balancing figure = Gross Profit (credit heavier) or Gross Loss (debit heavier).

Profit & Loss Account: starts with gross profit; debits indirect expenses (office, selling, financial) and credits other incomes (discount received, commission received, rent received). Closing stock is valued at cost or net realisable value, whichever is lower.

Balance Sheet: liabilities (capital, long-term loans, current liabilities) and assets (fixed assets, investments, current assets). Capital is adjusted for net profit, drawings, interest on capital and additional capital.

Common adjustments:
1. Closing Stock: Trading A/c Cr. and Current Asset in Balance Sheet.
2. Outstanding Expenses: add to the expense and show as a current liability.
3. Prepaid Expenses: deduct from the expense and show as a current asset.
4. Accrued Income: add to income and show as a current asset.
5. Income Received in Advance: deduct from income and show as a current liability.
6. Depreciation: debit P&L A/c and deduct from the asset.
7. Bad Debts and Provision for Doubtful Debts: debit P&L A/c; new provision deducted from debtors; old provision credited.
8. Interest on Capital / Drawings: adjust capital and debit/credit P&L appropriately.`,
          mnemonic: "O-P-A-I-D-B-I = Outstanding, Prepaid, Accrued, Income in advance, Depreciation, Bad debts, Interest adjustments.",
          example: "Salaries paid ₹48,000 during the year; outstanding salaries ₹4,000. Charge ₹52,000 to P&L A/c and show ₹4,000 as a current liability. If insurance ₹12,000 is paid up to 31 March next year, ₹3,000 is prepaid and shown as an asset.",
          keyFormulas: [
            "Gross Profit = Net Sales − Cost of Goods Sold",
            "Cost of Goods Sold = Opening Stock + Net Purchases + Direct Expenses − Closing Stock",
            "Net Profit = Gross Profit + Other Incomes − Indirect Expenses",
            "Opening Capital = Closing Capital + Drawings − Additional Capital − Net Profit",
          ],
          flashcards: [
            { front: "How is closing stock treated in final accounts?", back: "Credited to Trading A/c and shown as a current asset in the Balance Sheet." },
            { front: "Where is income received in advance shown?", back: "Deducted from the relevant income in P&L A/c and shown as a current liability in the Balance Sheet." },
          ],
          quiz: [
            {
              id: "q131-11",
              question: "Closing stock appears on which side of the Trading Account?",
              options: ["Debit side", "Credit side", "Both sides", "Not shown in Trading A/c"],
              correctIndex: 1,
              explanation: "Closing stock is credited to the Trading Account and shown as a current asset in the Balance Sheet.",
            },
            {
              id: "q131-12",
              question: "Outstanding rent at year-end is:",
              options: ["Added to rent and shown as a liability", "Deducted from rent and shown as an asset", "Ignored until paid", "Added to capital"],
              correctIndex: 0,
              explanation: "Outstanding rent is an accrued expense: add it to rent in P&L A/c and show it as a current liability.",
            },
          ],
        },
      ],
    },
    {
      id: "bcoc131-ch3",
      number: 3,
      title: "Hire Purchase, Branch & Consignment Accounts",
      summary: "Instalment purchase, dependent branch accounting, consignment loading and joint ventures.",
      topics: [
        {
          id: "bcoc131-t7",
          title: "Hire Purchase System",
          content: `Hire purchase is an agreement under which goods are delivered to the hirer and ownership passes only when the agreed number of instalments is paid. Each instalment is treated as hire rent until the final payment. The Hire Purchase Act, 1972 protects the hirer (right to terminate, right to assign, right to know the price and repossession safeguards) and the owner (right to recover possession and sue for arrears).

Key terms:
- Cash Price: price if paid immediately.
- Hire Purchase Price: total of down payment and all instalments.
- Interest = Hire Purchase Price − Cash Price; apportioned over the instalment period (often by sum-of-digits or declining balance).
- Cash Price of goods purchased = Cash Price; liability = total outstanding.

Accounting entries for the purchaser (when assets are recorded at cash price):
1. On purchase: Asset A/c Dr. (cash price); Hire Vendor A/c Cr. (cash price).
2. Down payment/instalment paid: Hire Vendor A/c Dr.; Interest A/c Dr.; To Bank A/c.
3. Interest transferred to P&L A/c: P&L A/c Dr.; To Interest A/c.
4. Depreciation on asset: Depreciation A/c Dr.; To Asset A/c.
5. Balance Sheet: Asset at written down value; unpaid instalments as liability; interest accrued separately.

When the asset is recorded at hire purchase price, the difference (interest) is shown as "Interest Suspense" and written off over the hire period.`,
          mnemonic: "HP Price = Cash Price + Interest; Ownership passes on the last instalment.",
          example: "Cash price ₹80,000; hire purchase price ₹1,00,000 payable in four annual instalments. Total interest ₹20,000 is apportioned to each year; only that year's interest is charged to P&L, not the full ₹20,000.",
          keyFormulas: [
            "Total Interest = Hire Purchase Price − Cash Price",
            "Interest for the year = Outstanding Balance × Rate (or proportionate interest)",
            "Cash Price = Down Payment + Present Value of Instalments",
          ],
          flashcards: [
            { front: "When does ownership transfer in a hire purchase agreement?", back: "On payment of the last instalment (or exercise of the option to purchase), not on delivery." },
            { front: "At what value is a hired asset recorded in the buyer's books?", back: "At its cash price; the interest element is treated as a revenue expense over the hire period." },
          ],
          quiz: [
            {
              id: "q131-13",
              question: "In hire purchase accounting, the difference between hire purchase price and cash price is:",
              options: ["Depreciation", "Interest", "Trade discount", "Capital reserve"],
              correctIndex: 1,
              explanation: "The excess of total hire purchase price over cash price is the interest (hire charge) paid for credit.",
            },
            {
              id: "q131-14",
              question: "Under the Hire Purchase Act, 1972, ownership of goods passes to the hirer when:",
              options: ["Goods are delivered", "The agreement is signed", "All instalments are paid as per the agreement", "The first instalment is paid"],
              correctIndex: 2,
              explanation: "Hire purchase is a bailment plus an option to buy; ownership passes only after the agreed instalments are paid.",
            },
          ],
        },
        {
          id: "bcoc131-t8",
          title: "Branch Accounts & Departmental Accounting",
          content: `Branch accounting records the transactions of a branch separately to ascertain its profit or loss and to control stock, cash and debtors. Branches may be dependent (no independent accounting; all records at head office) or independent (keeps its own books; head office only records investment and remittances).

Three methods for dependent branches:
1. Debtors Method: a Branch Account is prepared with opening assets (stock, debtors, petty cash, furniture), goods sent to branch, expenses paid by head office, and closing assets. The balancing figure is profit or loss. It gives a full picture but is lengthy when there are many transactions.
2. Stock and Debtors Method: prepares separate accounts for Branch Stock, Branch Debtors, Branch Expenses and Branch Adjustment; profit = gross profit on goods sent plus opening stock minus closing stock (adjusted for mark-up) less expenses. Good control over stock and debtors.
3. Final Accounts Method (Trading and P&L): the branch is treated as a separate unit; a Branch Trading and P&L Account is prepared by adding opening stock, goods received, expenses, etc. Simple, but does not give detailed control accounts.

Invoice Price / Loading: goods may be sent at cost plus a markup (loading). In the books, loading is removed through the Branch Adjustment Account (or Stock Reserve) so that only actual profit is reported.`,
          mnemonic: "D-S-F = Debtors, Stock & Debtors, Final Accounts methods.",
          example: "Head office sends goods costing ₹1,00,000 to a branch at invoice price ₹1,20,000. Loading of ₹20,000 is credited to Branch Adjustment A/c; closing stock of ₹30,000 at invoice price includes loading of ₹5,000, kept as stock reserve.",
          keyFormulas: [
            "Branch Profit (Debtors Method) = Total credits to Branch A/c − Total debits (including closing assets)",
            "Loading = Invoice Price − Cost Price",
            "Stock Reserve = Closing Stock at Invoice Price × (Loading ÷ Invoice Price)",
          ],
          flashcards: [
            { front: "Name the three systems of accounting for a dependent branch.", back: "Debtors method, Stock & Debtors method, and Final Accounts method." },
            { front: "What is 'loading' in branch/consignment accounts?", back: "The excess of invoice price over cost price; it is unrealised profit removed via Branch Adjustment or Stock Reserve." },
          ],
          quiz: [
            {
              id: "q131-15",
              question: "Which method prepares separate Branch Stock, Branch Debtors and Branch Adjustment accounts?",
              options: ["Debtors method", "Stock and Debtors method", "Final Accounts method", "Single entry method"],
              correctIndex: 1,
              explanation: "The Stock and Debtors method uses separate control accounts to track stock and debtors and to find branch profit.",
            },
            {
              id: "q131-16",
              question: "Goods costing ₹40,000 are sent to a branch at invoice price ₹50,000. The loading is:",
              options: ["₹40,000", "₹50,000", "₹10,000", "₹90,000"],
              correctIndex: 2,
              explanation: "Loading = Invoice Price − Cost Price = ₹50,000 − ₹40,000 = ₹10,000.",
            },
          ],
        },
        {
          id: "bcoc131-t9",
          title: "Consignment Accounts & Joint Ventures",
          content: `Consignment: the consignor sends goods to the consignee, who sells them on behalf of the consignor. Ownership remains with the consignor until sale. The consignee earns commission and is not liable for unsold goods.

Terms:
- Proforma Invoice: statement showing value of goods sent on consignment (often at cost plus expenses).
- Consignee's Expenses: freight, insurance, selling expenses etc. paid by consignee; treated as consignment expenses. Expenses of consignor are also debited to Consignment A/c.
- Commission: ordinary commission (% on sales), del credere commission (extra % for guaranteeing debts) and overriding commission (extra for special effort). Special (indent) commission is an expense of consignor.
- Valuation of Unsold Stock: cost of goods sent + proportionate consignor's expenses + proportionate consignee's expenses (only those incurred to bring goods to present condition/location) × unsold quantity ÷ total quantity. Abnormal loss is calculated similarly and debited to P&L A/c (or Insurance Claim A/c).
- Goods sent on consignment at invoice price include loading, removed through Consignment A/c to find true profit.

Joint Venture: a temporary partnership between two or more persons to carry out a specific business for a limited purpose and share profits/losses. It has no separate legal entity and usually no firm name. Methods: (i) each co-venturer keeps his own books and records only his share of transactions; (ii) all co-venturers open a Joint Bank Account and a Joint Venture Account in a common set of books (separate set of books method); (iii) one co-venturer keeps all records (one party keeps accounts). In the separate set of books method, contributions are credited to each venturer's capital, all venture receipts/payments go through the Joint Bank A/c, and profit is shared in the agreed ratio.`,
          mnemonic: "Consignment = Consignor owns; Consignee sells. Joint Venture = Temporary partnership for one project.",
          example: "A sends goods costing ₹1,00,000 to B. B pays freight ₹2,000 and sells 80% for ₹1,40,000 at 5% commission. Commission = ₹7,000. Unsold stock (20%) = (₹1,00,000 + ₹2,000) × 20% = ₹20,400 (assuming no other costs).",
          keyFormulas: [
            "Consignment Profit = Sales − Cost of Goods Sold − Consignment Expenses − Commission",
            "Unsold Stock = (Total Cost of Goods + Proportionate Direct Expenses) × Unsold Quantity ÷ Total Quantity",
            "Commission = Sales × Commission Rate",
          ],
          flashcards: [
            { front: "Who bears the risk of unsold consignment goods?", back: "The consignor, because ownership remains with the consignor until the goods are sold." },
            { front: "What is a del credere commission?", back: "An extra commission paid to the consignee for guaranteeing payment from customers; bad debts then fall on the consignee." },
          ],
          quiz: [
            {
              id: "q131-17",
              question: "In consignment accounting, the consignee is:",
              options: ["Owner of the goods", "An agent who sells goods on behalf of the consignor", "A partner in a joint venture", "The buyer of all goods"],
              correctIndex: 1,
              explanation: "The consignee is an agent; the consignor remains the owner until goods are sold to customers.",
            },
            {
              id: "q131-18",
              question: "Which of the following is true of a joint venture?",
              options: ["It has perpetual existence", "It is formed for a specific temporary purpose", "It must be registered under the Companies Act", "Co-venturers cannot share losses"],
              correctIndex: 1,
              explanation: "A joint venture is a temporary partnership for a specific project and ends when that project is completed.",
            },
          ],
        },
      ],
    },
    {
      id: "bcoc131-ch4",
      number: 4,
      title: "Computerised Accounting & Tally Essentials",
      summary: "Computerised accounting system, company creation, masters, vouchers, GST and reports in Tally.",
      topics: [
        {
          id: "bcoc131-t10",
          title: "Computerised Accounting, Tally Masters & Vouchers",
          content: `A computerised accounting system records transactions using accounting software. Its features are speed, accuracy, automatic posting and balancing, instant reports, data security and scalability. It requires hardware, operating system, accounting software, trained staff and proper backups.

TallyPrime (Tally ERP) basics:
1. Creation of Company: Gateway of Tally → Create Company → enter name, address, financial year (e.g., 1 April to 31 March), currency and opening balances.
2. Groups: ledgers are classified under 28 predefined groups (e.g., Capital Account, Loans, Current Assets, Current Liabilities, Sales Accounts, Purchase Accounts, Direct Expenses, Indirect Expenses, Bank Accounts, Cash-in-Hand, Sundry Debtors, Sundry Creditors). New groups can be created under primary groups.
3. Masters: Ledger creation (name, group, opening balance, GST details, bank details), Stock Groups, Stock Categories, Units of Measure, Stock Items (name, unit, GST rate, opening stock and value).
4. Vouchers: recording transactions — Payment, Receipt, Sales, Purchase, Contra (cash/bank transfers), Journal, Credit Note (sales return), Debit Note (purchase return), Delivery Note, Receipt Note, Stock Journal, Physical Stock, and Memo voucher (non-accounting).
5. Invoicing: Sales and Purchase vouchers with item details, quantity, rate, discount, GST ledger and rounding off.
6. Reports: Balance Sheet, Profit & Loss A/c, Trial Balance, Day Book, Ledger, Cash/Bank Book, Sales Register, Purchase Register, Stock Summary, Ratio Analysis, Cash Flow/Fund Flow, GST reports.

Differences: stock item = individual product; stock group = category of similar items under a group; stock category = classification of stock items by a chosen attribute (e.g., brand or size). In Tally, groups classify ledgers; categories classify stock items.`,
          mnemonic: "Company → Groups → Ledgers/Stock → Vouchers → Reports.",
          example: "To record a credit sale of 10 chairs at ₹1,200 each plus 18% GST, create a Sales voucher, select the customer ledger (Sundry Debtor), stock item 'Chair', quantity 10, rate ₹1,200, and the GST ledger. Tally posts the debtor, sales and GST automatically.",
          keyFormulas: [
            "Invoice Value = Quantity × Rate − Discount + GST + Rounding",
            "Balance Sheet Total = Liabilities + Capital = Assets",
          ],
          flashcards: [
            { front: "Name any five predefined groups in Tally.", back: "Capital Account, Loans (Liability), Current Assets, Current Liabilities, Sales Accounts, Purchase Accounts, Sundry Debtors, Sundry Creditors, Cash-in-Hand, Bank Accounts — any five." },
            { front: "Which voucher records a sales return in Tally?", back: "Credit Note voucher (Purchase return uses a Debit Note)." },
          ],
          quiz: [
            {
              id: "q131-19",
              question: "In Tally, cash deposited into the bank is recorded using which voucher?",
              options: ["Payment voucher", "Receipt voucher", "Contra voucher", "Journal voucher"],
              correctIndex: 2,
              explanation: "Contra voucher records transfers between cash and bank (cash deposited or withdrawn) without affecting total cash+bank.",
            },
            {
              id: "q131-20",
              question: "Which Tally report shows the opening and closing balances of all ledger accounts?",
              options: ["Stock Summary", "Trial Balance", "Day Book", "Ratio Analysis"],
              correctIndex: 1,
              explanation: "The Trial Balance lists debit and credit closing balances of all ledgers; the Day Book lists all transactions chronologically.",
            },
          ],
        },
      ],
    },
  ],
};
