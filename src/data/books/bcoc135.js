export const bcoc135 = {
  code: "BCOC-135",
  title: "Company Law",
  credits: 6,
  category: "Discipline Specific Core (DSC)",
  officialBlocks: "5 Blocks • 20 Units",
  description:
    "Companies Act, 2013 — nature and types of companies, promotion and incorporation, memorandum and articles, prospectus, corporate veil, share capital, directors, meetings, dividends, audit, NCLAT and winding up. Covers IGNOU Blocks 1–5.",
  chapters: [
    {
      id: "bcoc135-ch1",
      number: 1,
      title: "Company: Nature, Types, Promotion & Formation",
      summary: "Meaning and characteristics of a company, types of companies, promoter and promotion, incorporation and pre-incorporation contracts.",
      topics: [
        {
          id: "bcoc135-t1",
          title: "Nature, Features & Types of Companies",
          content: `A company is an artificial person created by law, having a separate legal entity, perpetual succession, common seal (now optional), limited liability and transferable shares. Salomon v. Salomon & Co. established that a company is distinct from its members. Its features: incorporation, separate legal personality, limited liability, perpetual succession, right to own property and sue/be sued in its own name, transferability of shares, separation of ownership from management and capacity to contract.

Types of companies:
- On the basis of incorporation: statutory companies (created by special Act, e.g., RBI, LIC) and registered companies (under Companies Act, 2013).
- On the basis of liability: limited by shares (members' liability limited to unpaid amount on shares), limited by guarantee (members guarantee a fixed amount on winding up), unlimited company.
- On the basis of control: holding company (controls subsidiary through majority shares/board control), subsidiary company, associate company (significant influence/20% voting power or joint venture).
- On the basis of access to capital: private company (2–200 members, restricted transfer, no public invitation), public company (minimum 7 members, no maximum, free transfer, prospectus).
- One Person Company (OPC): private company with one shareholder, at least one director; must nominate a nominee; eligible only for certain activities (cannot do NBFC investment etc.).
- Government company: government holds ≥51% paid-up share capital.
- Foreign company: incorporated outside India but has a place of business in India.
- Small company, dormant company, producer company, not-for-profit/Section 8 company.
- On the basis of control/ownership: public sector, private sector, joint sector, cooperative.

Corporate veil: the separate personality of the company. Courts may lift the veil to look at the real persons behind it — for fraud or improper conduct, tax evasion, sham companies, avoidance of welfare legislation, enemy character, or where the company is an agent/alter ego of the State or members.`,
          mnemonic: "Company = Artificial Person + Separate Entity + Limited Liability + Perpetual Succession + Transferable Shares.",
          example: "Mr. X forms a private limited company 'X Traders Pvt. Ltd.' and holds 99% shares. If the company breaches a contract, generally only the company is liable; Mr. X's personal assets are protected unless the corporate veil is lifted for fraud.",
          keyFormulas: [
            "Private company: 2–200 members; Public company: minimum 7 members (no maximum)",
            "Government company: ≥51% paid-up share capital held by Government",
            "OPC: 1 shareholder + minimum 1 director + nominee",
          ],
          flashcards: [
            { front: "Which case established the separate legal entity of a company?", back: "Salomon v. Salomon & Co. Ltd. (1897) — the company is distinct from its shareholders." },
            { front: "What is a subsidiary company?", back: "A company in which the holding company controls the composition of the Board or exercises more than half the total voting power (Sec 2(87))." },
          ],
          quiz: [
            {
              id: "q135-1",
              question: "The maximum number of members in a private company is:",
              options: ["50", "100", "200", "No limit"],
              correctIndex: 2,
              explanation: "A private company can have a maximum of 200 members under the Companies Act, 2013 (excluding present and past employee-members in certain cases).",
            },
            {
              id: "q135-2",
              question: "A company in which the Government holds 51% or more of the paid-up share capital is called a:",
              options: ["Foreign company", "Government company", "Small company", "Dormant company"],
              correctIndex: 1,
              explanation: "Section 2(45) defines a government company as one in which not less than 51% of the paid-up share capital is held by the Central/State Government(s), jointly or separately.",
            },
          ],
        },
        {
          id: "bcoc135-t2",
          title: "Promoter, Promotion & Formation of a Company",
          content: `A promoter (Sec 2(69)) is a person who formulates a plan for setting up a company, takes the necessary steps for its incorporation and is named in the prospectus or identified by the company in its annual return as a promoter. A promoter is not a trustee or agent of the company, but stands in a fiduciary position towards it: he must disclose all material facts, not make secret profits, and account for any benefit received in promoting the company. He is personally liable for pre-incorporation contracts unless the company adopts them after incorporation through a fresh contract; the company is not bound by contracts made before its incorporation.

Stages in formation:
1. Promotion: conceiving the business idea, feasibility study, arranging resources and choosing the form of organisation.
2. Incorporation/Registration: application in SPICe+ (Simplified Proforma for Incorporating Company Electronically) with DIN, name reservation, MOA, AOA, registered office details, declaration by professionals and subscribers, payment of fees; Registrar issues Certificate of Incorporation with CIN.
3. Commencement of business: for a public company having share capital, file declaration with the Registrar (within 180 days) confirming receipt of minimum subscription and payment of share capital; then commence operations.
4. Raising capital: issue prospectus/private placement/rights issue; obtain listing permission if listed.

Authorities under the Companies Act, 2013: Ministry of Corporate Affairs (MCA), Registrar of Companies (ROC), Regional Director, Central Government, SEBI (for listed companies), National Company Law Tribunal (NCLT) and National Company Law Appellate Tribunal (NCLAT), and Special Courts.`,
          mnemonic: "Promotion → Incorporation → Commencement → Capital Raising.",
          example: "A promoter signs a lease for office space in the proposed company's name before incorporation. The company is not automatically bound; after incorporation it must enter a fresh lease or pass a resolution adopting the contract.",
          keyFormulas: [
            "Certificate of Incorporation = conclusive evidence of valid registration",
            "Pre-incorporation contract: company not bound unless ratified/adopted by fresh contract",
          ],
          flashcards: [
            { front: "What is the legal position of a promoter?", back: "He is not a trustee or agent of the company but stands in a fiduciary position and must disclose secret profits and material facts." },
            { front: "Name the forms used for company incorporation.", back: "SPICe+ (INC-32) with eMOA (INC-33), eAOA (INC-34), AGILE-PRO for GST/EPFO/ESIC etc." },
          ],
          quiz: [
            {
              id: "q135-3",
              question: "A promoter stands in which relationship with the proposed company?",
              options: ["Agent", "Trustee", "Fiduciary", "Employee"],
              correctIndex: 2,
              explanation: "A promoter is neither a trustee nor an agent but occupies a fiduciary position towards the company and must act in its best interest.",
            },
            {
              id: "q135-4",
              question: "Which document is conclusive evidence of the valid incorporation of a company?",
              options: ["Memorandum of Association", "Certificate of Incorporation", "Prospectus", "Articles of Association"],
              correctIndex: 1,
              explanation: "Section 7(2) provides that the Certificate of Incorporation issued by the Registrar is conclusive evidence that the company is duly registered.",
            },
          ],
        },
      ],
    },
    {
      id: "bcoc135-ch2",
      number: 2,
      title: "Constitutional Documents & Prospectus",
      summary: "MOA, AOA, ultra vires, indoor management, constructive notice, lifting the veil and prospectus rules.",
      topics: [
        {
          id: "bcoc135-t3",
          title: "Memorandum & Articles of Association",
          content: `Memorandum of Association (MOA) is the company's charter — it defines the company's name, objects, scope of activities and its relationship with the outside world. It contains:
1. Name clause (ends with "Limited"/"Private Limited"; not identical/undesirable).
2. Registered office clause (State; intimation of full address within 30 days of incorporation).
3. Object clause (main, ancillary and other objects; alteration by special resolution and central government approval in specified cases).
4. Liability clause (limited by shares/guarantee/unlimited).
5. Capital clause (authorised share capital and division into shares).
6. Association/subscription clause (subscribers and their shareholding) and Nomination clause (for OPC).

Articles of Association (AOA) are the internal regulations governing the management of the company — share allotment, calls, transfer, general meetings, voting, directors, dividends, accounts, etc. Table F of Schedule I applies if a company does not adopt its own articles.

Legal effects: MOA and AOA bind the company and its members to each other; they constitute a contract between the company and its members. A member can enforce them, but generally cannot enforce a contract between the company and an outsider.

Doctrine of Ultra Vires: an act beyond the objects clause or the powers conferred by the Companies Act/MOA is void (ultra vires the company). Even if all shareholders consent, an ultra vires act cannot be ratified. Consequences: injunction to restrain, personal liability of directors for ultra vires loans/acts, and no legal enforceability of ultra vires contracts. Acts within the powers but beyond the authority of directors may be ratified by the company (intra vires).

Doctrine of Indoor Management (Turquand's Rule): an outsider dealing with the company in good faith may assume that the internal procedures and articles have been complied with; he need not inspect the internal records. Exceptions: outsider had actual/knowledge of irregularity, suspicious circumstances put him on inquiry, document relied on is a forgery, no knowledge of articles/constructive notice, or the act is ultra vires or outside apparent authority of the officer.

Doctrine of Constructive Notice: MOA and AOA are public documents registered with the ROC; every person dealing with the company is deemed to have read and understood them. It is the public counterpart of indoor management.

Lifting the corporate veil: exceptions as noted earlier — fraud, tax evasion, sham, avoidance of statutory obligations, enemy character, agency, or where a company is merely an alias of another.`,
          mnemonic: "MOA = External charter; AOA = Internal rulebook; Ultra vires = Beyond objects (void); Indoor management = Insiders must follow rules, outsiders can assume compliance.",
          example: "A company's MOA allows only software development. It lends money for a real-estate speculation. The transaction is ultra vires and void, even if the directors and all shareholders approved it.",
          keyFormulas: [
            "MOA clauses: Name – Registered Office – Object – Liability – Capital – Association",
            "Alteration of AOA: special resolution; MOA object/name alteration needs special resolution + CG approval in specified cases",
          ],
          flashcards: [
            { front: "What is the doctrine of indoor management?", back: "Outsiders dealing with a company in good faith can presume that internal procedures and articles are complied with; they need not inquire into internal regularity." },
            { front: "State any two exceptions to indoor management.", back: "Actual or constructive knowledge of irregularity, suspicion of irregularity, forgery, or ultra vires acts." },
          ],
          quiz: [
            {
              id: "q135-5",
              question: "The doctrine of ultra vires applies to acts that are:",
              options: ["Within the powers of directors but irregular", "Beyond the objects clause of the company", "Approved by all shareholders", "Within the articles but not memorandum"],
              correctIndex: 1,
              explanation: "Ultra vires means beyond the powers/objects of the company as stated in the MOA; such acts are void and cannot be ratified.",
            },
            {
              id: "q135-6",
              question: "The rule of indoor management is also known as:",
              options: ["Salomon's rule", "Turquand's rule", "Doctrine of ultra vires", "Doctrine of eclipse"],
              correctIndex: 1,
              explanation: "The doctrine of indoor management originated in Royal British Bank v. Turquand (1856); outsiders may assume internal compliance.",
            },
          ],
        },
        {
          id: "bcoc135-t4",
          title: "Prospectus, Deemed Prospectus, Shelf & Red Herring Prospectus",
          content: `A prospectus (Sec 2(70)) is any document issued by a company inviting offers from the public for subscription or purchase of its securities. It must be dated, signed and filed with the ROC. Contents (Sec 26): company details, capital structure, objects, risk factors, promoters and management, project details, financial statements, auditor's report, terms of offer, underwriting, material contracts, Litigation, dividend policy, etc. A prospectus must include a "Risk Factors" section and a summary. Misleading statements attract criminal liability under Sec 34 (punishable under Sec 447) and civil liability under Sec 35.

Types:
- Deemed Prospectus (Sec 25): when a company allots or agrees to allot securities to an intermediary (e.g., a financial institution/bank) with a view to the securities being offered for sale to the public, the document by which the offer for sale is made is deemed to be a prospectus.
- Shelf Prospectus (Sec 31): a prospectus issued for the issue of securities in one or more tranches over a period of up to one year; requires filing with ROC; changes must be informed.
- Red Herring Prospectus (Sec 32): a prospectus that does not include complete particulars of the price or the number of securities offered; issued before the price is determined; must be filed with ROC at least 3 days before the opening of the offer.
- Abridged Prospectus: summary accompanying the application form.
- When prospectus is not required: private placement (Sec 42), rights issue (Sec 62), bonus issue (Sec 63), sweat equity, or offers to fewer than 200 persons (not being QIBs/employees under employee stock option schemes).

Shelf prospectus vs red herring: shelf is for multiple tranches with a fixed umbrella document (valid up to 1 year); red herring is preliminary and omits price/quantity.`,
          mnemonic: "Deemed = intermediary resells to public; Shelf = multiple tranches (1 year); Red Herring = price/quantity not fixed yet.",
          example: "A company issues a red herring prospectus for its IPO with a price band but no final price. After book-building, the final prospectus is filed with the ROC and the offer opens.",
          keyFormulas: [
            "Deemed prospectus = Offer for sale by intermediary → treated as prospectus (Sec 25)",
            "Shelf prospectus validity = up to 1 year from date of issue",
            "Red herring prospectus: file with ROC at least 3 days before opening",
          ],
          flashcards: [
            { front: "Define a deemed prospectus.", back: "When a company allots securities to an intermediary with a view to their resale to the public, the offer-for-sale document is deemed a prospectus under Section 25." },
            { front: "What is a red herring prospectus?", back: "A prospectus that does not contain complete particulars of price or number of securities; used before the final price is determined." },
          ],
          quiz: [
            {
              id: "q135-7",
              question: "A shelf prospectus is valid for a maximum period of:",
              options: ["3 months", "6 months", "1 year", "3 years"],
              correctIndex: 2,
              explanation: "Under Section 31, a shelf prospectus is valid for a period of up to one year from its date of issue.",
            },
            {
              id: "q135-8",
              question: "A prospectus that does not include complete particulars of the price or number of securities is called:",
              options: ["Shelf prospectus", "Deemed prospectus", "Red herring prospectus", "Abridged prospectus"],
              correctIndex: 2,
              explanation: "Section 32 defines a red herring prospectus as one that does not include complete particulars of the quantum or price of the securities offered." ,
            },
          ],
        },
      ],
    },
    {
      id: "bcoc135-ch3",
      number: 3,
      title: "Share Capital, Management, Meetings & Dividends",
      summary: "Shares, share capital, allotment, transfer, forfeiture, buyback, directors, company secretary, meetings and resolutions, dividends.",
      topics: [
        {
          id: "bcoc135-t5",
          title: "Share Capital, Shares & Dividends",
          content: `Share (Sec 2(84)) is a share in the share capital of a company, including stock. Nature: movable property, transferable, carries rights (dividend, voting, return of capital on winding up). Types: equity shares (residual ownership, voting rights, variable dividend) and preference shares (preferential right to dividend and repayment of capital; may be cumulative, non-cumulative, participating, non-participating, redeemable, convertible).

Share capital: authorised/nominal capital (maximum capital stated in MOA), issued capital, subscribed capital, paid-up capital, called-up capital and uncalled capital. Equity shares with differential rights as to dividend, voting or otherwise can be issued with shareholder approval and prescribed conditions; non-voting equity shares are not permitted in India (except differential rights within limits).

Issue of shares: public issue (IPO/FPO), private placement (Sec 42, offer to ≤200 persons), rights issue (Sec 62 — existing shareholders), bonus issue (Sec 63 — capitalisation of reserves, no cash), sweat equity shares (issued for consideration other than cash to employees/directors for intellectual property or know-how), employee stock options. Allotment (Sec 39/40): cannot be made unless minimum subscription is received and application money is at least 5% of nominal value or as prescribed; return of allotment in PAS-3 within 30 days. Calls must follow articles, with at least 14 days' notice; interest on calls in advance/arrears as per Table F.

Transfer and transmission (Sec 56): transfer by instrument in Form SH-4, stamped and delivered with certificate; transmission on death/insolvency by operation of law. A private company may restrict transfer under articles; refusal must be communicated within 30 days.

Forfeiture of shares: cancellation of membership for non-payment of calls; must be authorised by articles, proper notice (14 days) and board resolution; forfeited shares can be reissued. Effect: shareholder loses rights; amount already paid is forfeited and transferred to Forfeited Shares A/c (capital reserve on reissue).

Buy-back (Sec 68–70): company may purchase its own shares/other specified securities subject to limits (up to 25% of paid-up capital + free reserves; debt-equity ratio ≤ 2:1; board/special resolution; sources: free reserves, securities premium, proceeds of fresh issue of shares/debentures). Cannot buy back through subsidiary or for treasury speculations.

Dividend (Sec 123–127): paid out of current year's profits or accumulated profits of previous years after providing for depreciation; no dividend from capital. Interim dividend may be declared by the Board. Unpaid/unclaimed dividend must be transferred to the Unpaid Dividend Account within 7 days of expiry of 30 days from declaration, then to the Investor Education and Protection Fund (IEPF) after 7 years; shares in respect of which dividend has not been claimed for 7 consecutive years are also transferred to IEPF.`,
          mnemonic: "Allotment needs minimum subscription; Forfeiture = non-payment of calls; Buy-back limits 25% / debt-equity 2:1; IEPF after 7 years.",
          example: "A company declares a dividend of ₹5 per share on 10,000 shares = ₹50,000. If ₹8,000 remains unclaimed after 30 days, it goes to the Unpaid Dividend Account; after 7 years it is transferred to IEPF.",
          keyFormulas: [
            "Buy-back limit = 25% of (paid-up equity capital + free reserves); Debt-equity ≤ 2:1",
            "Minimum application money on public issue = 5% of nominal value (or as prescribed)",
            "Unclaimed dividend → Unpaid Dividend A/c in 7 days after 30 days → IEPF after 7 years",
          ],
          flashcards: [
            { front: "From which sources can a company buy back its own shares?", back: "Free reserves, securities premium account, or proceeds of a fresh issue of shares/debentures, subject to limits." },
            { front: "When must unpaid dividend be transferred to IEPF?", back: "After 7 years from the date of transfer to the Unpaid Dividend Account." },
          ],
          quiz: [
            {
              id: "q135-9",
              question: "The maximum limit for buy-back of shares is generally:",
              options: ["10% of paid-up capital + free reserves", "25% of paid-up capital + free reserves", "50% of net worth", "100% of free reserves"],
              correctIndex: 1,
              explanation: "Section 68 limits buy-back to 25% of the aggregate of paid-up capital and free reserves (with debt-equity ratio not exceeding 2:1).",
            },
            {
              id: "q135-10",
              question: "Unclaimed dividend is transferred to the Investor Education and Protection Fund after:",
              options: ["1 year", "3 years", "5 years", "7 years"],
              correctIndex: 3,
              explanation: "Unpaid/unclaimed amounts are transferred to IEPF after 7 years from the date they became due for payment.",
            },
          ],
        },
        {
          id: "bcoc135-t6",
          title: "Directors, Company Secretary, Meetings & Resolutions",
          content: `Directors (Sec 2(34)) are individuals appointed to the Board of Directors; the Board manages the company's affairs. Minimum directors: public company 3, private company 2, OPC 1; at least one resident director (stayed in India ≥182 days in the previous calendar year); at least one woman director for prescribed companies. Types: executive/managing/whole-time directors and non-executive/independent directors. Appointment by shareholders in general meeting; casual vacancy filled by Board; additional director, alternate director, nominee director. Legal position: directors are agents, trustees and officers of the company; they owe fiduciary duties (act in good faith, avoid conflicts, not make secret profits, exercise care and diligence — Sec 166). Liabilities: to the company for ultra vires acts, breach of duty, fraud; to third parties for torts/contracts as agents or for fraudulent trading; criminal liability for offences under the Act. Disqualifications (Sec 164): unsound mind, undischarged insolvent, convicted of certain offences, non-payment of calls, etc. Managerial remuneration is subject to Sec 197 limits (11% of net profits overall, individual limits) and approval of shareholders/Central Government if exceeded.

Company Secretary (Sec 2(51)): a member of ICSI appointed as Company Secretary (KMP) in prescribed companies; responsible for board procedures, compliance with company law, secretarial records, share transfers, meetings and filings. Appointed by the Board; removal as per the Act and appointment letter. Duties: advise the Board, ensure compliance, maintain statutory registers, sign annual return, assist in meetings, CSR and governance.

Company meetings: Annual General Meeting (AGM) — every company must hold AGM each year (first AGM within 9 months of first financial year end, subsequent within 6 months of financial year end; gap ≤15 months), notice of 21 clear days, ordinary business (accounts, dividend, auditors, directors) and special business. Extraordinary General Meeting (EGM) — called by Board or on requisition by members (10% of paid-up capital/voting power). Board meetings — at least 4 per year, gap ≤120 days. Class meetings, creditor meetings, committee meetings. Requisites: proper notice, quorum (public: 5, private: 2 members present in person; unless articles provide otherwise), chairperson, proxies (members can appoint; proxy cannot speak/vote except on show of hands/ poll as allowed; not counted for quorum), voting, minutes within 30 days.

Resolutions: ordinary resolution (simple majority of votes cast; ordinary business), special resolution (at least 3 times the votes cast in favour; e.g., alteration of MOA/AOA, change of name/object, buy-back, winding up voluntarily), board resolution (passed at Board meeting), circular resolution (by circulation, confirmed at next meeting).`,
          mnemonic: "Directors = Agents + Trustees + Officers; AGM every year, 21 clear days' notice, quorum 5/2; Special resolution = 3:1 majority.",
          example: "A public company must hold its first AGM within 9 months of closing its first financial year. If its first financial year ends on 31 March 2027, the AGM must be held by 31 December 2027.",
          keyFormulas: [
            "AGM: first within 9 months of first FY end; later within 6 months of FY end; gap ≤15 months",
            "Special resolution: votes in favour ≥ 3 × votes against",
            "Board strength: public 3, private 2, OPC 1; at least 1 resident director",
          ],
          flashcards: [
            { front: "What is the difference between ordinary and special resolution?", back: "Ordinary resolution needs a simple majority of votes cast; special resolution needs at least 3 times the votes cast in favour." },
            { front: "Who cannot be a director?", back: "A person of unsound mind, an undischarged insolvent, a person convicted of specified offences, or one disqualified under Section 164." },
          ],
          quiz: [
            {
              id: "q135-11",
              question: "A special resolution requires votes in favour to be at least:",
              options: ["50% of votes cast", "60% of votes cast", "75% (3 times votes against)", "90% of votes cast"],
              correctIndex: 2,
              explanation: "Section 114(2) requires at least three times as many votes in favour as against, i.e., a 75% majority of votes cast.",
            },
            {
              id: "q135-12",
              question: "The minimum number of directors in a public company is:",
              options: ["1", "2", "3", "7"],
              correctIndex: 2,
              explanation: "Section 149(1) requires a public company to have at least 3 directors, a private company 2 and an OPC 1.",
            },
          ],
        },
      ],
    },
    {
      id: "bcoc135-ch4",
      number: 4,
      title: "Accounts, Audit, NCLAT & Winding Up",
      summary: "Books of accounts, audit committee, auditor, whistle blowing, insider trading, NCLAT and modes of winding up.",
      topics: [
        {
          id: "bcoc135-t7",
          title: "Accounts, Audit Committee, Auditors & Whistle Blowing",
          content: `Books of account (Sec 128): every company must keep books of account at its registered office (or other place intimated to ROC) showing all receipts and expenditure, sales and purchases of goods, assets and liabilities, and statements of inventory. Books may be maintained electronically; preserved for 8 financial years. Financial statements (Sec 129) must give a true and fair view and comply with accounting standards (Ind AS/AS); consolidated financial statements where required. Board report (Sec 134) and auditor's report are attached.

Audit Committee (Sec 177): every listed company and prescribed classes of companies (public companies with paid-up capital ≥₹10 crore, turnover ≥₹100 crore, loans/borrowings ≥₹50 crore, etc.) must constitute an Audit Committee of at least 3 directors, majority independent, with at least one member having accounting/financial expertise. Role: review financial statements, internal controls, risk management, auditor's appointment/remuneration, whistle-blower mechanism, related-party transactions and internal audit. It acts as a bridge between the Board, auditors and management.

Auditor (Sec 139–148): appointed by shareholders at AGM for 5 years (individual/ firm), subject to rotation for prescribed companies; eligibility, disqualifications and powers/duties under Sec 143 (report on accounts, compliance with accounting standards, fraud reporting, internal control, going concern, etc.). Auditor's report contents: whether accounts give a true and fair view, compliance with AS/Ind AS, observations on qualifications, fraud noticed, and compliance with Sec 143(3). Auditor can be removed by shareholders (special resolution/prior approval) and resigns via Form ADT-3.

Whistle Blowing: a mechanism for employees/directors/outsiders to report unethical behaviour, fraud, violation of law or company policy. Companies Act Sec 177(9)–(10) requires listed/prescribed companies to establish a vigil mechanism; the Audit Committee oversees it. Whistle-blowers are protected from retaliation, victimisation and dismissal; identity is kept confidential; SEBI (LODR) also requires a whistle-blower policy.

Insider trading: trading in securities by an insider (director, KMP, promoter, employee with access to unpublished price-sensitive information — UPSI) while in possession of UPSI. It is illegal under SEBI (Prohibition of Insider Trading) Regulations, 2015 because it violates fairness and investor confidence; penalties include disgorgement, fines and imprisonment.`,
          mnemonic: "Audit Committee = 3 directors, majority independent, financial expert; Auditor = 5-year term, fraud reporting; Whistle-blower = protected disclosure.",
          example: "A listed company's Audit Committee reviews its quarterly results, meets the statutory auditor without management present, and oversees a whistle-blower complaint alleging bribery by a senior manager.",
          keyFormulas: [
            "Audit Committee: minimum 3 directors; majority independent; ≥1 financial/accounting expert",
            "Books of account preserved for 8 financial years",
            "Auditor's term: 5 years (one term) subject to rotation for prescribed companies",
          ],
          flashcards: [
            { front: "What is the role of the Audit Committee?", back: "Oversee financial reporting, internal controls, risk management, auditor independence, related-party transactions and the whistle-blower mechanism." },
            { front: "What is insider trading?", back: "Trading in a company's securities by an insider while in possession of unpublished price-sensitive information (UPSI), prohibited by SEBI regulations." },
          ],
          quiz: [
            {
              id: "q135-13",
              question: "An Audit Committee must have a minimum of how many directors?",
              options: ["2", "3", "5", "7"],
              correctIndex: 1,
              explanation: "Section 177 requires every listed company and prescribed class of companies to have an Audit Committee of at least 3 directors, with a majority being independent.",
            },
            {
              id: "q135-14",
              question: "Whistle-blower protection is mainly intended to:",
              options: ["Punish employees who report fraud", "Encourage disclosure of wrongdoing without fear of retaliation", "Increase dividend payments", "Replace the statutory auditor"],
              correctIndex: 1,
              explanation: "A vigil/whistle-blower mechanism protects genuine disclosures of unethical or illegal conduct from victimisation and keeps the complainant's identity confidential.",
            },
          ],
        },
        {
          id: "bcoc135-t8",
          title: "NCLAT, Unpaid Dividend, Compromises & Winding Up",
          content: `National Company Law Tribunal (NCLT): a quasi-judicial body constituted under the Companies Act, 2013 (Sec 408) to adjudicate company law matters — incorporation/deregistration, oppression and mismanagement (Sec 241–246), compromises, arrangements and amalgamations (Sec 230–234), reduction of capital, winding up (Sec 270–271), insolvency matters under IBC, and class action suits. Appeals from NCLT go to the National Company Law Appellate Tribunal (NCLAT) within 45 days; appeals from NCLAT go to the Supreme Court on questions of law within 60 days.

Unpaid and unclaimed dividend: as noted, transfer to Unpaid Dividend Account within 7 days of 30 days from declaration; 7-year rule for IEPF; penalty for failure (Sec 124/125). Also applies to application money, matured deposits, debentures, etc.

Compromise/arrangement (Sec 230): compromise or arrangement between a company and its creditors/members requires an application to NCLT, meeting convened by NCLT order, approval by majority representing 75% in value of creditors/members present and voting, and sanction by NCLT. Amalgamation can be effected through this route (or fast-track merger for small/start-up companies). Dissenters get valuation of shares under Sec 235/236.

Winding up (Sec 270): dissolution of the company's affairs and liquidation of assets. Modes:
1. Winding up by the Tribunal (NCLT) — compulsory winding up under Section 271 on grounds such as a special resolution of the company, acting against the sovereignty/integrity/security of India, default in filing financial statements or annual returns for five consecutive years, default in transferring amounts to IEPF or repaying deposits, or where the Tribunal considers it just and equitable (insolvent companies are largely dealt with under the Insolvency and Bankruptcy Code, 2016). Procedure: petition, hearing, winding-up order, appointment of liquidator, public announcement, statement of affairs, realization and distribution of assets, dissolution order.
2. Voluntary winding up — members' voluntary winding up (company is solvent; special resolution + declaration of solvency) or creditors' voluntary winding up (company is insolvent; creditors' meeting). The liquidator realizes assets, pays creditors and distributes surplus to members.
3. Fast-track winding up for small companies, start-ups, etc.

Differences and consequences: winding up is a legal process of liquidating assets; dissolution is the final stage when the company's name is struck off and its legal existence ends. On winding up, the company ceases to carry on business except as beneficial for liquidation; employees are retrenched; contributories pay unpaid amounts on shares; preferential payments (Sec 326) like workmen's dues, secured creditors etc. are made before ordinary creditors.`,
          mnemonic: "NCLT → NCLAT (45 days) → Supreme Court (60 days). Winding up = process; Dissolution = end of legal existence.",
          example: "If a company fails to file its annual returns for five consecutive years, the ROC/Tribunal may order winding up. The liquidator then sells assets and pays creditors in the statutory order of preference.",
          keyFormulas: [
            "Compromise/arrangement approval: majority in number representing 75% in value of members/creditors present and voting",
            "Appeal NCLT → NCLAT: 45 days; NCLAT → Supreme Court: 60 days (question of law)",
          ],
          flashcards: [
            { front: "What is the difference between winding up and dissolution?", back: "Winding up is the process of collecting assets, paying liabilities and distributing surplus; dissolution is the final end of the company's legal existence." },
            { front: "Name any three grounds for winding up by the Tribunal.", back: "Special resolution for Tribunal winding up, acting against sovereignty/integrity of India, default in filing financial statements/annual returns for five consecutive years, or just and equitable grounds." },
          ],
          quiz: [
            {
              id: "q135-15",
              question: "An appeal against an NCLT order lies to NCLAT within:",
              options: ["15 days", "30 days", "45 days", "60 days"],
              correctIndex: 2,
              explanation: "Section 421 provides an appeal to NCLAT within 45 days of receipt of the NCLT order, with condonation of delay possible.",
            },
            {
              id: "q135-16",
              question: "Winding up of a company by the Tribunal is also known as:",
              options: ["Members' voluntary winding up", "Creditors' voluntary winding up", "Compulsory winding up", "Fast-track winding up"],
              correctIndex: 2,
              explanation: "Winding up by the Tribunal (NCLT) is compulsory winding up ordered by the Tribunal, as distinct from voluntary winding up initiated by the company.",
            },
          ],
        },
      ],
    },
  ],
};
