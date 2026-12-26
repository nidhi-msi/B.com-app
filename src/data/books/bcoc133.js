export const bcoc133 = {
  code: "BCOC-133",
  title: "Business Law",
  credits: 6,
  category: "Discipline Specific Core (DSC)",
  officialBlocks: "6 Blocks • 23 Units",
  description:
    "Indian Contract Act, 1872 (general principles and special contracts), Partnership Act, Sale of Goods Act and Negotiable Instruments Act. Covers IGNOU Blocks 1–6.",
  chapters: [
    {
      id: "bcoc133-ch1",
      number: 1,
      title: "General Law of Contract – I",
      summary: "Offer, acceptance, consideration, capacity, free consent, void and voidable agreements.",
      topics: [
        {
          id: "bcoc133-t1",
          title: "Contract, Offer, Acceptance & Consideration",
          content: `Section 2(h) of the Indian Contract Act, 1872 defines a contract as "an agreement enforceable by law". Agreement = Offer + Acceptance (Sec 2(e)); every contract is an agreement but not every agreement is a contract because enforceability requires legal obligation, free consent, capacity, lawful consideration and object.

Essentials of a valid contract (Sec 10): offer and acceptance, intention to create legal relationship, lawful consideration, capacity of parties, free consent, lawful object, certainty, possibility of performance, not expressly declared void, and legal formalities where required.

Offer (proposal, Sec 2(a)): expression of willingness to do or abstain from doing something with the intention of obtaining the assent of the other. It must be communicated, definite, made to create legal relations and not a mere invitation to treat. Types: express, implied, specific, general, cross and counter offer. An offer lapses by revocation, rejection, counter-offer, lapse of time, death/insanity or failure of a condition.

Acceptance (Sec 2(b)): unconditional assent to the offer. Rules: must be absolute and unqualified, communicated by the offeree, in the prescribed mode, within reasonable time, before the offer lapses, and given by a person competent to contract. Silence generally does not amount to acceptance.

Consideration (Sec 2(d)): "something in return" — an act, abstinence or promise at the desire of the promisor. Rules: must move at the promisor's desire, may be past, present or future, need not be adequate but must be real and lawful, and cannot be illusory. Exceptions to "no consideration, no contract" (Sec 25): natural love and affection (registered written promise), past voluntary service, time-barred debt (written signed promise), completed gifts, and agency/bailment.`,
          mnemonic: "Contract = Agreement + Enforceability; Offer + Acceptance = Agreement.",
          example: "A offers to sell his scooter to B for ₹40,000. B says 'I accept if you also give me a helmet free.' This is a counter-offer, which rejects the original offer and creates a new offer.",
          keyFormulas: [
            "Contract (Sec 2(h)) = Agreement (Sec 2(e)) + Enforceability by law",
            "Agreement = Offer (Sec 2(a)) + Acceptance (Sec 2(b))",
            "Consideration (Sec 2(d)) = Act / Abstinence / Promise at the desire of the promisor",
          ],
          flashcards: [
            { front: "Define consideration under Section 2(d).", back: "When at the desire of the promisor, the promisee or any other person has done or abstained from doing, or promises to do or abstain from doing something, such act, abstinence or promise is consideration." },
            { front: "Can silence be acceptance?", back: "Generally no. Acceptance must be communicated; silence is not acceptance unless the offeror's terms or past practice so provide." },
          ],
          quiz: [
            {
              id: "q133-1",
              question: "An offer made to the world at large and accepted by anyone who performs the conditions is called:",
              options: ["Specific offer", "Cross offer", "General offer", "Counter offer"],
              correctIndex: 2,
              explanation: "A general offer is made to the public at large (e.g., reward for lost property) and is accepted by anyone who fulfils its conditions.",
            },
            {
              id: "q133-2",
              question: "Which of the following is NOT an essential of a valid contract?",
              options: ["Free consent", "Lawful consideration", "Consideration must be adequate", "Capacity of parties"],
              correctIndex: 2,
              explanation: "Consideration must be real and lawful but need not be adequate; inadequacy of consideration does not invalidate a contract.",
            },
          ],
        },
        {
          id: "bcoc133-t2",
          title: "Capacity, Free Consent & Void Agreements",
          content: `Capacity (Sec 11): every person is competent to contract who is of the age of majority (18 years), of sound mind and not disqualified by law. A minor's agreement is void ab initio (Mohori Bibee v. Dharmodas Ghose). A minor can be a promisee/beneficiary, can be admitted to the benefits of partnership (Sec 30) but cannot be personally liable; a minor's guardian can contract for necessaries, and the minor's property is liable for necessaries (Sec 68). Persons of unsound mind and disqualified persons (insolvents, aliens etc.) cannot contract.

Free consent (Sec 13) means consent not caused by coercion (Sec 15), undue influence (Sec 16), fraud (Sec 17), misrepresentation (Sec 18) or mistake (Sec 20–22). Coercion is committing/threatening an act forbidden by law; undue influence is domination of will in a fiduciary or active-trust relationship; fraud includes false suggestion, active concealment, promise without intention to perform or any deceptive act; misrepresentation is innocent false statement. Effects: coercion/undue influence/fraud/misrepresentation make the contract voidable at the option of the aggrieved party; mutual mistake of fact makes it void.

Void agreements (Sec 2(g)): no legal effect from the beginning — minor's agreement, unlawful object/consideration, agreement without consideration (subject to exceptions), restraint of marriage/trade/legal proceedings, uncertain agreements, wagering agreements (Sec 30, except horse race and insurance contracts), agreement to do impossible acts. Voidable contract (Sec 2(i)): valid until avoided by the aggrieved party. Wagering agreement is a promise to pay money on an uncertain event, each party winning or losing; it is void (not illegal) in India, collateral transactions may be valid in some states. Contingent contract (Sec 31): performance depends on a future uncertain condition; rules in Sec 32–36 govern enforcement.`,
          mnemonic: "Free Consent = C-U-F-M-M (Coercion, Undue influence, Fraud, Misrepresentation, Mistake).",
          example: "A spiritual guru uses his influence to make a devoted follower gift him her flat for a nominal price. This is undue influence; the contract is voidable at the follower's option under Section 19A.",
          keyFormulas: [
            "Void ab initio = unenforceable from the start; Voidable = valid until cancelled",
            "Minor's agreement = Void ab initio (Mohori Bibee case)",
          ],
          flashcards: [
            { front: "What is the effect of a minor's agreement?", back: "It is void ab initio, though a minor can be a beneficiary/promisee and can be admitted to benefits of partnership under Section 30." },
            { front: "What is the effect of wagering agreements in India?", back: "They are void under Section 30, but the Act does not declare them illegal; exceptions include horse races and insurance contracts." },
          ],
          quiz: [
            {
              id: "q133-3",
              question: "An agreement caused by undue influence is:",
              options: ["Void from the beginning", "Voidable at the option of the aggrieved party", "Valid and binding", "Illegal"],
              correctIndex: 1,
              explanation: "Under Sections 16 and 19A, a contract induced by undue influence is voidable at the option of the person whose consent was so caused.",
            },
            {
              id: "q133-4",
              question: "A wagering agreement in India is:",
              options: ["Void", "Voidable", "Valid", "Illegal and punishable in all cases"],
              correctIndex: 0,
              explanation: "Section 30 of the Indian Contract Act declares wagering agreements void; they are not illegal, with exceptions for horse races and insurance.",
            },
          ],
        },
      ],
    },
    {
      id: "bcoc133-ch2",
      number: 2,
      title: "Performance, Remedies & Special Contracts",
      summary: "Discharge, breach, damages, quasi contracts, indemnity, guarantee, bailment, pledge and agency.",
      topics: [
        {
          id: "bcoc133-t3",
          title: "Performance, Discharge, Breach & Remedies",
          content: `Performance (Sec 37): parties must perform their promises unless discharged. Performance may be actual or attempted (tender); joint promises, reciprocal promises, time and place of performance are governed by Sec 37–67. A contract is discharged by: performance, mutual agreement/novation/rescission/alteration/remission, operation of law (death, insolvency, merger), impossibility of performance (Sec 56, initial or subsequent), and breach.

Breach of contract may be actual (party refuses or fails to perform when time arrives) or anticipatory (party repudiates before due date — Sec 39). Remedies:
1. Rescission of contract (Sec 39/75).
2. Damages under Section 73: ordinary damages (natural consequence of breach), special damages (only if in contemplation of parties and communicated), liquidated damages and penalty (Sec 74 — reasonable compensation not exceeding stipulated amount), nominal damages, damages for mental distress/inconvenience in certain cases.
3. Specific performance (Specific Relief Act, 1963) for unique subject matter.
4. Injunction to prevent breach.
5. Quantum meruit — reasonable remuneration for work done where contract is discharged midway.
6. Restitution.

Quasi contract (Sec 68–72) is not a real contract but an obligation imposed by law based on unjust enrichment: necessaries supplied to a person incapable of contracting (Sec 68), payment of money due by another (Sec 69), non-gratuitous act (Sec 70), responsibility of finder of goods (Sec 71) and money paid or things delivered by mistake or coercion (Sec 72).`,
          mnemonic: "Remedies = R-D-S-I-Q-R (Rescission, Damages, Specific performance, Injunction, Quantum meruit, Restitution).",
          example: "A agrees to deliver 100 bags of cement on 1 May and fails. B buys cement in the market at ₹20 per bag extra. B can recover ₹2,000 as ordinary damages because it is the natural consequence of the breach.",
          keyFormulas: [
            "Sec 73: Compensation = loss naturally arising + special loss in contemplation of parties",
            "Sec 74: Reasonable compensation ≤ stipulated amount (liquidated damages or penalty)",
          ],
          flashcards: [
            { front: "What is anticipatory breach?", back: "A party repudiates the contract before the time fixed for performance; the other party may treat the contract as broken immediately or wait until due date." },
            { front: "What is quantum meruit?", back: "Reasonable remuneration for work already done or goods supplied where the contract is discharged midway or is divisible." },
          ],
          quiz: [
            {
              id: "q133-5",
              question: "Under Section 74, a party complaining of breach is entitled to:",
              options: ["The full penalty amount in all cases", "Reasonable compensation not exceeding the penalty/liquidated amount", "Double the stipulated amount", "No compensation"],
              correctIndex: 1,
              explanation: "Section 74 allows reasonable compensation for loss suffered, subject to a maximum of the amount named in the contract.",
            },
            {
              id: "q133-6",
              question: "A person finds a valuable watch and spends money to advertise for the owner. This obligation to take reasonable care arises under:",
              options: ["A formal contract", "Quasi contract (Section 71)", "Wagering agreement", "Contingent contract"],
              correctIndex: 1,
              explanation: "Section 71 imposes on the finder of goods the responsibility of a bailee; it is a quasi-contractual obligation.",
            },
          ],
        },
        {
          id: "bcoc133-t4",
          title: "Indemnity, Guarantee, Bailment, Pledge & Agency",
          content: `Contract of Indemnity (Sec 124): one party promises to save the other from loss caused by the conduct of the promisor or any other person. Rights of indemnity holder (Sec 125): damages in a suit, costs and sums paid under a compromise. It has two parties (indemnifier and indemnified) and may be express or implied.

Contract of Guarantee (Sec 126): a contract to perform the promise or discharge the liability of a third person in case of default. Parties: principal debtor, creditor and surety. It may be specific or continuing. Surety's liability is co-extensive with the principal debtor (Sec 128) but secondary. Rights of surety: against principal debtor (right of subrogation and indemnity), against creditor (Sec 141 — benefit of securities) and against co-sureties (contribution). Discharge of surety: notice of variation, revocation, death of surety, etc.

Bailment (Sec 148): delivery of goods by one person (bailor) to another (bailee) for a purpose upon a contract that the goods shall be returned or disposed of when the purpose is accomplished. Essentials: lawful delivery, contract, specific purpose, return/disposal, movable goods. Duties of bailee: reasonable care (Sec 151), not to make unauthorised use, not to mix goods, return goods, deliver increase/profit. Rights: lien, remuneration, indemnity. Duties of bailor: disclose faults, bear extraordinary expenses, indemnify for premature termination.

Pledge (Sec 172): bailment of goods as security for payment of a debt or performance of a promise. Pawnor = pledgor; pawnee = pledgee. Rights of pledgee: retainer/lien, right to sell on default after notice, right to sue. Rights of pledgor: redeem, right to dividends/profit, right to sue for wrongful sale.

Agency (Sec 182): agent is a person employed to do any act for another (principal) or to represent another in dealings with third persons. Creation: express, implied, ratification, necessity, estoppel. Duties of agent: follow instructions, skill and diligence, account, communicate, not to make secret profit, not to delegate (except allowed sub-agent). Rights: remuneration, lien, indemnity, compensation. Termination: revocation, renunciation, completion, death/insanity/insolvency, expiry of time, insolvency of principal.`,
          mnemonic: "Guarantee = 3 parties; Indemnity = 2 parties; Pledge = Bailment for security.",
          example: "Suresh lends ₹5 lakh to Ramesh; Mahesh guarantees repayment. If Ramesh defaults, Mahesh (surety) must pay; after paying, Mahesh can recover the amount from Ramesh (right of subrogation/indemnity).",
          keyFormulas: [
            "Pledge = Bailment + Security for debt/promise (Sec 172)",
            "Surety's liability = Co-extensive with principal debtor (Sec 128)",
          ],
          flashcards: [
            { front: "How many parties are there in indemnity and guarantee?", back: "Indemnity: two (indemnifier, indemnified). Guarantee: three (principal debtor, creditor, surety)." },
            { front: "What is the pawnee's right on default by the pledgor?", back: "After giving reasonable notice, the pawnee may sell the pledged goods and recover the debt; any surplus belongs to the pledgor." },
          ],
          quiz: [
            {
              id: "q133-7",
              question: "A contract of guarantee involves:",
              options: ["Two parties", "Three parties", "Four parties", "Only one party"],
              correctIndex: 1,
              explanation: "Guarantee involves the principal debtor, the creditor and the surety.",
            },
            {
              id: "q133-8",
              question: "Bailment of goods as security for payment of a debt is called:",
              options: ["Lien", "Pledge", "Hypothecation", "Agency"],
              correctIndex: 1,
              explanation: "Section 172 defines pledge as bailment of goods as security for payment of a debt or performance of a promise.",
            },
          ],
        },
      ],
    },
    {
      id: "bcoc133-ch3",
      number: 3,
      title: "Partnership & Sale of Goods",
      summary: "Partnership Act 1932, LLP Act 2008, formation, rights, duties, dissolution; Sale of Goods Act 1930 conditions, warranties, transfer, unpaid seller.",
      topics: [
        {
          id: "bcoc133-t5",
          title: "Partnership & Limited Liability Partnership",
          content: `Partnership (Sec 4, Indian Partnership Act, 1932) is the relation between persons who have agreed to share the profits of a business carried on by all or any of them acting for all. Essentials: at least two persons, agreement, lawful business, profit sharing, agency relationship, carrying on business. A partnership at will has no fixed term; particular partnership is for a specific venture. Registration with the Registrar of Firms is optional, but non-registration has disadvantages under Sec 69: an unregistered firm cannot sue third parties for contract, and a partner cannot sue the firm or partners for his share/rights. Registration procedure: application in prescribed form with fee, partner details, firm name, principal place of business and duration; Registrar records and issues certificate.

Rights of partners: take part in business, be consulted, access books, share profits, interest on capital/advances, indemnity, use firm property, act as agent. Duties: act in good faith, render true accounts, indemnify for fraud, not compete, not make secret profit, not assign partnership interest without consent.

Limited Liability Partnership (LLP) under the LLP Act, 2008: body corporate, separate legal entity, perpetual succession, limited liability of partners (to agreed contribution), no maximum limit on partners, flexible internal management, less compliance. Designated partners (at least 2, resident in India) are responsible for statutory filings. LLP is a hybrid of partnership flexibility and company limited liability.

Dissolution of a firm (Sec 39–44): by agreement, notice by a partner in a partnership at will, expiry of term, completion of venture, death/insanity/insolvency of a partner (subject to contract), resignation, business becoming unlawful, or by court order (permanent incapacity, misconduct, persistent breach, transfer of interest, loss of business). Modes: without court order and by court. Partnership property is applied first in paying debts and loan advances by partners, then partners' capital, and surplus in profit-sharing ratio.`,
          mnemonic: "LLP = Limited Liability + Partnership Flexibility + Separate Legal Entity.",
          example: "An unregistered firm cannot file a suit against a client to recover unpaid fees; registration is optional but commercially essential.",
          keyFormulas: [
            "Partnership: minimum 2 partners; maximum 50 (as per Companies Act, 2013)",
            "LLP: no maximum limit on partners; at least 2 designated partners, one resident in India",
          ],
          flashcards: [
            { front: "Name two disabilities of an unregistered partnership firm.", back: "It cannot sue third parties for contract, and no partner can sue the firm/other partners for his rights or share." },
            { front: "What is the liability of partners in an LLP?", back: "Limited to the contribution agreed in the LLP agreement; personal assets are protected from business liabilities." },
          ],
          quiz: [
            {
              id: "q133-9",
              question: "A partnership firm that is not registered can:",
              options: ["Sue a third party for breach of contract", "Be sued by a third party", "File a suit against a partner for his share", "Issue shares to the public"],
              correctIndex: 1,
              explanation: "An unregistered firm can be sued, but it cannot sue third parties or have partners sue the firm/partners under Section 69." ,
            },
            {
              id: "q133-10",
              question: "In an LLP, the liability of a partner is:",
              options: ["Unlimited", "Limited to agreed contribution", "Limited to ₹1 lakh always", "Joint and several with no limit"],
              correctIndex: 1,
              explanation: "An LLP partner's liability is limited to his agreed contribution, except for fraud or wrongful acts under the LLP Act, 2008.",
            },
          ],
        },
        {
          id: "bcoc133-t6",
          title: "Sale of Goods Act, 1930",
          content: `Contract of sale (Sec 4): seller transfers or agrees to transfer ownership in goods to the buyer for a price. Sale = ownership passes immediately; agreement to sell = ownership passes on a future date/condition. Essentials: two parties, movable goods, price, transfer of ownership, sale vs hire purchase, goods vs money consideration. Goods (Sec 2(7)): existing (specific, ascertained, unascertained), future and contingent goods. Price may be fixed by contract or determined in an agreed manner; if not determined, buyer pays reasonable price.

Conditions and warranties (Sec 12): condition is essential to the main purpose of contract; breach gives right to repudiate and claim damages. Warranty is collateral; breach gives only damages. Implied conditions: title, description, fitness for buyer's purpose (if made known), merchantable quality, wholesomeness (food), sale by sample + description. Implied warranties: quiet possession, freedom from encumbrances, disclosure of dangerous nature. Doctrine of Caveat Emptor ("let the buyer beware") applies unless exceptions (fitness for purpose, merchantable quality, sale by description/sample, fraud/misrepresentation) apply.

Transfer of ownership: goods in deliverable state → property passes on contract; specific goods needing work → on work done and notice; unascertained/future goods → on appropriation; sale on approval → on acceptance; unpaid seller's right of lien etc. Risk prima facie passes with property (Sec 26). Delivery may be actual, symbolic or constructive; rules in Sec 33–39.

Unpaid seller (Sec 45): seller to whom whole price is not paid or a bill of exchange/cheque received has been dishonoured. Rights: (i) against goods — lien (Sec 47–49), stoppage in transit (Sec 50–52), resale (Sec 54); (ii) against buyer — suit for price (Sec 55), damages for non-acceptance (Sec 56) and repudiation before due date (Sec 60). Buyer's remedies: damages for non-delivery, specific performance, breach of warranty, recovery of price if consideration fails.`,
          mnemonic: "Condition = Main purpose (repudiate); Warranty = Collateral (damages only).",
          example: "A buys a horse from B and tells B it is needed for racing. The horse is unfit for racing. Implied condition of fitness applies and A can reject the horse and claim damages.",
          keyFormulas: [
            "Sale (Sec 4(3)) = ownership passes now; Agreement to sell (Sec 4(3)) = ownership passes in future/condition",
            "Unpaid seller rights = Lien + Stoppage in transit + Resale + Suit for price/damages",
          ],
          flashcards: [
            { front: "What are the three rights of an unpaid seller against the goods?", back: "Right of lien, right of stoppage in transit, and right of resale." },
            { front: "Define a condition under Section 12.", back: "A stipulation essential to the main purpose of the contract, the breach of which gives the aggrieved party a right to repudiate the contract." },
          ],
          quiz: [
            {
              id: "q133-11",
              question: "The doctrine of Caveat Emptor means:",
              options: ["Seller must disclose every defect", "Buyer must be careful and takes the risk of defects", "Contract is void if goods are defective", "Seller has no duty at all"],
              correctIndex: 1,
              explanation: "Caveat Emptor means 'let the buyer beware'; the buyer takes the risk of quality unless an exception (like fitness for purpose or fraud) applies.",
            },
            {
              id: "q133-12",
              question: "When does the right of stoppage in transit arise?",
              options: ["Before delivery to carrier", "After delivery to buyer", "When goods are in transit and buyer becomes insolvent", "Only after resale"],
              correctIndex: 2,
              explanation: "An unpaid seller who has parted with possession can stop goods in transit when the buyer becomes insolvent, and retain them until payment.",
            },
          ],
        },
      ],
    },
    {
      id: "bcoc133-ch4",
      number: 4,
      title: "Negotiable Instruments Act, 1881",
      summary: "Meaning and types of negotiable instruments, parties, holder in due course, endorsement, presentment and discharge.",
      topics: [
        {
          id: "bcoc133-t7",
          title: "Negotiable Instruments, Parties & Types",
          content: `A negotiable instrument (Sec 13, Negotiable Instruments Act, 1881) is a promissory note, bill of exchange or cheque payable either to order or to bearer. It is freely transferable by endorsement/delivery, and a holder in due course gets a good title free from defects. Characteristics: written, signed, unconditional order/promise to pay a certain sum, payable on demand or at a fixed time, payable to a certain person or bearer, transferable.

Promissory Note (Sec 4): instrument in writing (not a banknote/currency note) containing an unconditional undertaking signed by the maker to pay a certain sum of money only to, or to the order of, a certain person or bearer. Parties: maker and payee. It requires no acceptance and the maker is the principal debtor.

Bill of Exchange (Sec 5): instrument in writing containing an unconditional order, signed by the maker, directing a certain person to pay a certain sum of money only to, or to the order of, a certain person or bearer. Parties: drawer, drawee (acceptor) and payee. The drawee must accept it; the acceptor becomes the principal debtor.

Cheque (Sec 6): a bill of exchange drawn on a specified banker and not expressed to be payable otherwise than on demand. It includes electronic image of a truncated cheque. Parties: drawer, drawee (bank) and payee. Crossing (Sec 123–131): general crossing (two parallel transverse lines) and special crossing (banker's name); not negotiable crossing; account payee crossing. Crossing restricts payment to a banker and reduces risk of theft.

Hundis are indigenous bills of exchange used in Indian trade; types include shahjog hundi, darshani hundi, khoka hundi, jokhami hundi and namjog hundi. A bill may be inland or foreign, demand or usance, trade or accommodation.

Holder (Sec 8): any person entitled in his own name to the possession of the instrument and to receive its amount. Holder in due course (Sec 9): a holder who became holder for consideration, in good faith, before maturity and without notice of any defect in title. Privileges: good title free from defects, can sue prior parties, and in some cases gets protection against forged endorsements (Sec 58–60).`,
          mnemonic: "PN = 2 parties (Maker, Payee); BOE = 3 (Drawer, Drawee, Payee); Cheque = BOE on a banker, payable on demand.",
          example: "A draws a cheque for ₹10,000 on SBI in favour of B. A is drawer, SBI is drawee/bank, B is payee. If B crosses it 'Account Payee', the proceeds must be credited to B's bank account.",
          keyFormulas: [
            "Bill of Exchange = Drawer + Drawee (Acceptor) + Payee",
            "Holder in due course = Holder + Consideration + Good faith + Before maturity + No notice of defect",
          ],
          flashcards: [
            { front: "Name the parties to a promissory note.", back: "Maker (promisor) and payee (promisee). There is no drawee and no acceptance is required." },
            { front: "What is the effect of an account payee crossing?", back: "The cheque is payable only to the bank account of the payee; it is not negotiable by endorsement to another person." },
          ],
          quiz: [
            {
              id: "q133-13",
              question: "A cheque differs from a bill of exchange mainly because a cheque:",
              options: ["Needs acceptance", "Is always drawn on a banker and payable on demand", "Has three parties", "Cannot be crossed"],
              correctIndex: 1,
              explanation: "Under Section 6, a cheque is a bill of exchange drawn on a specified banker and payable on demand only; it does not require acceptance.",
            },
            {
              id: "q133-14",
              question: "A holder in due course must acquire the instrument:",
              options: ["For consideration, in good faith and before maturity", "Without consideration", "After maturity with notice of defect", "Only by gift"],
              correctIndex: 0,
              explanation: "Section 9 requires consideration, good faith, acquisition before maturity and absence of notice of any defect in the transferor's title.",
            },
          ],
        },
        {
          id: "bcoc133-t8",
          title: "Endorsement, Presentment & Discharge",
          content: `Negotiation (Sec 14) is the transfer of an instrument to any person so that he becomes the holder. If payable to bearer, negotiation is by delivery; if payable to order, by endorsement and delivery. Assignment differs from negotiation because an assignee gets only the transferor's title, while a holder in due course gets a better title.

Endorsement (Sec 15): signing on the back or face/allonge of the instrument for the purpose of negotiation. Kinds: blank (general) endorsement, full (special) endorsement, restrictive endorsement, partial endorsement (invalid), conditional/qualified endorsement, and sans recours endorsement. Endorser's liability: to compensate the holder if the instrument is dishonoured and notice of dishonour is given (Sec 35, 93).

Presentment: presentment for acceptance (Sec 61) is necessary for bills payable after sight; presentment for payment (Sec 64) is necessary on due date. Rules of presentment for payment: by or on behalf of holder, to the maker/drawee/acceptor, on a business day during business hours, at the place specified, and after maturity. Cheques must be presented within a reasonable time (Sec 84 — stale cheque). Presentment may be excused in cases like death/insolvency of drawee, no reasonable prospect of payment, etc.

Discharge of instrument (Sec 78–90): by payment in due course, cancellation, discharge of party liable, insolvency, material alteration, etc. Dishonour gives notice of dishonour to prior parties (Sec 91–98). Offences: dishonour of cheque for insufficiency of funds etc. under Section 138 is punishable with imprisonment up to two years and/or fine up to twice the amount, after statutory notice and 15-day demand period.

Garnishee order, banker's lien, and circumstances when a bank may refuse payment (e.g., insufficient funds, doubtful signature, death/insolvency of customer, garnishee order, post-dated or stale cheque, material alteration) are practical exam favourites.`,
          mnemonic: "Negotiation = Transport of instrument; Endorsement = Signature on back for transfer.",
          example: "A draws a bill payable 90 days after sight on B. B accepts it; the bill must be presented for acceptance to B, then for payment on maturity. If B fails to pay, A gives notice of dishonour and can recover from B and prior endorsers.",
          keyFormulas: [
            "Order instrument: Negotiation = Endorsement + Delivery",
            "Bearer instrument: Negotiation = Delivery only",
          ],
          flashcards: [
            { front: "What is a 'without recourse' endorsement?", back: "An endorsement by which the endorser excludes his own liability to compensate the holder if the instrument is dishonoured." },
            { front: "What is the effect of Section 138 for cheque dishonour?", back: "Dishonour for insufficiency of funds or exceeding arrangement is punishable with up to 2 years' imprisonment and/or fine up to twice the cheque amount, after notice." },
          ],
          quiz: [
            {
              id: "q133-15",
              question: "To negotiate an instrument payable to order, which is required?",
              options: ["Delivery only", "Endorsement only", "Endorsement and delivery", "Acceptance and delivery"],
              correctIndex: 2,
              explanation: "An order instrument is negotiated by endorsement by the holder followed by delivery; a bearer instrument needs only delivery.",
            },
            {
              id: "q133-16",
              question: "A cheque is generally valid for presentment to the bank for how long?",
              options: ["3 months from date", "6 months from date", "12 months from date", "1 month from date"],
              correctIndex: 0,
              explanation: "RBI guidelines treat cheques as valid for presentment for three months from the date of issue; stale cheques may be returned.",
            },
          ],
        },
      ],
    },
  ],
};
