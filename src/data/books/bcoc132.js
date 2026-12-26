export const bcoc132 = {
  code: "BCOC-132",
  title: "Business Organisation and Management",
  credits: 6,
  category: "Discipline Specific Core (DSC)",
  officialBlocks: "5 Blocks • 20 Units",
  description:
    "Foundations of business, forms of business organisation, MSMEs, business ethics and innovation, management functions, communication, motivation, leadership and functional areas of management. Covers IGNOU Blocks 1–5.",
  chapters: [
    {
      id: "bcoc132-ch1",
      number: 1,
      title: "Foundations of Business & Business Enterprises",
      summary: "Business, commerce, industry, trade and aids to trade; sole proprietorship, partnership, company, cooperative, public enterprise, MNC and MSME.",
      topics: [
        {
          id: "bcoc132-t1",
          title: "Business, Commerce, Industry & Aids to Trade",
          content: `Business means all economic activities carried out regularly to produce and exchange goods and services for profit. Its main characteristics are regularity, profit motive, risk, uncertainty, creative activity, customer satisfaction and social responsibility.

Branches of business:
1. Industry: extraction (mining, fishing), genetic (farming, poultry), manufacturing (analysing, synthesising, assembling) and construction. Also classified by size (cottage, small, large) and ownership (private, public, cooperative, joint).
2. Commerce: trade + aids to trade. Trade includes internal trade (wholesale, retail) and external trade (import, export, entrepot). Aids to trade remove obstacles of trade: banking, insurance, transport, warehousing, communication, advertising, packaging, branding and mercantile agents.

Functions of commerce include buying, selling, transportation, storage, financing, risk-bearing, standardisation, grading, packaging, advertising and market information.

Importance of business and commerce: generates employment and income, raises standard of living, uses natural and capital resources, promotes capital formation, earns foreign exchange, supports economic growth and supplies goods and services. Modern business has shifted from local markets to e-commerce, digital payments, global supply chains and service-based economies.`,
          mnemonic: "Aids to Trade = B-I-T-W-C-A-P-B (Banking, Insurance, Transport, Warehousing, Communication, Advertising, Packaging, Branding).",
          example: "A farmer grows wheat (genetic industry), a mill converts it to flour (manufacturing), a wholesaler and retailer distribute it (trade), while a bank finances, a transporter carries and an insurer covers the goods (aids to trade).",
          keyFormulas: [
            "Business = Industry + Commerce",
            "Commerce = Trade (Internal + External) + Aids to Trade",
          ],
          flashcards: [
            { front: "What are aids to trade?", back: "Support services that remove obstacles in trade: banking, insurance, transport, warehousing, communication, advertising, packaging, branding and agents." },
            { front: "Distinguish industry from commerce.", back: "Industry produces/extracts goods or services; commerce distributes and facilitates their exchange through trade and aids to trade." },
          ],
          quiz: [
            {
              id: "q132-1",
              question: "Which of the following is an aid to trade?",
              options: ["Mining", "Warehousing", "Manufacturing", "Farming"],
              correctIndex: 1,
              explanation: "Warehousing stores goods until they are sold, removing the obstacle of time; it is an aid to trade.",
            },
            {
              id: "q132-2",
              question: "Genetic industry is concerned with:",
              options: ["Extracting minerals from earth", "Reproducing and multiplying plants and animals", "Assembling parts", "Constructing roads"],
              correctIndex: 1,
              explanation: "The genetic industry includes agriculture, dairy, poultry, fisheries and forestry, where nature's reproductive capacity is used.",
            },
          ],
        },
        {
          id: "bcoc132-t2",
          title: "Forms of Business Organisation & MSMEs",
          content: `Sole Proprietorship: owned, managed and financed by one person. Features: single ownership, unlimited liability, no separate legal entity, full control, easy formation. Merits: quick decisions, secrecy, direct motivation, low cost. Demerits: limited capital, unlimited liability, lack of continuity, limited managerial skill. Suitable for small local trade and services.

Partnership: association of two or more persons (maximum 50 under the Companies Act; 10 in banking) who agree to share profits of a business carried on by all or any of them acting for all (Section 4, Indian Partnership Act, 1932). Features: agreement, sharing of profit, agency relationship, unlimited liability, no separate legal entity, restricted transfer of interest. Partnership deed records name, capital, profit ratio, duties, remuneration, admission/retirement and dispute settlement. Types: partnership at will, particular partnership, general partnership and Limited Liability Partnership (LLP) under the LLP Act, 2008, which gives limited liability and perpetual succession.

Joint Stock Company: artificial person, separate legal entity, perpetual succession, common seal (optional), limited liability, transferability of shares, separation of ownership and management. Private company: 2–200 members, restricted share transfer; public company: minimum 7 members, no maximum, free transfer.

Cooperative organisation: voluntary association of at least 10 persons registered under the Cooperative Societies Act, 1912; controlled democratically on "one member, one vote"; limited return on capital; service motive.

Public enterprise: owned and managed by government (departmental undertaking, statutory corporation, government company); aims at public service and balanced development.

Multinational Corporation (MNC): operates in more than one country with a central head office; brings capital, technology and jobs but may dominate local markets.

MSME: classified under the MSMED Act, 2006 by investment in plant & machinery (manufacturing) and equipment (services) as Micro, Small or Medium. Udyam (Udyog Aadhaar) registration gives priority-sector lending, collateral-free loans under CGTMSE, interest concession, delayed-payment protection, subsidy schemes, tender preference and easier access to markets.`,
          mnemonic: "Sole = One; Partnership = Agreement + Agency; Company = Separate Entity + Limited Liability; Cooperative = One Member One Vote.",
          example: "Two friends starting a neighbourhood café may choose a partnership; a fast-growing chain needing investor capital and limited liability should choose a private limited company; a group of dairy farmers may form a cooperative to get fair milk prices.",
          keyFormulas: [
            "Partnership: Profit sharing ratio as per deed; if silent, equally",
            "Private Company: 2–200 members; Public Company: minimum 7 members",
          ],
          flashcards: [
            { front: "Which document governs a partnership?", back: "The partnership deed; in the absence of a deed, the Indian Partnership Act, 1932 applies." },
            { front: "Name three benefits of Udyam (MSME) registration.", back: "Priority-sector credit, collateral-free loans/subsidies, protection against delayed payments, tender preference and access to government schemes." },
          ],
          quiz: [
            {
              id: "q132-3",
              question: "Which form of organisation has a separate legal entity and limited liability of owners?",
              options: ["Sole proprietorship", "General partnership", "Joint stock company", "Joint Hindu family business"],
              correctIndex: 2,
              explanation: "A company is incorporated under law, is a separate legal person and its members' liability is limited to unpaid share amounts or guarantee.",
            },
            {
              id: "q132-4",
              question: "In a cooperative society, voting is based on:",
              options: ["One share, one vote", "One member, one vote", "Capital contributed", "Number of employees"],
              correctIndex: 1,
              explanation: "Cooperatives follow democratic control: each member has one vote regardless of shareholding.",
            },
          ],
        },
      ],
    },
    {
      id: "bcoc132-ch2",
      number: 2,
      title: "Business Environment, Ethics & Innovation",
      summary: "CSR and business ethics, skill development, technology, innovation and the Digital India/e-commerce environment.",
      topics: [
        {
          id: "bcoc132-t3",
          title: "Business Ethics & Corporate Social Responsibility (CSR)",
          content: `Business ethics means applying moral principles and fairness to business decisions and behaviour. It goes beyond legal compliance to honesty, transparency, respect for stakeholders and accountability.

Major components of business ethics:
1. Honesty and integrity in dealings.
2. Fairness to customers, employees, suppliers, competitors and investors.
3. Respect for laws and regulations.
4. Transparency in accounting, marketing and governance.
5. Protection of employees' rights, health, safety and dignity.
6. Environmental responsibility and sustainable use of resources.
7. Philanthropy and community service.

Corporate Social Responsibility (CSR) is the continuing commitment of business to behave ethically and contribute to economic development while improving the quality of life of employees, their families, the local community and society. CSR has four components (Carroll's pyramid): economic, legal, ethical and philanthropic responsibilities. In India, Section 135 of the Companies Act, 2013 requires qualifying companies to spend at least 2% of average net profit of the last three years on CSR activities (education, health, environment, rural development, etc.).

Theories of CSR include shareholder theory (Friedman — maximise profit within law), stakeholder theory (Freeman — balance interests of all stakeholders), social contract theory (business owes obligations to society) and corporate citizenship theory (business as a responsible citizen).`,
          mnemonic: "CSR Pyramid = Economic → Legal → Ethical → Philanthropic (Remember: Every Legal Entity Pays).",
          example: "A tea company that pays fair wages, avoids misleading ads, treats factory waste before discharge and funds a local school is fulfilling economic, legal, ethical and philanthropic responsibilities.",
          keyFormulas: [
            "CSR spend (Sec 135) = 2% of average net profit of immediately preceding 3 financial years",
            "Business Ethics = Legal compliance + Moral responsibility",
          ],
          flashcards: [
            { front: "What are the four components of Carroll's CSR pyramid?", back: "Economic, legal, ethical and philanthropic responsibilities." },
            { front: "How much must eligible companies spend on CSR under Section 135?", back: "At least 2% of average net profit of the immediately preceding three financial years." },
          ],
          quiz: [
            {
              id: "q132-5",
              question: "Which of the following best describes CSR?",
              options: ["Donating to charity only", "A company's voluntary commitment to ethical behaviour and social/environmental welfare", "Maximising short-term profit", "Following tax laws"],
              correctIndex: 1,
              explanation: "CSR integrates social, environmental and ethical responsibility into business operations, not just one-off charity.",
            },
            {
              id: "q132-6",
              question: "Under Section 135 of the Companies Act, 2013, CSR spending is calculated on:",
              options: ["Current year's turnover", "2% of average net profit of the last three financial years", "5% of paid-up capital", "10% of net worth"],
              correctIndex: 1,
              explanation: "The CSR obligation is 2% of the average net profit of the immediately preceding three financial years.",
            },
          ],
        },
        {
          id: "bcoc132-t4",
          title: "Creativity, Innovation, Skill Development & Digital Business",
          content: `Creativity is the ability to generate new ideas or novel associations. Invention is the creation of a new product, process or device for the first time (a technical solution). Innovation is the practical application and commercialisation of a creative idea or invention so that it creates value. Innovation may be product, process, organisational, marketing or social innovation. The innovation process moves from idea generation → screening → feasibility analysis → development/prototyping → testing → commercialisation → diffusion.

Skill development: India faces a skill gap; only a small share of the workforce is formally trained. Approaches include formal vocational education, National Skill Development Corporation (NSDC), Industrial Training Institutes (ITIs), Pradhan Mantri Kaushal Vikas Yojana (PMKVY), apprenticeships, in-service training and digital learning. Strategies: industry partnerships, competency-based certification, on-the-job training, mobile learning, trainers' training and NSQF alignment.

Technology and Digital India: Digital India (launched 2015) aims to deliver government services digitally, build digital infrastructure as a utility, and improve digital literacy. Its pillars include broadband highways, universal mobile access, public internet access, e-governance, electronic delivery of services and IT for jobs. E-commerce (business-to-business, business-to-consumer, consumer-to-consumer, business-to-government) reduces costs, widens markets and speeds transactions, while creating challenges of logistics, trust, cybersecurity and regulation.`,
          mnemonic: "Creativity = Idea; Invention = New Thing; Innovation = Idea put to work and sold.",
          example: "A student imagines a solar bottle cooler (creativity); engineers build the first working prototype (invention); a company launches and sells it at scale (innovation).",
          keyFormulas: [
            "Innovation = Creativity + Commercial Application",
            "Digital India Pillars = Broadband, Mobile, Internet, e-Governance, Services, IT Jobs",
          ],
          flashcards: [
            { front: "Distinguish invention from innovation.", back: "Invention creates a new product/process for the first time; innovation applies it commercially or practically to create value." },
            { front: "Name any three schemes/initiatives for skill development.", back: "PMKVY, NSDC, ITIs/apprenticeship training, Skill India Mission — any three." },
          ],
          quiz: [
            {
              id: "q132-7",
              question: "Commercial application of a new idea or invention is called:",
              options: ["Creativity", "Invention", "Innovation", "Imitation"],
              correctIndex: 2,
              explanation: "Innovation converts an idea or invention into a useful, commercially viable product, process or service.",
            },
            {
              id: "q132-8",
              question: "Which of the following is NOT a pillar of the Digital India programme?",
              options: ["Broadband highways", "Universal access to mobile connectivity", "Public internet access", "Abolition of all indirect taxes"],
              correctIndex: 3,
              explanation: "Abolition of indirect taxes is not a Digital India pillar; GST is a separate tax reform.",
            },
          ],
        },
      ],
    },
    {
      id: "bcoc132-ch3",
      number: 3,
      title: "Management, Planning, Organising & Control",
      summary: "Management principles, planning and decision-making, organisation structure, delegation, span of control, coordination and control.",
      topics: [
        {
          id: "bcoc132-t5",
          title: "Management, Planning & Decision-Making",
          content: `Management is the process of getting things done through and with people efficiently and effectively to achieve organisational goals. It is a goal-oriented, universal, continuous, intangible, dynamic and multidisciplinary process. Functions: planning, organising, staffing, directing and controlling (KOONTZ); or planning, organising, commanding, coordinating and controlling (Fayol). Management levels: top, middle and lower/supervisory. Fayol's 14 principles include division of work, authority and responsibility, discipline, unity of command, unity of direction, subordination of individual interest, fair remuneration, centralisation/decentralisation, scalar chain, order, equity, stability of tenure, initiative and esprit de corps. Taylor's scientific management emphasised science, harmony, cooperation and mental revolution, with techniques like time study, motion study, standardisation and differential piece wage.

Planning is deciding in advance what to do, how to do it, when to do it and who is to do it. It is goal-oriented, a primary function, pervasive, continuous, flexible and involves choice among alternatives. Steps: setting objectives → developing premises → identifying alternatives → evaluating alternatives → selecting the best plan → implementing → follow-up/review. Benefits: reduces uncertainty, avoids overlapping, sets standards for control; limitations: rigidity, cost, delay, and plans based on forecasts may fail.

Decision-making is choosing the best course of action from alternatives. Scientific decision-making steps: define the problem → collect information → identify alternatives → evaluate alternatives → select the best alternative → implement → review the decision. Types: programmed and non-programmed decisions; individual and group decisions.`,
          mnemonic: "Planning Steps = O-P-I-E-S-I-F (Objectives, Premises, Identify, Evaluate, Select, Implement, Follow-up).",
          example: "A retail chain plans to open 20 new stores: it sets a 12-month target, forecasts footfall and rents, compares three cities, selects a tier-2 city cluster, budgets ₹40 crore and reviews quarterly.",
          keyFormulas: [
            "Management = Efficiency (doing things right) + Effectiveness (doing the right things)",
            "Planning → Organising → Staffing → Directing → Controlling",
          ],
          flashcards: [
            { front: "State Fayol's principle of unity of command.", back: "Each employee should receive orders from only one superior to avoid confusion and conflict." },
            { front: "What is the first step in planning?", back: "Setting clear objectives for the organisation or unit." },
          ],
          quiz: [
            {
              id: "q132-9",
              question: "Which principle of management states that each employee should have only one boss?",
              options: ["Unity of direction", "Unity of command", "Esprit de corps", "Scalar chain"],
              correctIndex: 1,
              explanation: "Unity of command means one subordinate should receive orders from one superior only; unity of direction is one head and one plan for a group of activities.",
            },
            {
              id: "q132-10",
              question: "Planning is considered a primary function of management because:",
              options: ["It is done only by top management", "It precedes all other functions and sets their basis", "It requires no forecasting", "It is always rigid"],
              correctIndex: 1,
              explanation: "Organising, staffing, directing and controlling are designed around plans, so planning comes first logically.",
            },
          ],
        },
        {
          id: "bcoc132-t6",
          title: "Organising, Delegation, Span of Control & Control",
          content: `Organising is identifying and grouping activities, assigning duties, delegating authority and coordinating relationships to achieve objectives. Organisation structure shows the formal pattern of authority and communication. Types of organisation: line, functional, line-and-staff, committee, matrix and project. Formal organisation is deliberately designed; informal organisation arises from personal relationships and social interaction.

Departmentation is grouping related activities into departments: by function (production, marketing, finance, HR), product, territory, customer, process or time. It brings specialisation, coordination and clear responsibility, but may create departmental rivalry and costly duplication.

Delegation of authority is the assignment of responsibility and authority from a superior to a subordinate, along with accountability. Elements: responsibility, authority and accountability. Principles: delegation by expected results, parity of authority and responsibility, unity of command, definition of limits, and accountability cannot be delegated. Barriers: fear of losing control, inadequacy of subordinates, lack of trust, unclear limits and perfectionism.

Span of control (span of management) is the number of subordinates a manager can supervise effectively. Wide spans create flat structures and faster decisions; narrow spans create tall structures with close supervision and higher cost. Factors affecting span: nature of work, competence of subordinates, ability of the manager, degree of delegation, physical proximity, use of standards and communication systems.

Control is measuring actual performance against standards, finding deviations and taking corrective action. Steps: setting standards → measuring performance → comparing with standards → analysing deviations → corrective action. Types: feed-forward, concurrent and feedback control; budgetary and non-budgetary control. Control is forward-looking and closely linked with planning.`,
          mnemonic: "Delegation = R + A + A (Responsibility, Authority, Accountability). Control = S-M-C-A-C (Set, Measure, Compare, Act, Correct).",
          example: "A sales manager delegates authority to five regional managers to approve discounts up to 5%. Each regional manager is accountable for sales targets; the manager retains overall accountability to the CEO.",
          keyFormulas: [
            "Flat organisation → wide span; Tall organisation → narrow span",
            "Controlling = Planning standards + Measuring performance + Corrective action",
          ],
          flashcards: [
            { front: "Can accountability be delegated?", back: "No. Authority may be delegated and responsibility assigned, but the delegating manager remains accountable for results." },
            { front: "What is departmentation by product?", back: "Grouping activities around individual products or product lines, with each product department handling its own production, sales and finance." },
          ],
          quiz: [
            {
              id: "q132-11",
              question: "The number of subordinates a manager can effectively supervise is called:",
              options: ["Span of control", "Scalar chain", "Unity of direction", "Departmentation"],
              correctIndex: 0,
              explanation: "Span of control (span of management) refers to the number of subordinates reporting directly to one manager.",
            },
            {
              id: "q132-12",
              question: "Which of the following is NOT an element of delegation?",
              options: ["Responsibility", "Authority", "Accountability", "Centralisation"],
              correctIndex: 3,
              explanation: "Delegation has three elements — responsibility, authority and accountability. Centralisation is the concentration of decision-making at top levels.",
            },
          ],
        },
      ],
    },
    {
      id: "bcoc132-ch4",
      number: 4,
      title: "People, Communication & Functional Areas",
      summary: "Motivation, leadership, communication, teams, and the basics of marketing, financial and human resource management.",
      topics: [
        {
          id: "bcoc132-t7",
          title: "Motivation, Leadership, Communication & Teams",
          content: `Motivation is the inner drive that energises, directs and sustains behaviour towards a goal. It is psychological, goal-directed, continuous and complex. Maslow's need hierarchy: physiological → safety → social → esteem → self-actualisation. Herzberg's two-factor theory: hygiene factors (pay, working conditions, company policy) prevent dissatisfaction; motivators (achievement, recognition, responsibility, growth) create satisfaction. McGregor's Theory X assumes workers dislike work and need coercion; Theory Y assumes workers are self-directed and seek responsibility. Other theories: Vroom's expectancy theory, Adams' equity theory and McClelland's need theory (achievement, affiliation, power).

Leadership is the ability to influence people to work willingly towards goals. Functions: setting direction, inspiring, communicating, building teams, motivating and resolving conflict. Styles: autocratic (leader decides alone; quick but demotivating), democratic/participative (consultation; high commitment), laissez-faire/free-rein (full freedom; suits experts), plus transformational, transactional and servant leadership. Qualities of a good leader: vision, integrity, confidence, empathy, communication, decisiveness and emotional intelligence.

Communication is the exchange of information and understanding between people. Process: sender → message → encoding → channel → receiver → decoding → feedback, with noise as interference. Types: verbal (oral, written), non-verbal (body language, signs), formal and informal (grapevine). Barriers: semantic, physical, psychological, organisational and cultural; overcome by clarity, active listening, feedback, simple language, proper channel and empathy.

A team is a small group with complementary skills committed to a common purpose and mutual accountability. Team building stages (Tuckman): forming, storming, norming, performing and adjourning.`,
          mnemonic: "Maslow = P-S-S-E-S (Physiological, Safety, Social, Esteem, Self-actualisation).",
          example: "A factory worker who is paid on time and has safe conditions (hygiene factors) may still be unmotivated until given recognition and responsibility for quality (motivators).",
          keyFormulas: [
            "Communication = Sender → Encode → Message → Channel → Decode → Receiver → Feedback",
            "Leadership = Influence + Followers + Common Goal",
          ],
          flashcards: [
            { front: "Which two factors are in Herzberg's theory?", back: "Hygiene factors (prevent dissatisfaction) and motivators (create satisfaction)." },
            { front: "List the five stages of team development.", back: "Forming, storming, norming, performing and adjourning." },
          ],
          quiz: [
            {
              id: "q132-13",
              question: "According to Maslow, which need comes immediately after safety needs?",
              options: ["Esteem needs", "Social needs", "Self-actualisation", "Physiological needs"],
              correctIndex: 1,
              explanation: "Maslow's order is physiological, safety, social (love/belonging), esteem and self-actualisation.",
            },
            {
              id: "q132-14",
              question: "A leader who allows subordinates complete freedom to take decisions and provides resources when asked follows which style?",
              options: ["Autocratic", "Democratic", "Laissez-faire", "Transactional"],
              correctIndex: 2,
              explanation: "Laissez-faire (free-rein) leadership gives maximum freedom to subordinates and works well with highly skilled experts.",
            },
          ],
        },
        {
          id: "bcoc132-t8",
          title: "Functional Areas: Marketing, Financial & HR Management",
          content: `Marketing management is planning, organising, directing and controlling activities related to identifying customer needs and satisfying them profitably. Core concepts: needs, wants, demand, product, value, satisfaction, exchange, market and customer relationship. Marketing mix (4Ps): Product (quality, features, branding, packaging, after-sales service), Price (pricing objectives, cost, demand, competition), Place (channels of distribution, logistics, warehousing) and Promotion (advertising, personal selling, sales promotion, publicity, public relations). Product life cycle stages: introduction, growth, maturity and decline; strategies change at each stage. Marketing research, segmentation, targeting and positioning (STP) help focus efforts.

Financial management deals with planning, raising, investing and controlling funds to maximise shareholders' wealth. Objectives: profit maximisation (traditional) and wealth maximisation (modern). Functions: estimating capital requirements, deciding capital structure (debt-equity mix), choosing sources of finance (equity, debentures, loans, retained earnings), investment decisions (capital budgeting), working capital management, dividend policy and financial control. Key decisions: financing, investing and dividend decisions.

Human Resource Management (HRM) is the process of acquiring, developing, motivating and retaining people. Functions: HR planning, recruitment and selection, training and development, performance appraisal, compensation and benefits, employee relations, welfare and grievance handling. It links people's goals with organisational goals and builds a competitive, motivated workforce.

Key terms: venture capital (high-risk funding for new/innovative firms in return for equity), one-person company (OPC — a private company with one shareholder under the Companies Act, 2013), franchise, and outsourcing.`,
          mnemonic: "Marketing Mix = Product, Price, Place, Promotion (4Ps). Financial Decisions = Financing, Investing, Dividend.",
          example: "A mobile company identifies students as a target segment, positions a budget phone with long battery life, prices it at ₹12,999, sells through online and retail channels and promotes it on social media.",
          keyFormulas: [
            "Marketing Mix = 4Ps (Product, Price, Place, Promotion)",
            "Wealth Maximisation = Maximise present value of expected future returns",
          ],
          flashcards: [
            { front: "What are the 4Ps of the marketing mix?", back: "Product, Price, Place and Promotion." },
            { front: "What are the three major financial management decisions?", back: "Investment (capital budgeting), financing (capital structure) and dividend decisions." },
          ],
          quiz: [
            {
              id: "q132-15",
              question: "Which of the following is NOT a component of the marketing mix?",
              options: ["Product", "Price", "Promotion", "Partnership"],
              correctIndex: 3,
              explanation: "The marketing mix is Product, Price, Place and Promotion; partnership is a form of business ownership.",
            },
            {
              id: "q132-16",
              question: "Maximising the present value of expected future returns is the objective of:",
              options: ["Profit maximisation", "Wealth maximisation", "Sales maximisation", "Cost minimisation"],
              correctIndex: 1,
              explanation: "Modern financial management aims at wealth maximisation, which considers time value of money and risk, unlike profit maximisation.",
            },
          ],
        },
      ],
    },
  ],
};
