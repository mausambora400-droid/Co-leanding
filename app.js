/* ==============================================================
   Manipal Fintech - Gold Co-Lending Training
   Sequenced against the Axis Bank Co-Lending training deck
   Content-first edition: no graded knowledge checks - every module
   teaches through structured content, visuals, and light interaction
   (click-to-reveal, sliders, a working calculator) rather than
   scored multiple-choice tests.
   ============================================================== */

/* ----------------------------- Icons ----------------------------- */
/* Small inline line-icon set - no image requests, matches the
   ledger/gold design system, and gives every module and card a
   visual anchor point for faster recognition and recall. */

const ICONS = {
  compass: `<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5 13 13l-4.5 2.5L11 11z"/>`,
  pulse: `<path d="M3 12h4l2-7 4 14 2-7h6"/>`,
  coins: `<ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v4c0 1.7 2.7 3 6 3s6-1.3 6-3V7"/><path d="M15 10.3c2.9.4 5 1.6 5 3s-2.1 2.6-5 3M3 11v4c0 1.7 2.7 3 6 3 1.5 0 2.9-.3 4-.7"/>`,
  document: `<path d="M6 3h9l4 4v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 3v5h5M8 12h8M8 15.5h8M8 8.5h3"/>`,
  calculator: `<rect x="4" y="2.5" width="16" height="19" rx="1.5"/><path d="M7 6.5h10M7 11h3M7 15h3M7 19h3M13 11h4M13 15h4M13 19h4"/>`,
  person: `<circle cx="12" cy="8" r="4"/><path d="M4.5 21c1-4.5 4.7-7 7.5-7s6.5 2.5 7.5 7"/>`,
  route: `<circle cx="5" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 6h6a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4H8a3 3 0 0 0-3 3v0"/>`,
  chat: `<path d="M20 12a7 7 0 0 1-7 7H8l-4 3 1-4.3A7 7 0 1 1 20 12Z"/>`,
  checklist: `<rect x="3.5" y="3.5" width="17" height="17" rx="1.5"/><path d="M7 8h2M7 12h2M7 16h2"/><path d="m11 7.5 1.3 1.3L15 6.2M11 11.5l1.3 1.3 2.7-2.6M11 15.5l1.3 1.3 2.7-2.6"/>`,
  trending: `<path d="M3 17 9.5 10l4 4L21 6"/><path d="M15 6h6v6"/>`,
  ribbon: `<circle cx="12" cy="8" r="5.5"/><path d="m8.3 12.6-2 8.4 5.7-3 5.7 3-2-8.4"/>`,
  search: `<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.6-4.6"/>`,
  star: `<path d="M12 3.5 14.6 9l6 .8-4.4 4.1 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9L3.4 9.8l6-.8Z"/>`,
  tag: `<path d="M11.5 3.5H5A1.5 1.5 0 0 0 3.5 5v6.5a1.5 1.5 0 0 0 .44 1.06l9 9a1.5 1.5 0 0 0 2.12 0l6.5-6.5a1.5 1.5 0 0 0 0-2.12l-9-9a1.5 1.5 0 0 0-1.06-.44Z"/><circle cx="8" cy="8" r="1.5"/>`,
  quiet: `<circle cx="12" cy="8" r="4"/><path d="M4.5 21c1-4.5 4.7-7 7.5-7s6.5 2.5 7.5 7"/><path d="M9.2 12.2h5.6"/>`,
  handshake: `<path d="M2.5 12 7 8l4 3.2L15 7l6.5 5.3"/><path d="m7 8 5 5.5-2 2-5-4.3"/><path d="m15 7 4.5 3.9-2 2.1-3.5-3"/>`,
  door: `<rect x="5" y="2.5" width="14" height="19" rx="1"/><circle cx="14.5" cy="12" r="1"/>`,
  scale: `<path d="M12 3v18M6 8h12M6 8 3 14a3 3 0 0 0 6 0Zm12 0-3 6a3 3 0 0 0 6 0Z"/><path d="M8.5 21h7"/>`,
  shield: `<path d="M12 3 4.5 6v6c0 5 3.4 8.4 7.5 9.5 4.1-1.1 7.5-4.5 7.5-9.5V6Z"/><path d="m9 12 2 2 4-4.5"/>`,
  flag: `<path d="M6 21V4"/><path d="M6 4h11l-2.5 3.5L17 11H6"/>`,
  arrowRight: `<path d="M4 12h15M13 6l6 6-6 6"/>`,
};

function icon(name, extraClass) {
  return `<svg class="m-icon${extraClass ? " " + extraClass : ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
}

/* ----------------------------- Content ----------------------------- */

const LEVELS = [
  {
    id: "foundations",
    roman: "I",
    title: "Co-Lending Foundations",
    kicker: "Part 1",
    sub: "Why the model matters",
    modules: [
      {
        id: "orientation",
        title: "Co-Lending Foundations",
        kicker: "1.1",
        type: "intro",
        icon: "compass",
        lede: "Co-Lending with Axis Bank moves the officer from a sourcing-only mindset to a lending-partner mindset.",
        body: [
          {
            h: "From BC model to lending partner",
            p: "In the BC model, the bank owns most product decisions and margins are limited. In Co-Lending, Manipal Fintech participates in customer ownership, credit flow, faster decisions and stronger market positioning."
          }
        ],
        stats: [
          { label: "Sales target", value: "Lower target, better incentive", icon: "trending" },
          { label: "Customer trust", value: "Axis Bank backed", icon: "shield" },
          { label: "Selling power", value: "Wider product reach", icon: "route" },
          { label: "Career growth", value: "Recognition through results", icon: "ribbon" }
        ],
        cards: [
          { tag: "Part 1", h: "Co-Lending Foundations", p: "Why the model is different from BC and what changes for the sales officer.", icon: "compass" },
          { tag: "Part 2", h: "Product Training", p: "Loan slabs, repayment plans, fees, eligibility, documents and calculator practice.", icon: "coins" },
          { tag: "Part 3", h: "Customer & Sales Excellence", p: "Customer Persona, role plays, soft skills, objection handling and lead generation.", icon: "person" },
          { tag: "Part 4", h: "Process, OJT & Performance", p: "Loan journey, app flow, after-sales service, certification, KPIs and incentive discipline.", icon: "route" }
        ]
      },
      {
        id: "readiness",
        title: "Readiness Pulse",
        kicker: "1.2",
        type: "survey",
        icon: "pulse",
        lede: "Rate your starting confidence before the training begins. This is a self-check, not a graded test.",
        questions: [
          "I can explain how Co-Lending differs from the BC model.",
          "I know which repayment option applies to each loan band.",
          "I can explain the customer's documents in simple language.",
          "I can identify a customer persona and adjust my pitch.",
          "I can follow the loan journey from lead creation to disbursement."
        ],
        scale: ["Not confident", "Slightly", "Somewhat", "Confident", "Very confident"]
      }
    ]
  },
  {
    id: "product-training",
    roman: "II",
    title: "Product Training",
    kicker: "Part 2",
    sub: "Loan slabs, rules & paperwork",
    modules: [
      {
        id: "product",
        title: "Product Training",
        kicker: "2.1",
        type: "content",
        icon: "coins",
        lede: "Use the right loan slab, repayment option and document requirement before moving a customer into the process.",
        highlights: [
          { icon: "coins", label: "ROI", note: "15% to 17% p.a." },
          { icon: "document", label: "PF", note: "2% processing fee" },
          { icon: "shield", label: "LTV", note: "82% standard, 74% for higher consumption" },
          { icon: "search", label: "Bureau", note: "Experian >500 or CIBIL >=600" }
        ],
        intro: [
          {
            h: "Loan slabs and repayment plans",
            table: {
              head: ["Product", "Ticket size", "Tenure", "Repayment", "Income documents"],
              rows: [
                ["Consumption < Rs.2.5L", "Rs.50K to Rs.2.5L", "6 / 9 / 12 months", "Bullet or monthly interest", "Not required"],
                ["Consumption > Rs.2.5L", "Rs.2.5L to Rs.40L", "6 / 9 / 12 months", "Bullet or monthly interest", "Salary slip / ITR; ABB / FOIR"],
                ["Agri Allied", "Rs.2.5L to Rs.15L", "9 or 12 months", "Bullet or monthly interest", "Agri norms; cattle details where applicable"],
                ["MSME / IG", "Rs.5L to Rs.40L", "36 months", "Monthly interest", "GST / ITR / Udyam; turnover method"]
              ]
            }
          },
          {
            h: "Credit and compliance norms",
            list: [
              "Customer age must be 18 to 75 years and the customer must be a resident individual.",
              "PEP / politicians are not allowed.",
              "Customer should be within 50 KM of the branch.",
              "Minimum gold purity is 18 carat and gold content should be at least 60%.",
              "Gold coins and Rajputi jewellery are not allowed.",
              "Only account transfer is allowed for disbursement.",
              "Maximum 5 live loans are allowed within exposure caps.",
              "Dual valuation is mandatory above Rs.10L."
            ]
          },
          {
            h: "Repayment examples",
            table: {
              head: ["Case", "Example", "What the officer must explain"],
              rows: [
                ["Consumption < Rs.2.5L", "Rs.2L bullet loan for 6 / 9 / 12 months", "No EMI; principal plus interest is paid at closure."],
                ["Consumption > Rs.2.5L", "Rs.10L bullet loan", "Higher ticket cases need income assessment and dual valuation above Rs.10L."],
                ["MSME", "Rs.20L working-capital need", "GST / ITR is mandatory and eligibility is based on turnover."],
                ["Agri Allied", "Rs.5L cattle or dairy-related need", "Explain agri norms, cattle valuation and repayment choice clearly."]
              ]
            }
          }
        ]
      },
      {
        id: "documents",
        title: "Document & Compliance Literacy",
        kicker: "2.2",
        type: "content",
        icon: "document",
        lede: "The customer signs multiple documents. The officer's job is to explain what each document means before requesting consent or signature.",
        docCards: [
          { icon: "document", h: "Sanction Letter / Gold Pledge Receipt", p: "Confirms customer details, sanctioned amount, repayment terms and the ornament schedule with gross weight, net weight, purity and value." },
          { icon: "shield", h: "Key Facts Statement", p: "Explains the rate, charges, APR, repayment terms and important disclosures in one place." },
          { icon: "flag", h: "Foreclosure Letter and NOC", p: "Used when the customer closes early or finishes repayment. It must show the payable amount, timeline and release status correctly." }
        ],
        intro: [
          {
            h: "Documents shown in the loan journey",
            table: {
              head: ["Document", "When it appears", "Officer focus"],
              rows: [
                ["Sanction Letter", "After sanction", "Confirm amount, tenure, ROI, ornaments and customer details."],
                ["Key Facts Statement", "Before agreement signing", "Explain ROI, charges, APR and penalties in simple words."],
                ["Agreement", "Before disbursement", "Ensure customer understands obligations before e-signing."],
                ["FATCA-CRS / ownership declarations", "During documentation", "Capture declarations accurately."],
                ["NOC / Foreclosure letter", "At closure or foreclosure", "Confirm dues, release steps and customer communication."]
              ]
            }
          },
          {
            h: "Customer communication standard",
            p: "Never rush disclosure. Explain charges, late payment impact, foreclosure steps, gold safety and release process in short, clear language."
          }
        ]
      },
      {
        id: "calculator",
        title: "LTV & Rate Calculator",
        kicker: "2.3",
        type: "calculator",
        icon: "calculator",
        lede: "Practice eligible-amount calculation using applicable rate, purity conversion and LTV. This supports the product-training slides and branch appraisal discussion.",
        example: 300000
      }
    ]
  },
  {
    id: "customer-sales",
    roman: "III",
    title: "Customer & Sales Excellence",
    kicker: "Part 3",
    sub: "Persona, pitch & soft skills",
    modules: [
      {
        id: "persona",
        title: "Customer Persona",
        kicker: "3.1",
        type: "persona-stories",
        icon: "person",
        lede: "Identify the customer's need, pain point and buying style, then tailor the gold-loan pitch accordingly.",
        visual: {
          src: "assets/infographic-persona-snapshot.png",
          alt: "Customer persona snapshot for Rajesh, Priya, Vijay and Neha"
        },
        intro: [
          {
            h: "Core customer personas",
            table: {
              head: ["Persona", "Need", "Pain point", "Pitch angle"],
              rows: [
                ["Rajesh - Business Owner", "Festival or inventory cash flow", "Bank delays and high local-lender rates", "Same-day funds, secure gold, flexible repayment matched to shop sales."],
                ["Priya - Salaried Professional", "Medical, school-fee or family emergency", "Approval stress and expensive credit-card borrowing", "Quick funds, lower cost than unsecured borrowing and simple repayment."],
                ["Vijay - Rural Entrepreneur", "Crop, cattle or farming inputs", "Seasonal income and dependence on moneylenders", "Local-language support, quick cash and transparent repayment."],
                ["Neha - Young Borrower", "Wedding, travel or event funding", "Low credit history and digital onboarding concerns", "App-led journey, safe process and digital KYC guidance."]
              ]
            }
          },
          {
            h: "Tailored pitch practice",
            list: [
              "Use the customer's name and reason for borrowing.",
              "Connect the product benefit to their situation.",
              "Explain gold safety, repayment and documentation before closing.",
              "Move to a clear next step: appraisal, appointment, KYC or branch visit."
            ]
          }
        ],
        personas: [
          { icon: "handshake", h: "Confident Customer", cue: "Strong body language, direct eye contact, may speak fast or interrupt.", p: "Stay confident, keep eye contact natural, listen fully and keep the conversation professional." },
          { icon: "search", h: "Interrogator Customer", cue: "Focuses on risks, asks for proof, guarantees and explanations.", p: "Acknowledge the concern, answer only real questions, avoid bad-mouthing competitors and show the improved process." },
          { icon: "star", h: "Know-it-All Customer", cue: "Challenges details and compares with competitors.", p: "Respect their knowledge, say 'good point', then use facts and KFS-based total cost comparison." },
          { icon: "tag", h: "Price-Conscious Customer", cue: "Wants the price first and may reject a full presentation.", p: "Do not get trapped in rate-only selling. Explain value, total cost and repayment options briefly." },
          { icon: "quiet", h: "Shy Customer", cue: "Few questions, silent agreement and limited objections.", p: "Ask open questions, confirm understanding and address likely concerns proactively." }
        ]
      },
      {
        id: "roleplay",
        title: "Tailored Pitches & Role Plays",
        kicker: "3.2",
        type: "roleplay-scenes",
        icon: "chat",
        lede: "Tap each card to reveal the response and the behavior to avoid during live role-play.",
        video: {
          title: "Role-play scenario video",
          caption: "Scenarios converted into a guided field-practice walkthrough. Press Next to move from one customer scenario to the next.",
          frames: [
            { src: "assets/roleplay-1.png", label: "Rajesh - Business Owner" },
            { src: "assets/roleplay-2.png", label: "Priya - Salaried Professional" },
            { src: "assets/roleplay-3.png", label: "Vijay - Rural Entrepreneur" },
            { src: "assets/roleplay-4.png", label: "Neha - Young Borrower" }
          ]
        },
        scenarios: [
          {
            persona: "Rajesh", icon: "handshake",
            line: "\"I need cash for Diwali stock. Is my gold safe?\"",
            response: "Explain same-day funds, insured and secure storage, appraisal steps and a repayment choice that suits shop cash flow. Close with: \"Shall we start the appraisal?\"",
            avoid: "Skipping the safety concern or talking only about interest rate."
          },
          {
            persona: "Priya", icon: "shield",
            line: "\"I need money for a medical emergency. What if I cannot repay?\"",
            response: "Acknowledge the emergency, explain repayment options, closure steps and support channels. Offer to book an appointment and show the payable amount clearly.",
            avoid: "Making false promises or using pressure because the need is urgent."
          },
          {
            persona: "Vijay", icon: "coins",
            line: "\"How is this cheaper than the local moneylender?\"",
            response: "Compare transparent ROI, documented charges, repayment plan and gold safety. Use local language support where needed.",
            avoid: "Criticising the moneylender instead of explaining the official process."
          },
          {
            persona: "Neha", icon: "person",
            line: "\"Are there too many documents for a wedding loan?\"",
            response: "Explain digital KYC, PAN/Aadhaar verification, app steps and the documents she will receive after sanction.",
            avoid: "Saying documentation is 'nothing' and then surprising the customer later."
          }
        ]
      },
      {
        id: "soft-skills",
        title: "Soft Skills & Customer Interaction",
        kicker: "3.3",
        type: "scenes",
        icon: "chat",
        lede: "Practice the conversation one scene at a time. Notice how the officer's voice, tone and clarity change a customer's confidence.",
        scenes: [
          {
            phase: "First impression", title: "A steady voice builds trust", skill: "Voice & tone", visual: "tone",
            customer: "I need funds for my daughter's school fees. Is the process difficult?",
            officer: "I understand it is urgent. I will explain each step clearly and stay with you through the process.",
            principle: "Sound warm, calm and assured. A steady voice makes an urgent customer feel supported—not rushed.",
            do: "Use a friendly greeting, a natural volume and a reassuring pace.", avoid: "Speaking loudly, sounding impatient or promising an outcome before approval."
          },
          {
            phase: "Explain the detail", title: "Make the message easy to follow", skill: "Clarity & pace", visual: "clarity",
            customer: "What will I need to pay, and when?",
            officer: "You can choose a 6, 9 or 12-month plan. I will show the interest, processing fee and repayment date before you decide.",
            principle: "Use plain words. Pause after a charge, date or repayment choice so the customer can absorb it.",
            do: "Give one idea at a time, then check whether the customer wants a repeat.", avoid: "Using jargon, racing through charges or assuming a nod means understanding."
          },
          {
            phase: "Listening, empathy & professionalism", title: "Listen without interrupting", skill: "Active listening", visual: "listen",
            customer: "I need money, but I am not sure how long I will need it for.",
            officer: "I understand. What amount do you need, and for how many days? Let me summarise what I have heard before we look at options.",
            principle: "Active listening means giving the customer space, clarifying the facts and summarising the need before you respond.",
            do: "Ask an open question, pause, then repeat the need back in simple words.", avoid: "Interrupting, guessing the requirement or moving straight to a pitch."
          },
          {
            phase: "Listening, empathy & professionalism", title: "Acknowledge the urgency", skill: "Empathy", visual: "listen",
            customer: "School fees are due soon and I am worried about arranging the money.",
            officer: "I understand that school fees are urgent. Let us look at the suitable repayment option and the steps involved.",
            principle: "Empathy connects to the customer's need without creating a false promise about approval or disbursal.",
            do: "Name the concern and then offer the factual next step.", avoid: "Minimising the situation or assuring an outcome before the process is complete."
          },
          {
            phase: "Listening, empathy & professionalism", title: "Make every charge visible", skill: "Transparency", visual: "clarity",
            customer: "Are there any extra charges I should know about?",
            officer: "I will explain the ROI, processing fee, late charges and closure steps clearly before you decide.",
            principle: "Transparency gives the customer the whole picture—there should be no hidden cost or surprise after signing.",
            do: "State the charge, when it applies and where the customer can see it.", avoid: "Using vague phrases such as ‘small charges apply’ or skipping closure details."
          },
          {
            phase: "Listening, empathy & professionalism", title: "Let your posture support your words", skill: "Body language", visual: "tone",
            customer: "I have a few questions before I decide.",
            officer: "Of course. Please take your time—I will answer each question clearly.",
            principle: "Professional posture, grooming and a natural eye line signal respect before the conversation even begins.",
            do: "Wear your ID card, sit or stand attentively and maintain natural eye contact.", avoid: "Looking distracted, crossing into the customer's space or appearing rushed."
          },
          {
            phase: "Closing techniques", title: "Ask directly when the customer is ready", skill: "Direct Question Close", visual: "close",
            customer: "That answers my questions.", officer: "When would you like to take the gold loan?",
            principle: "Use a direct question close when the customer seems ready and has the information needed to decide.",
            do: "Ask one clear question and then wait for the response.", avoid: "Adding unnecessary pressure after a customer has already agreed."
          },
          {
            phase: "Closing techniques", title: "Reassure a hesitant customer", skill: "Indirect Question Close", visual: "close",
            customer: "I still feel unsure about leaving my gold.", officer: "Are you aware your gold will be kept safely in the bank vault?",
            principle: "An indirect close brings the customer back to the benefit or reassurance that addresses their hesitation.",
            do: "Link the question to a real concern the customer has raised.", avoid: "Ignoring the concern or using the question to evade a direct answer."
          },
          {
            phase: "Closing techniques", title: "Turn interest into an agreed action", skill: "Assumptive Close", visual: "close",
            customer: "The process sounds suitable, but I need to think about the visit.", officer: "I will start your gold-loan process once you visit the partner branch.",
            principle: "Use an assumptive close only after the customer has shown real interest and the next action is clear.",
            do: "State the practical next step in a calm, helpful way.", avoid: "Assuming consent when the customer is still seeking essential information."
          },
          {
            phase: "Closing techniques", title: "Help the customer choose", skill: "Alternative Question Close", visual: "close",
            customer: "I am deciding between repayment options.", officer: "Which repayment plan suits you: 6, 9 or 12 months?",
            principle: "An alternative question close moves a ready customer from a broad decision to a clear, suitable option.",
            do: "Offer genuine choices and explain each option before asking.", avoid: "Presenting a choice that hides a charge or does not suit the need."
          },
          {
            phase: "Closing techniques", title: "Mention timing responsibly", skill: "Approaching Deadline Close", visual: "close",
            customer: "I may come back next month.", officer: "ROI may change from next month. Shall we process today?",
            principle: "A deadline close is appropriate only when the timing is real, relevant and explained honestly.",
            do: "State the genuine time-bound fact and invite a decision.", avoid: "Inventing urgency or making a customer feel trapped."
          },
          {
            phase: "Closing techniques", title: "Offer a permitted benefit", skill: "Incentive Close", visual: "close",
            customer: "I am interested, but I need to review the cost once more.", officer: "If allowed, I will check whether a processing-fee benefit is available today.",
            principle: "An incentive close can help an interested customer, but only with a real, approved benefit.",
            do: "Confirm eligibility and communicate the benefit accurately.", avoid: "Offering an unapproved concession or using it to conceal product terms."
          }
        ]
      },
      {
        id: "lead-generation",
        title: "Lead Generation & Customer Understanding",
        kicker: "3.4",
        type: "lead-engine",
        icon: "flag",
        lede: "Build a dependable pipeline by choosing the right local channel, understanding the customer's reason for borrowing and following up with clarity.",
        channels: [
          { group: "Trusted partners", icon: "handshake", source: "Trusted referral partners", action: "Visit regularly, build rapport and share visiting cards or brochures." },
          { group: "Local business", icon: "tag", source: "Jewellery shops and pawn brokers", action: "Build local tie-ups and offer customer-visit support." },
          { group: "Community", icon: "person", source: "SHGs / Mahila groups", action: "Explain safe borrowing compared with informal lenders." },
          { group: "Community", icon: "document", source: "Schools, colleges and coaching centres", action: "Run awareness conversations for parents and staff around fees." },
          { group: "Warm digital", icon: "chat", source: "Telecalling / WhatsApp", action: "Warm calls for renewals, top-ups, balance transfer and referrals." },
          { group: "Seasonal need", icon: "star", source: "Festival and seasonal offers", action: "Call during marriage season, school fees, Diwali and Holi." },
          { group: "Customer circle", icon: "ribbon", source: "Happy customers", action: "Ask for referrals after successful closure or renewal." }
        ],
        understanding: [
          { n: "01", h: "Map the right pocket", p: "Identify the right customer, market and area before visiting." },
          { n: "02", h: "Earn the introduction", p: "Accompany someone who can introduce you where possible." },
          { n: "03", h: "Understand the reason", p: "Ask about the need, timing and preferred follow-up before suggesting the next step." },
          { n: "04", h: "Leave a clear route back", p: "Mention your number on every pamphlet. Create a positive first impression through grooming, greeting and clarity." }
        ]
      },
      {
        id: "checklist",
        title: "Observation Checklist",
        kicker: "3.5",
        type: "checklist",
        icon: "checklist",
        lede: "Use this checklist after a call, customer meeting or role-play.",
        groups: [
          {
            cat: "Opening and rapport", icon: "door",
            items: [
              "Greeted professionally and introduced self as Manipal Fintech officer",
              "Built basic rapport before asking for documents",
              "Identified the customer's purpose and urgency"
            ]
          },
          {
            cat: "Product and information", icon: "coins",
            items: [
              "Recommended the correct loan slab and repayment option",
              "Shared accurate ROI, PF, LTV and eligibility information",
              "Explained documents and KFS before requesting signature"
            ]
          },
          {
            cat: "Customer handling", icon: "chat",
            items: [
              "Used friendly tone, clear pace and simple language",
              "Handled objections confidently without arguing",
              "Maintained positive body language and professionalism"
            ]
          },
          {
            cat: "Closing", icon: "ribbon",
            items: [
              "Used the right closing technique for the customer's state",
              "Confirmed the next step, timeline and customer agreement"
            ]
          }
        ]
      }
    ]
  },
  {
    id: "process-performance",
    roman: "IV",
    title: "Process, OJT & Performance",
    kicker: "Part 4",
    sub: "Journey, service, KPIs & certification",
    modules: [
      {
        id: "journey",
        title: "Loan Journey",
        kicker: "4.1",
        type: "loan-journey-lab",
        icon: "route",
        lede: "Follow the complete journey from market acquisition to post-disbursement support. Select each stage to see the customer communication, decision rules and officer actions.",
        phases: [
          {
            stage: "Acquisition", icon: "flag", title: "Turn market activity into a consented lead", visual: "acquire",
            summary: "Marketing activity creates the lead; the customer is then connected to the officer and asked for consent to process personal data.",
            items: ["Marketing activity to collect the leads or walk-in.", "Walk-in, BTL activity or pamphlet campaign creates the lead.", "Lead comes in and is created in the app.", "Customer ID creation begins the journey."],
            messages: [
              { label: "Officer-assignment message", body: "Dear &lt;Mr/Mrs XYZ&gt;, We are happy to connect with you. We would love to be your financial guide and so we have assigned our expert &lt;SO NAME&gt;, Mobile Number &lt;XXXXXXXXXX&gt; to support you in this financial journey. Welcome aboard - Manipal Fincorp Private Limited." },
              { label: "Consent confirmation OTP", body: "Dear Customer, To complete onboarding, we need your consent to process personal data including KYC & Credit Bureau checks and to contact you. Code to share your consent is &lt;xxxxxx&gt;. - Manipal Fincorp Private Limited." }
            ]
          },
          {
            stage: "Assessment · Credit filter (YUBI - Axis)", icon: "search", title: "Pre-screen the case before it moves forward", visual: "assess",
            summary: "Select the loan type and bank, create the application ID, validate pre-filled details, then complete the bureau check.",
            items: ["Loan type and bank selection.", "Pre-screening starts after the walk-in / BTL / pamphlet lead is captured.", "Application ID generated with pre-filled customer basic details and address.", "Bureau check is completed.", "Bureau score below 500: not eligible.", "Bureau score 500 or above: eligible and case will be processed."],
            decisions: [
              { label: "Below 500", result: "Not eligible", body: "Dear Customer, We are sorry to inform you that we are unable to process your loan application as it has not met our internal eligible criteria. - Manipal Fincorp Private Limited." },
              { label: "500 or above", result: "Eligible", body: "Dear Customer, Congratulations! We are happy to share you are eligible for the loan. Our executive will be in touch with you to take the process further. - Manipal Fincorp Private Limited." }
            ]
          },
          {
            stage: "Onboarding & valuation", icon: "scale", title: "Capture KYC, gold details and eligibility", visual: "onboard",
            summary: "Start onboarding and capture the information needed to submit the application and check the amount eligible under LTV.",
            items: ["Start onboarding.", "Capture KYC, personal details and address.", "Capture gold details.", "Submit the application.", "Complete the amount eligibility check at 82% LTV."]
          },
          {
            stage: "Agreement & e-signing", icon: "document", title: "Send documents and keep the customer informed", visual: "sign",
            summary: "Once the application is submitted, send the processing notification, enable document e-signing and share the sanctioned-document set through the approved channels.",
            items: ["Application submitted and sent for processing.", "Documents e-signing: link sent to the customer.", "Customer communication is sent by SMS, WhatsApp and email.", "Agreement approval moves the case to the next stage."],
            messages: [
              { label: "Application submission notification", body: "Dear Customer, Please be informed that your application, bearing Number XXXXXXXXXXXX, has been submitted and sent for processing. We will be in touch with you if we need anything else. - Manipal Fincorp Private Limited." },
              { label: "Sanctioned-document notification", body: "Dear Customer, We are happy to share your loan has been sanctioned. Kindly visit your email box to check your Sanction Letter, Key Fact Statement, Agreement, Privacy Policy and Terms of Use. You may also contact us at &lt;Toll Free XXXXXXX&gt; or &lt;Email ID&gt; for any queries. - Manipal Fintech Private Limited." }
            ],
            documents: ["Sanction Letter", "Key Facts Statement", "Agreement", "Privacy Policy", "Terms and Conditions", "FATCA-CRS Declaration", "Declaration of ownership"]
          },
          {
            stage: "Bank visit & disbursement", icon: "door", title: "Appraise the gold and release the loan", visual: "disburse",
            summary: "At the bank, the GLO completes the Axis appraisal, jewellery is assessed for acceptance and eligible cases proceed to disbursement.",
            items: ["Visit bank.", "Axis appraisal by GLO.", "Jewellery acceptance.", "Loan disbursement.", "Message / WhatsApp / email confirms disbursement."],
            rules: [
              { label: "High-value rule", body: "If loan is above Rs.10 lakh, dual appraisal is mandatory." },
              { label: "Accuracy rule", body: "If jewellery deviation is above 5%, the case is rejected." },
              { label: "Outcome rule", body: "If accepted, proceed to disbursement." }
            ],
            messages: [{ label: "Disbursement message", body: "Dear Customer, congratulations, your loan amount of &lt;Amount&gt; has been disbursed to your bank account ending with &lt;XXXXXX2222&gt;. - Manipal Fintech Private Limited." }]
          },
          {
            stage: "Post-disbursement", icon: "chat", title: "Support repayment, closure and retention", visual: "service",
            summary: "The journey continues after disbursement through payment support, collections, closure, foreclosure and, only where applicable, auction after legal proceedings.",
            items: ["Missed payment moves to the collections / tele-calling team: outbound calling, SMS / WhatsApp reminders and outstanding amount shared.", "Customer pays through bank or app.", "Loan continues and the account is regularized.", "Customer decision: pay, close or foreclose.", "Loan closure processed; closure letter and NOC generated.", "Foreclosure completed.", "Retention attempt leads to settlement.", "Gold auction, if applicable, occurs only after all legal proceedings."],
            documents: [
              { title: "NOC - sample document", file: "assets/noc-46.pdf", description: "Open the NOC sample issued after loan closure." },
              { title: "Foreclosure letter - sample document", file: "assets/fc-46.pdf", description: "Open the foreclosure-letter sample used when the loan is foreclosed." }
            ]
          }
        ]
      },
      {
        id: "app-flow",
        title: "App Loan User Journey",
        kicker: "4.2",
        type: "content",
        icon: "document",
        lede: "This app-flow section helps officers connect field activity with exact system actions.",
        screens: [
          { src: "assets/app-screen-1.png", title: "Log in", desc: "Enter Employee ID and password, then tap Login." },
          { src: "assets/app-screen-2.png", title: "Mark attendance", desc: "Take a selfie and add remarks for attendance marking." },
          { src: "assets/app-screen-3.png", title: "Confirm attendance", desc: "Review the selfie and remarks, then tap Mark Attendance." },
          { src: "assets/app-screen-4.png", title: "Open New Lead", desc: "From the home dashboard, tap New Lead to start a fresh lead." },
          { src: "assets/app-screen-5.png", title: "Add the lead", desc: "Fill the customer's required details, then tap Add New Lead." },
          { src: "assets/app-screen-6.png", title: "Open Lead History", desc: "Navigate to the Lead section to see lead history." },
          { src: "assets/app-screen-7.png", title: "Call the customer", desc: "Tap the call icon to reach the customer directly from the app." },
          { src: "assets/app-screen-8.png", title: "Open lead details", desc: "Tap the customer's name to view details, then tap Continue." },
          { src: "assets/app-screen-9.png", title: "Choose Co-Lending", desc: "Click on Co-Lending to add a new loan application with a co-lender." },
          { src: "assets/app-screen-10.png", title: "Upload PAN", desc: "Upload the customer's PAN card, then tap Verify." },
          { src: "assets/app-screen-11.png", title: "Verify OTP", desc: "Customer receives the OTP - enter it and tap Verify OTP." },
          { src: "assets/app-screen-12.png", title: "Customer ID generated", desc: "Customer ID is generated successfully - tap Continue." },
          { src: "assets/app-screen-13.png", title: "Basic details", desc: "Fill the basic details, then tap Next." },
          { src: "assets/app-screen-14.png", title: "Address details", desc: "Fill the address details - the application submits and moves ahead." },
          { src: "assets/app-screen-15.png", title: "Start process", desc: "Click on Application, select the respective lead, then tap Start Process." },
          { src: "assets/app-screen-16.png", title: "Open Aadhaar upload", desc: "Click on Aadhar ID to begin the KYC upload." },
          { src: "assets/app-screen-17.png", title: "Upload Aadhaar", desc: "Upload both sides of the Aadhar images." },
          { src: "assets/app-screen-18.png", title: "Upload additional ID", desc: "Upload additional documents - DL, Voter ID or Passport." },
          { src: "assets/app-screen-19.png", title: "Capture live photo", desc: "Click the live image of the customer, then tap Confirm." },
          { src: "assets/app-screen-20.png", title: "Personal details", desc: "Fill the personal details, then tap Next." },
          { src: "assets/app-screen-21.png", title: "Onboarding address", desc: "Fill the address details, then tap Next." },
          { src: "assets/app-screen-22.png", title: "Gold details", desc: "Enter the gold details, then tap Next." },
          { src: "assets/app-screen-23.png", title: "Scan jewellery", desc: "Scan the barcode and add appraiser details, then tap Next." },
          { src: "assets/app-screen-24.png", title: "Loan details", desc: "Review loan, tenure and repayment details, then tap Next." },
          { src: "assets/app-screen-25.png", title: "Bank details", desc: "Upload bank proof, then tap Next." },
          { src: "assets/app-screen-26.png", title: "Additional details", desc: "Fill in additional details, then tap Next." },
          { src: "assets/app-screen-27.png", title: "Review & submit", desc: "Review every onboarding section, then tap Submit." },
          { src: "assets/app-screen-28.png", title: "Submitted", desc: "The application will be submitted successfully." }
        ],
        intro: [
          {
            h: "Lead generation through the app",
            list: [
              "Login with employee ID and password.",
              "Mark attendance with selfie and remarks.",
              "Open New Leads and add customer details: mobile, name, product category, sub-category, lead type, amount, PIN code and source.",
              "Use Lead History to call customers directly.",
              "Open the lead, continue, select Axis Bank and Co-Lending.",
              "Upload PAN, verify, collect OTP and generate customer ID."
            ]
          },
          {
            h: "Application and eligibility",
            list: [
              "Fill basic details, address details and submit the customer profile.",
              "Pre-screening runs automatically; approved cases move to bureau and eligibility.",
              "For loan amount above Rs.2.5L, select purpose and upload required documents.",
              "For MSME, collect Udyam / GST / ITR where applicable.",
              "Upload Aadhaar, additional ID, live customer image, gold details, bank proof and additional details.",
              "Submit the application and track the final status."
            ]
          },
          {
            h: "Eligibility formula",
            p: "Total eligibility example: (Average Bank Balance / 1.5) / 2%. If ABB is Rs.15,000, eligibility is Rs.5,00,000 before the final product and gold checks."
          }
        ]
      },
      {
        id: "after-sales",
        title: "After-Sales Service",
        kicker: "4.3",
        type: "content",
        icon: "chat",
        lede: "After disbursement, the officer still supports repayment, service, retention and escalation.",
        visual: {
          src: "assets/infographic-service-ojt-kpi.png",
          alt: "Service, OJT and performance loop"
        },
        intro: [
          {
            h: "Key customer support areas",
            table: {
              head: ["Area", "Officer action", "Simple example"],
              rows: [
                ["Repayment support", "Explain payment modes, share links and remind before due date.", "\"Your due date is 5th. I am sharing a secure payment link.\""],
                ["Collections", "Call politely, explain charges and offer a practical solution.", "\"If you pay today, extra charges stop immediately.\""],
                ["Foreclosure / full release", "Tell exact payable amount, steps, timelines and required documents.", "\"Your foreclosure amount today is Rs.14,520.\""],
                ["Grievance handling", "Listen, acknowledge, raise ticket, give TAT and track closure.", "\"I have raised a service request and will update you.\""],
                ["Customer retention", "Build trust and explain renewal benefits.", "\"Renewal can be faster and lower-hassle next time.\""],
                ["Escalation", "Share toll-free number 1800 309 8440 where needed.", "\"For further assistance, please call customer care.\""]
              ]
            }
          }
        ]
      },
      {
        id: "ojt",
        title: "OJT Evaluation & Certification",
        kicker: "4.4",
        type: "content",
        icon: "ribbon",
        lede: "This module defines field training phases, evaluation expectations and refresher loops.",
        visual: {
          src: "assets/infographic-service-ojt-kpi.png",
          alt: "OJT coaching and performance loop"
        },
        intro: [
          {
            h: "Field training phases",
            table: {
              head: ["Phase", "Activities", "Success metric"],
              rows: [
                ["Phase 1 - Shadowing", "Observe senior reps, geo-tagging, cold calls, marketing activity and lead filling.", "100% attendance, geo-tagging compliance and trainer engagement."],
                ["Phase 2 - Guided execution", "Make calls under supervision, complete leads, join marketing events and correct errors.", "Call volume and quality above 85%; lead error rate below 10%."],
                ["Phase 3 - Independent execution", "Manage sales process, handle real queries, mentor juniors and face audits.", "Achieve targets, conversion improvement and lead error rate below 5%."]
              ]
            }
          },
          {
            h: "Certification and refresher expectations",
            list: [
              "Formal written or practical evaluation covers process knowledge, calls and lead management.",
              "Certification standard: test score at least 80% and call / lead quality at least 85%.",
              "On-call certification is conducted by ZH/RH from a different location.",
              "Monthly digital refreshers, group Q&A, product updates and re-audits keep knowledge current."
            ]
          }
        ]
      },
      {
        id: "kpi",
        title: "Attendance, KPI & Incentive",
        kicker: "4.5",
        type: "simulator",
        icon: "trending",
        visual: {
          src: "assets/infographic-service-ojt-kpi.png",
          alt: "Daily discipline, KPI and incentive performance loop"
        },
        lede: "Move the sliders to see how daily field discipline compounds into disbursement. Officers should start field work by 9:30 AM, spend at least 9 productive hours in the market and generate qualified leads as per vintage bucket."
      },
      {
        id: "certificate",
        title: "Completion Record",
        kicker: "4.6",
        type: "certificate",
        icon: "ribbon",
        lede: "A printable completion record for the updated Manipal Fintech Gold Co-Lending Training."
      }
    ]
  }
];

/* ----------------------------- State ----------------------------- */

const state = {
  level: 0,
  module: 0,
  survey: {},               // { qIndex: score 1-5 }
  calc: { submitted: false },
  journey: {},               // { moduleId: { stepIndex:true } of opened checkpoints }
  playbook: {},              // { moduleId: { scenarioIndex:true } of revealed cards }
  video: {},                 // { moduleId: frameIndex }
  scenes: {},                // { moduleId: active scene index }
  leadSource: {},            // { moduleId: active source index }
  personaProfile: {},        // { moduleId: active customer profile index }
  buyingStyle: {},           // { moduleId: active buying-style index }
  roleplayScene: {},         // { moduleId: active role-play scene index }
  loanJourney: {},           // { moduleId: { active:number, seen: { phaseIndex:true } } }
  checklist: {},             // { moduleId: { itemKey:bool } }
  screens: {},               // { moduleId: { screenIndex:true } of revealed screenshot info }
  simTouched: false,
  learnerName: ""
};

/* ----------------------------- Helpers ----------------------------- */

const $ = (sel, root = document) => root.querySelector(sel);
const el = (tag, cls, html) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html !== undefined) n.innerHTML = html;
  return n;
};

function moduleDone(level, mod) {
  switch (mod.type) {
    case "intro": return true;
    case "content": return true;
    case "lead-engine": return true;
    case "persona-stories": return true;
    case "survey": return Object.keys(state.survey).length >= mod.questions.length;
    case "calculator": return state.calc.submitted;
    case "journey": {
      const j = state.journey[mod.id] || {};
      return Object.keys(j).length >= mod.steps.length;
    }
    case "playbook": {
      const p = state.playbook[mod.id] || {};
      return Object.keys(p).length >= mod.scenarios.length;
    }
    case "roleplay-scenes": return (state.roleplayScene[mod.id] || 0) >= mod.scenarios.length - 1;
    case "loan-journey-lab": {
      const journey = state.loanJourney[mod.id] || { seen: {} };
      return Object.keys(journey.seen || {}).length >= mod.phases.length;
    }
    case "scenes": return (state.scenes[mod.id] || 0) >= mod.scenes.length - 1;
    case "checklist": {
      const c = state.checklist[mod.id] || {};
      const total = mod.groups.reduce((n, g) => n + g.items.length, 0);
      return Object.values(c).filter(Boolean).length === total && total > 0;
    }
    case "simulator": return state.simTouched;
    case "certificate": return !!state.learnerName;
    default: return false;
  }
}

function levelDone(levelObj) {
  return levelObj.modules.every(m => moduleDone(levelObj, m));
}

/* ----------------------------- Render: shell ----------------------------- */

function renderRail() {
  const rail = $("#kirkRail");
  rail.innerHTML = "";
  LEVELS.forEach((lv, i) => {
    const btn = el("button", "rail-item");
    if (i === state.level) btn.classList.add("is-active");
    if (levelDone(lv)) btn.classList.add("is-complete");
    btn.innerHTML = `
      <span class="rail-seal">${levelDone(lv) ? "OK" : lv.roman}</span>
      <span class="rail-copy">
        <p class="rail-kicker">${lv.kicker}</p>
        <p class="rail-title">${lv.title}</p>
        <p class="rail-sub">${lv.sub}</p>
      </span>`;
    btn.addEventListener("click", () => { state.level = i; state.module = 0; renderAll(); });
    rail.appendChild(btn);
  });
}

function renderToc() {
  const toc = $("#moduleToc");
  toc.innerHTML = "";
  const lv = LEVELS[state.level];
  toc.appendChild(el("p", "toc-level-label", `${lv.kicker} - ${lv.title}`));
  lv.modules.forEach((m, i) => {
    const b = el("button", "toc-item");
    if (i === state.module) { b.classList.add("is-active"); b.setAttribute("aria-current", "page"); }
    if (moduleDone(lv, m)) b.classList.add("is-done");
    b.innerHTML = `<span class="toc-glyph"></span>${icon(m.icon || "document", "toc-icon")}<span>${m.kicker} ${m.title}</span>`;
    b.addEventListener("click", () => { state.module = i; renderToc(); renderStage(); });
    toc.appendChild(b);
  });
}

function renderAll() {
  renderRail();
  renderToc();
  renderStage();
}

/* ----------------------------- Render: stage dispatch ----------------------------- */

function renderStage() {
  const stage = $("#moduleStage");
  stage.innerHTML = "";
  const lv = LEVELS[state.level];
  const mod = lv.modules[state.module];

  const head = el("div", "module-head");
  head.innerHTML = `<div class="module-head-top">${icon(mod.icon || "document", "module-icon")}<div><p class="module-kicker">${lv.kicker} - ${mod.kicker}</p><h2>${mod.title}</h2></div></div><p class="lede">${mod.lede || ""}</p>`;
  stage.appendChild(head);

  const moduleIndex = lv.modules.indexOf(mod);
  const interactiveTypes = ["scenes", "lead-engine", "persona-stories", "roleplay-scenes", "loan-journey-lab", "simulator", "calculator"];
  const focusText = interactiveTypes.includes(mod.type)
    ? "Explore one choice at a time. Each interaction reveals the next practical layer."
    : "Start with the key idea, then move through the supporting details at your own pace.";
  const focus = el("aside", "learning-focus");
  focus.setAttribute("aria-label", "Learning focus");
  focus.innerHTML =
    '<div class="learning-focus-copy"><span class="learning-focus-label">Learning focus</span><strong>' + mod.title + '</strong><p>' + focusText + '</p></div>' +
    '<div class="learning-progress"><span>Module ' + (moduleIndex + 1) + ' of ' + lv.modules.length + '</span><div class="learning-progress-track" aria-hidden="true"><i style="width:' + (((moduleIndex + 1) / lv.modules.length) * 100) + '%"></i></div><small>Follow the highlighted path</small></div>';
  stage.appendChild(focus);

  const body = el("div", "module-body");
  stage.appendChild(body);

  const renderers = {
    intro: renderIntro, survey: renderSurvey, content: renderContent,
    calculator: renderCalculator, journey: renderJourney,
    playbook: renderPlaybook, checklist: renderChecklist,
    simulator: renderSimulator, certificate: renderCertificate,
    scenes: renderScenes, "lead-engine": renderLeadEngine,
    "persona-stories": renderPersonaStories, "roleplay-scenes": renderRoleplayScenes,
    "loan-journey-lab": renderLoanJourneyLab
  };
  renderers[mod.type](body, lv, mod);
  renderSectionPath(stage, body, lv, mod);

  const nav = el("div", "btn-row");
  const idx = moduleIndex;
  if (mod.type === "scenes" || mod.type === "roleplay-scenes") {
    // Scene navigation supplies the focused next action inside the infographic.
  } else if (idx < lv.modules.length - 1) {
    const nextBtn = el("button", "btn btn-outline", `Next: ${lv.modules[idx + 1].title} ->`);
    nextBtn.addEventListener("click", () => { state.module = idx + 1; renderToc(); renderStage(); window.scrollTo({top:0,behavior:"smooth"}); });
    nav.appendChild(nextBtn);
  } else if (state.level < LEVELS.length - 1) {
    const nextLevelBtn = el("button", "btn btn-gold", `Continue to Part ${state.level + 2}: ${LEVELS[state.level+1].title} ->`);
    nextLevelBtn.addEventListener("click", () => { state.level += 1; state.module = 0; renderAll(); window.scrollTo({top:0,behavior:"smooth"}); });
    nav.appendChild(nextLevelBtn);
  }
  stage.appendChild(nav);
}

function renderSectionPath(stage, body, lv, mod) {
  const sections = [...body.querySelectorAll(".section-title")]
    .filter(section => section.textContent.trim().length);
  if (!sections.length) return;

  const topic = $("#moduleToc .toc-item.is-active");
  if (!topic) return;
  const list = el("nav", "toc-subsections");
  list.setAttribute("aria-label", `Sections in ${mod.title}`);

  sections.forEach((section, index) => {
    const id = `section-${lv.id}-${mod.id}-${index}`;
    section.id = id;
    section.setAttribute("tabindex", "-1");
    const button = el("button", "toc-subsection", `<span>${String(index + 1).padStart(2, "0")}</span>${section.textContent.trim()}`);
    button.addEventListener("click", () => document.getElementById(id).scrollIntoView({ behavior: "smooth", block: "start" }));
    list.appendChild(button);
  });

  topic.insertAdjacentElement("afterend", list);
}

/* ----------------------------- Renderer: intro ----------------------------- */

function renderIntro(body, lv, mod) {
  if (mod.id === "orientation") {
    renderFoundationHero(body, lv, mod);
    return;
  }
  (mod.body || []).forEach(b => {
    if (b.h) body.appendChild(el("h3", "section-title", b.h));
    if (b.p) body.appendChild(el("p", null, b.p));
  });
  if (mod.stats) {
    const row = el("div", "stat-row");
    mod.stats.forEach(s => row.appendChild(el("div", "stat", `${icon(s.icon || "trending", "stat-icon")}<span>${s.label}</span><strong>${s.value}</strong>`)));
    body.appendChild(row);
  }
  if (mod.cards) {
    body.appendChild(el("h3", "section-title", "How this certification is structured"));
    const grid = el("div", "grid-2");
    mod.cards.forEach(c => grid.appendChild(el("div", "info-card", `${icon(c.icon || "document", "card-icon")}<span class="tag">${c.tag}</span><h4>${c.h}</h4><p>${c.p}</p>`)));
    body.appendChild(grid);
  }
}

function renderFoundationHero(body, lv, mod) {
  const hero = el("section", "foundation-hero");
  hero.innerHTML = `
    <div class="foundation-hero-copy">
      <span class="foundation-hero-kicker">Part I · The field story begins</span>
      <h3>One customer. One conversation. A stronger way forward.</h3>
      <p>Meet the moment when a customer needs support and a field officer becomes a trusted financial guide - backed by the strength of Co-Lending.</p>
      <div class="foundation-hero-promise"><span></span><strong>From sourcing a lead to guiding a lending journey</strong></div>
    </div>
    <div class="foundation-hero-scene" aria-label="An animated customer meets a field officer and begins a co-lending journey">
      <div class="foundation-scene-glow"></div>
      <div class="foundation-route"><i></i><i></i><i></i></div>
      <div class="foundation-scene-caption foundation-caption-customer">A need</div>
      <div class="foundation-scene-caption foundation-caption-officer">A guide</div>
      <div class="foundation-scene-caption foundation-caption-partner">A stronger path</div>
      <div class="foundation-human foundation-customer"><b class="foundation-hair"></b><b class="foundation-face"></b><b class="foundation-body"></b><i class="foundation-arm foundation-arm-left"></i><i class="foundation-arm foundation-arm-right"></i><em class="foundation-prop foundation-gold-case"></em><span class="foundation-expression foundation-concerned"></span></div>
      <div class="foundation-human foundation-officer"><b class="foundation-hair"></b><b class="foundation-face"></b><b class="foundation-body"></b><i class="foundation-arm foundation-arm-left"></i><i class="foundation-arm foundation-arm-right"></i><em class="foundation-prop foundation-id-card">ID</em><span class="foundation-expression foundation-warm"></span></div>
      <div class="foundation-partner-mark"><span>Axis Bank</span><b>×</b><span>Manipal</span></div>
      <div class="foundation-scene-spark foundation-spark-one"></div><div class="foundation-scene-spark foundation-spark-two"></div>
    </div>`;
  body.appendChild(hero);

  const storyTitle = el("h3", "section-title", "The co-lending story");
  body.appendChild(storyTitle);
  const story = el("section", "foundation-flash-story");
  const flashCards = [
    { label: "Scene 01", title: "A customer needs certainty", copy: "A gold-loan conversation starts with a real need: speed, safety and a clear explanation of what happens next.", emotion: "Customer: uncertain, seeking clarity" },
    { label: "Scene 02", title: "The officer becomes the guide", copy: "The officer listens, explains the right product path and owns the relationship - not just the lead.", emotion: "Officer: present, prepared and professional" },
    { label: "Scene 03", title: "Co-Lending builds confidence", copy: "Axis Bank backing, a stronger credit flow and wider product reach help turn that conversation into a more trusted lending journey.", emotion: "Outcome: confident, supported and ready" }
  ];
  const flashNav = el("div", "foundation-flash-nav", "");
  const flashPanel = el("div", "foundation-flash-panel", "");
  const selectFlash = index => {
    const scene = flashCards[index];
    [...flashNav.children].forEach((card, cardIndex) => card.classList.toggle("is-active", cardIndex === index));
    flashPanel.innerHTML = `<span>${scene.label}</span><h4>${scene.title}</h4><p>${scene.copy}</p><small>${scene.emotion}</small>`;
  };
  flashCards.forEach((scene, index) => {
    const card = el("button", "foundation-flash-card", `<span>${scene.label}</span><strong>${scene.title}</strong><i>${index === 0 ? "01" : index === 1 ? "02" : "03"}</i>`);
    card.addEventListener("click", () => selectFlash(index));
    flashNav.appendChild(card);
  });
  story.append(flashNav, flashPanel);
  body.appendChild(story);
  selectFlash(0);

  (mod.body || []).forEach(b => {
    if (b.h) body.appendChild(el("h3", "section-title", b.h));
    if (b.p) body.appendChild(el("p", null, b.p));
  });

  if (mod.stats) {
    body.appendChild(el("h3", "section-title", "What this unlocks for the officer"));
    const benefits = el("section", "foundation-unlock-lab");
    const art = el("div", "foundation-unlock-art", `<div class="unlock-spotlight"></div><div class="unlock-human"><b class="unlock-hair"></b><b class="unlock-face"></b><b class="unlock-body"></b><i class="unlock-arm unlock-arm-left"></i><i class="unlock-arm unlock-arm-right"></i><em class="unlock-card-prop">MF</em><span class="unlock-expression"></span></div><div class="unlock-bubble"><i></i><span>I can help with that.</span></div><div class="unlock-spark unlock-spark-one"></div><div class="unlock-spark unlock-spark-two"></div>`);
    const copy = el("div", "foundation-unlock-copy");
    const progress = el("div", "foundation-unlock-progress");
    const controls = el("div", "foundation-unlock-controls");
    let activeBenefit = 0;

    const renderBenefit = index => {
      const stat = mod.stats[index];
      activeBenefit = index;
      copy.innerHTML = `<span class="foundation-unlock-label">Officer flash card ${String(index + 1).padStart(2, "0")}</span>${icon(stat.icon || "trending", "foundation-unlock-icon")}<h4>${stat.label}</h4><p>${stat.value}</p><small>Use this strength to make the customer conversation clearer and more confident.</small>`;
      progress.innerHTML = mod.stats.map((_, benefitIndex) => `<i class="${benefitIndex === index ? "is-current" : benefitIndex < index ? "is-seen" : ""}"></i>`).join("");
      controls.innerHTML = "";
      if (index > 0) {
        const previous = el("button", "btn btn-outline", "← Previous card");
        previous.addEventListener("click", () => renderBenefit(index - 1));
        controls.appendChild(previous);
      }
      const next = el("button", "btn btn-gold", index === mod.stats.length - 1 ? "Replay flash cards ↻" : "Next →");
      next.addEventListener("click", () => renderBenefit(index === mod.stats.length - 1 ? 0 : index + 1));
      controls.appendChild(next);
      benefits.dataset.card = String(activeBenefit + 1);
    };

    const content = el("div", "foundation-unlock-content");
    content.append(progress, copy, controls);
    benefits.append(art, content);
    body.appendChild(benefits);
    renderBenefit(0);
  }

  if (mod.cards) {
    body.appendChild(el("h3", "section-title", "Your certification path"));
    const grid = el("div", "foundation-path-grid");
    mod.cards.forEach((card, index) => grid.appendChild(el("article", "foundation-path-card", `<span>${String(index + 1).padStart(2, "0")}</span>${icon(card.icon || "document", "foundation-path-icon")}<h4>${card.h}</h4><p>${card.p}</p>`)));
    body.appendChild(grid);
  }
}

/* ----------------------------- Renderer: survey ----------------------------- */

function renderSurvey(body, lv, mod) {
  mod.questions.forEach((qtext, i) => {
    const card = el("div", "quiz-q");
    card.appendChild(el("p", "qtext", qtext));
    const likert = el("div", "likert");
    mod.scale.forEach((label, si) => {
      const b = el("button", null, label);
      if (state.survey[i] === si + 1) b.classList.add("is-selected");
      b.addEventListener("click", () => {
        state.survey[i] = si + 1;
        renderToc(); renderRail();
        renderStageKeepScroll();
      });
      likert.appendChild(b);
    });
    card.appendChild(likert);
    body.appendChild(card);
  });
  if (Object.keys(state.survey).length >= mod.questions.length) {
    const avg = Object.values(state.survey).reduce((a, b) => a + b, 0) / mod.questions.length;
    body.appendChild(el("div", "score-banner pass", `Baseline recorded - average starting confidence ${avg.toFixed(1)} / 5. This is not graded.`));
  }
}

function renderStageKeepScroll() {
  const y = window.scrollY;
  renderStage();
  window.scrollTo(0, y);
}

/* ----------------------------- Renderer: content (replaces quiz) ----------------------------- */

function renderContent(body, lv, mod) {
  if (lv.id === "product-training") renderPartTwoVisual(body, mod);
  if (mod.visual) body.appendChild(buildVisual(mod.visual));
  if (mod.screens) renderScreensGrid(body, mod);

  if (mod.highlights) {
    const row = el("div", "stat-row");
    mod.highlights.forEach(s => row.appendChild(el("div", "stat", `${icon(s.icon, "stat-icon")}<span>${s.label}</span><strong style="font-size:14px;">${s.note}</strong>`)));
    body.appendChild(row);
  }

  if (mod.docCards) {
    const grid = el("div", "grid-3");
    mod.docCards.forEach(c => grid.appendChild(el("div", "info-card", `${icon(c.icon, "card-icon")}<h4>${c.h}</h4><p>${c.p}</p>`)));
    body.appendChild(grid);
    body.appendChild(el("h3", "section-title", "The disclosure document"));
  }

  (mod.intro || []).forEach(b => {
    if (b.h) body.appendChild(el("h3", "section-title", b.h));
    if (b.p) body.appendChild(el("p", null, b.p));
    if (b.list) {
      const ul = el("ul", "content-list");
      b.list.forEach(li => ul.appendChild(el("li", null, li)));
      body.appendChild(ul);
    }
    if (b.table) body.appendChild(buildTable(b.table));
  });

  if (mod.personas) {
    body.appendChild(el("h3", "section-title", "Reading the customer"));
    const grid = el("div", "persona-grid");
    mod.personas.forEach(p => {
      const card = el("div", "persona-card");
      card.innerHTML = `${icon(p.icon, "persona-icon")}<h4>${p.h}</h4><p class="persona-cue">${p.cue}</p><p class="persona-response">${p.p}</p>`;
      grid.appendChild(card);
    });
    body.appendChild(grid);
  }
}

/* ----------------------------- Part 2 visual learning layer ----------------------------- */

function renderPartTwoVisual(body, mod) {
  if (mod.id === "product") {
    const rows = mod.intro[0].table.rows;
    const hero = el("section", "part2-hero part2-product-hero", `
      <div class="part2-hero-copy"><span class="part2-eyebrow">Product Training Map</span><h3>Four pathways. One confident recommendation.</h3><p>Match the customer need to the correct slab, repayment plan and required documents before appraisal.</p><div class="part2-flow"><span>Need</span><i>→</i><span>Loan pathway</span><i>→</i><span>Clear explanation</span></div></div>
      <div class="part2-pathways">${rows.map((row, index) => `<div class="part2-pathway part2-pathway-${index}"><span class="part2-path-number">${String(index + 1).padStart(2, "0")}</span><strong>${row[0]}</strong><div class="part2-path-detail"><span>Ticket size</span><small>${row[1]}</small></div><div class="part2-path-detail"><span>Tenure</span><em>${row[2]}</em></div></div>`).join("")}</div>
    `);
    body.appendChild(hero);
    return;
  }

  if (mod.id === "documents") {
    const hero = el("section", "part2-hero part2-document-hero", `
      <div class="part2-hero-copy"><span class="part2-eyebrow">Document confidence map</span><h3>Explain before the customer signs.</h3><p>Use each document to make the amount, repayment, charges and release process visible and easy to understand.</p><div class="part2-flow"><span>Show</span><i>→</i><span>Explain</span><i>→</i><span>Confirm</span></div></div>
      <div class="part2-doc-stack">${mod.docCards.map((card, index) => `<div class="part2-doc part2-doc-${index}">${icon(card.icon, "part2-doc-icon")}<span>${card.h}</span></div>`).join("")}</div>
    `);
    body.appendChild(hero);
    return;
  }

  if (mod.id === "calculator") {
    body.appendChild(el("section", "part2-hero part2-calculator-hero", `
      <div class="part2-hero-copy"><span class="part2-eyebrow">Eligibility estimate</span><h3>Turn the gold value into a clear customer conversation.</h3><p>Check the applicable rate, account for purity, then apply the right LTV before discussing the eligible amount.</p></div>
      <div class="part2-calc-flow"><div><span>01</span><strong>Rate</strong><small>Applicable value</small></div><i>×</i><div><span>02</span><strong>Purity</strong><small>Eligible gold content</small></div><i>×</i><div><span>03</span><strong>LTV</strong><small>Eligible loan amount</small></div></div>
    `));
  }
}

/* ----------------------------- Renderer: lead generation engine ----------------------------- */

function renderLeadEngine(body, lv, mod) {
  const sourceIndex = Math.min(state.leadSource[mod.id] || 0, mod.channels.length - 1);
  const active = mod.channels[sourceIndex];

  const map = el("section", "lead-map", `
    <div class="lead-map-title"><span class="tag">Lead engine</span><h3>Turn local trust into a clear customer conversation</h3><p>Choose a relevant source, understand the need, then create a simple and professional route to follow up.</p></div>
    <div class="lead-flow" aria-label="Lead generation flow">
      <div class="lead-flow-step"><span>1</span><strong>Reach</strong><small>7 local sources</small></div>
      <i aria-hidden="true">→</i>
      <div class="lead-flow-step"><span>2</span><strong>Understand</strong><small>Need, timing, concern</small></div>
      <i aria-hidden="true">→</i>
      <div class="lead-flow-step"><span>3</span><strong>Follow through</strong><small>Clear next step</small></div>
    </div>
  `);
  body.appendChild(map);

  body.appendChild(el("h3", "section-title", "Choose a lead source"));
  body.appendChild(el("p", "lede", "Select a source to bring its field action into focus. Every source below is part of the regular pipeline."));
  const sourceGrid = el("div", "lead-source-grid");
  mod.channels.forEach((channel, index) => {
    const selected = index === sourceIndex;
    const card = el("button", "lead-source-card" + (selected ? " is-active" : ""));
    card.type = "button";
    card.setAttribute("aria-pressed", String(selected));
    card.innerHTML = `${icon(channel.icon, "lead-source-icon")}<span class="lead-source-group">${channel.group}</span><strong>${channel.source}</strong><span class="lead-source-open">${selected ? "In focus" : "View action"} ${selected ? "" : "→"}</span>`;
    card.addEventListener("click", () => { state.leadSource[mod.id] = index; renderStageKeepScroll(); });
    sourceGrid.appendChild(card);
  });
  body.appendChild(sourceGrid);

  const focus = el("aside", "lead-focus", `${icon(active.icon, "lead-focus-icon")}<div><span class="lead-focus-label">Field action · ${active.group}</span><h4>${active.source}</h4><p>${active.action}</p></div>`);
  body.appendChild(focus);

  body.appendChild(el("h3", "section-title", "Customer-understanding route"));
  const route = el("div", "lead-route");
  mod.understanding.forEach((step, index) => {
    const node = el("div", "lead-route-step", `<span class="lead-route-number">${step.n}</span><div><h4>${step.h}</h4><p>${step.p}</p></div>${index < mod.understanding.length - 1 ? '<i aria-hidden="true">→</i>' : ""}`);
    route.appendChild(node);
  });
  body.appendChild(route);

  body.appendChild(el("div", "callout seal", `<strong>Field standard:</strong> create a positive first impression through grooming, greeting and clarity.`));
}

/* ----------------------------- Renderer: animated customer personas ----------------------------- */

function renderPersonaStories(body, lv, mod) {
  const profiles = mod.intro[0].table.rows;
  const profileIndex = Math.min(state.personaProfile[mod.id] || 0, profiles.length - 1);
  const [nameRole, need, painPoint, pitch] = profiles[profileIndex];
  const [name, role] = nameRole.split(" - ");

  const intro = el("section", "persona-story-intro", `<span class="tag">Customer stories</span><h3>Every customer has a different reason to borrow</h3><p>Choose a character to see the need, concern and pitch angle that fits their situation.</p>`);
  body.appendChild(intro);

  const cast = el("div", "persona-cast", "");
  profiles.forEach((profile, index) => {
    const [profileName, profileRole] = profile[0].split(" - ");
    const selected = index === profileIndex;
    const card = el("button", "persona-character-card" + (selected ? " is-active" : ""));
    card.type = "button";
    card.setAttribute("aria-pressed", String(selected));
    card.innerHTML = `
      <span class="persona-figure persona-figure-${index}" aria-hidden="true"><i class="persona-hair"></i><i class="persona-face"></i><i class="persona-expression"></i><i class="persona-body"></i><i class="persona-arm persona-arm-left"></i><i class="persona-arm persona-arm-right"></i></span>
      <span class="persona-character-name">${profileName}</span><span class="persona-character-role">${profileRole}</span>
    `;
    card.addEventListener("click", () => { state.personaProfile[mod.id] = index; renderStageKeepScroll(); });
    cast.appendChild(card);
  });
  body.appendChild(cast);

  const detail = el("section", "persona-story-detail", `
    <div class="persona-detail-character persona-figure persona-figure-${profileIndex}" aria-hidden="true"><i class="persona-hair"></i><i class="persona-face"></i><i class="persona-expression"></i><i class="persona-body"></i><i class="persona-arm persona-arm-left"></i><i class="persona-arm persona-arm-right"></i></div>
    <div class="persona-detail-copy"><span class="persona-detail-label">Customer profile · ${role}</span><h3>${name}</h3><div class="persona-detail-grid"><div><span>Need</span><p>${need}</p></div><div><span>Pain point</span><p>${painPoint}</p></div><div><span>Pitch angle</span><p>${pitch}</p></div></div></div>
  `);
  body.appendChild(detail);

  body.appendChild(el("h3", "section-title", "Tailored pitch practice"));
  const practice = el("ol", "persona-practice");
  mod.intro[1].list.forEach((item, index) => practice.appendChild(el("li", null, `<span>${String(index + 1).padStart(2, "0")}</span><p>${item}</p>`)));
  body.appendChild(practice);

  body.appendChild(el("h3", "section-title", "Reading the customer's buying style"));
  body.appendChild(el("p", "lede", "Select a customer style to read its behavioral cue and the officer response that keeps the conversation productive."));
  const styleIndex = Math.min(state.buyingStyle[mod.id] || 0, mod.personas.length - 1);
  const activeStyle = mod.personas[styleIndex];
  const styles = el("div", "buying-style-cast");
  mod.personas.forEach((style, index) => {
    const selected = index === styleIndex;
    const card = el("button", "buying-style-card" + (selected ? " is-active" : ""));
    card.type = "button";
    card.setAttribute("aria-pressed", String(selected));
    card.innerHTML = `<span class="style-actor style-actor-${index}" aria-hidden="true"><i class="style-actor-head"></i><i class="style-actor-hair"></i><i class="style-actor-expression"></i><i class="style-actor-body"></i><i class="style-actor-gesture"></i></span><span>${style.h}</span>`;
    card.addEventListener("click", () => { state.buyingStyle[mod.id] = index; renderStageKeepScroll(); });
    styles.appendChild(card);
  });
  body.appendChild(styles);
  const styleDetail = el("aside", "buying-style-detail", `${icon(activeStyle.icon, "buying-style-icon")}<div><span class="buying-style-label">${activeStyle.h}</span><p class="buying-style-cue">${activeStyle.cue}</p><p class="buying-style-response">${activeStyle.p}</p></div>`);
  body.appendChild(styleDetail);
}

/* ----------------------------- Renderer: soft-skill scenes ----------------------------- */

function renderScenes(body, lv, mod) {
  const sceneIndex = Math.min(state.scenes[mod.id] || 0, mod.scenes.length - 1);
  const scene = mod.scenes[sceneIndex];
  const isLast = sceneIndex === mod.scenes.length - 1;
  const sceneLabel = `Scene ${sceneIndex + 1} of ${mod.scenes.length}${scene.phase ? ` · ${scene.phase}` : ""}`;

  const progress = el("div", "scene-progress", `<span>${sceneLabel}</span><div class="scene-progress-dots" aria-label="Scene progress">${mod.scenes.map((_, i) => `<i class="${i === sceneIndex ? "is-current" : i < sceneIndex ? "is-seen" : ""}"></i>`).join("")}</div>`);
  body.appendChild(progress);

  const card = el("section", `scene-card scene-${scene.visual}`);
  card.setAttribute("aria-label", `${scene.skill} learning scene`);
  card.innerHTML = `
    <div class="scene-art" aria-hidden="true">
      <div class="scene-halo"></div>
      <div class="scene-sound"><i></i><i></i><i></i><i></i><i></i></div>
      <div class="scene-person scene-person-customer"><span></span></div>
      <div class="scene-person scene-person-officer"><span></span></div>
      <div class="scene-bubble-art scene-bubble-customer"></div>
      <div class="scene-bubble-art scene-bubble-officer"></div>
      <p>${scene.skill}</p>
    </div>
    <div class="scene-copy">
      <span class="tag">Conversation skill</span>
      <h3>${scene.title}</h3>
      <p class="scene-principle">${scene.principle}</p>
      <div class="scene-dialogue">
        <div class="dialogue-line customer-line"><span>Customer</span><p>“${scene.customer}”</p></div>
        <div class="dialogue-line officer-line"><span>Officer</span><p>“${scene.officer}”</p></div>
      </div>
    </div>
  `;
  body.appendChild(card);

  const notes = el("div", "scene-notes");
  notes.innerHTML = `<div><span class="scene-note-label do">Do</span><p>${scene.do}</p></div><div><span class="scene-note-label avoid">Avoid</span><p>${scene.avoid}</p></div>`;
  body.appendChild(notes);

  const controls = el("div", "scene-controls");
  if (sceneIndex > 0) {
    const back = el("button", "btn btn-outline", "← Previous scene");
    back.addEventListener("click", () => { state.scenes[mod.id] = sceneIndex - 1; renderToc(); renderStageKeepScroll(); });
    controls.appendChild(back);
  }
  const next = el("button", "btn btn-gold", isLast ? `Next skill: ${lv.modules[state.module + 1].title} →` : "Next scene →");
  next.addEventListener("click", () => {
    if (isLast) {
      state.module += 1;
      renderToc(); renderStage();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    state.scenes[mod.id] = sceneIndex + 1;
    renderToc(); renderStageKeepScroll();
  });
  controls.appendChild(next);
  body.appendChild(controls);
}

function buildVisual(v) {
  return el("figure", "visual-panel", `<img src="${v.src}" alt="${v.alt || ""}"><figcaption>${v.alt || ""}</figcaption>`);
}

function renderScreensGrid(body, mod) {
  const revealed = state.screens[mod.id] || (state.screens[mod.id] = {});
  body.appendChild(el("p", "lede", "Tap any screen to see what the officer does on that step."));

  const grid = el("div", "screens-grid");
  mod.screens.forEach((sc, i) => {
    const isOpen = !!revealed[i];
    const card = el("div", "screen-card" + (isOpen ? " is-open" : ""));
    card.innerHTML = `
      <button class="screen-thumb" aria-label="Show details for step ${i + 1}: ${sc.title}">
        <span class="screen-badge">${i + 1}</span>
        <img src="${sc.src}" alt="${sc.title}">
      </button>
      <p class="screen-title">${sc.title}</p>
      ${isOpen ? `<div class="screen-reveal"><p class="reveal-text">${sc.desc}</p></div>` : ""}
    `;
    card.querySelector(".screen-thumb").addEventListener("click", () => {
      revealed[i] = !revealed[i];
      renderStageKeepScroll();
    });
    grid.appendChild(card);
  });
  body.appendChild(grid);
}

function buildTable(t) {
  const table = el("table", "doc-table");
  const thead = el("thead", null, `<tr>${t.head.map(h => `<th>${h}</th>`).join("")}</tr>`);
  const tbody = el("tbody");
  t.rows.forEach(r => tbody.appendChild(el("tr", null, r.map(c => `<td>${c}</td>`).join(""))));
  table.appendChild(thead); table.appendChild(tbody);
  return table;
}

/* ----------------------------- Renderer: calculator ----------------------------- */

function renderCalculator(body, lv, mod) {
  if (lv.id === "product-training") renderPartTwoVisual(body, mod);
  const wrap = el("div", "grid-2");

  const formCard = el("div", "card");
  formCard.innerHTML = `
    <div class="sim-row"><label>30-day average rate (Rs./g, 22K) <span class="sim-value" id="lblAvg">129500</span></label>
      <input type="number" id="inAvg" value="129500"></div>
    <div class="sim-row"><label>Previous day closing rate (Rs./g, 22K) <span class="sim-value" id="lblClose">129778</span></label>
      <input type="number" id="inClose" value="129778"></div>
    <div class="sim-row"><label>Approved LTV%</label>
      <select id="inLtv" style="width:100%;padding:8px;border:1px solid var(--rule);border-radius:3px;">
        <option value="0.50">50%</option><option value="0.72" selected>72%</option>
        <option value="0.73">73%</option><option value="0.78">78%</option>
        <option value="0.80">80%</option><option value="0.83">83%</option>
      </select></div>
    <div class="grid-2">
      <div class="sim-row"><label>22K net grams</label><input type="number" id="w22" value="1" step="0.01"></div>
      <div class="sim-row"><label>21K net grams</label><input type="number" id="w21" value="2" step="0.01"></div>
      <div class="sim-row"><label>20K net grams</label><input type="number" id="w20" value="3" step="0.01"></div>
      <div class="sim-row"><label>18K net grams</label><input type="number" id="w18" value="1" step="0.01"></div>
    </div>`;

  const resultCard = el("div", "card");
  resultCard.innerHTML = `
    <h4 style="margin-bottom:14px;font-size:14.5px;">${icon("calculator", "card-icon-inline")} Eligible amount</h4>
    <div class="stat-row" style="margin-bottom:8px;">
      <div class="stat"><span>Applicable rate</span><strong id="outRate">-</strong></div>
      <div class="stat"><span>22K eligible rate/g</span><strong id="outRate22">-</strong></div>
      <div class="stat"><span>Equivalent 22K weight</span><strong id="outEqW">-</strong></div>
    </div>
    <div class="stat" style="min-width:100%;background:var(--gold-soft);border-color:var(--gold);">
      <span>Total eligible amount</span><strong id="outTotal" style="font-size:26px;">-</strong>
    </div>
    <p class="lede" style="margin-top:14px;font-size:12.5px;">A typical sanctionable case for this ornament mix lands near Rs.${mod.example.toLocaleString("en-IN")}. Try adjusting the LTV% or weights to see how the eligible amount moves.</p>
    <div id="calcFeedback"></div>
    <button class="btn btn-primary" id="calcSubmit" style="margin-top:10px;">Save this example</button>
  `;

  wrap.appendChild(formCard); wrap.appendChild(resultCard);
  body.appendChild(wrap);

  function purityFactor(k) { return k / 22; }

  function compute() {
    const avg = parseFloat($("#inAvg", body).value) || 0;
    const close = parseFloat($("#inClose", body).value) || 0;
    const ltv = parseFloat($("#inLtv", body).value);
    const w22 = parseFloat($("#w22", body).value) || 0;
    const w21 = parseFloat($("#w21", body).value) || 0;
    const w20 = parseFloat($("#w20", body).value) || 0;
    const w18 = parseFloat($("#w18", body).value) || 0;

    const applicable = Math.min(avg, close);
    const rate22 = applicable * ltv;
    const eqWeight = w22 * purityFactor(22) + w21 * purityFactor(21) + w20 * purityFactor(20) + w18 * purityFactor(18);
    const total = eqWeight * rate22;

    $("#outRate", body).textContent = "Rs." + applicable.toLocaleString("en-IN", { maximumFractionDigits: 2 });
    $("#outRate22", body).textContent = "Rs." + rate22.toLocaleString("en-IN", { maximumFractionDigits: 2 });
    $("#outEqW", body).textContent = eqWeight.toFixed(2) + " g";
    $("#outTotal", body).textContent = "Rs." + Math.round(total).toLocaleString("en-IN");
    return total;
  }

  ["inAvg", "inClose", "inLtv", "w22", "w21", "w20", "w18"].forEach(id => {
    $("#" + id, body).addEventListener("input", compute);
  });
  compute();

  $("#calcSubmit", body).addEventListener("click", () => {
    const total = compute();
    const fb = $("#calcFeedback", body);
    fb.innerHTML = `<div class="score-banner pass">Saved - eligible amount of Rs.${Math.round(total).toLocaleString("en-IN")} for this configuration.</div>`;
    state.calc.submitted = true;
    renderToc(); renderRail();
  });
}

/* ----------------------------- Renderer: interactive loan journey ----------------------------- */

function renderLoanJourneyLab(body, lv, mod) {
  const journey = state.loanJourney[mod.id] || (state.loanJourney[mod.id] = { active: 0, seen: {} });
  const activeIndex = Math.min(journey.active || 0, mod.phases.length - 1);
  journey.active = activeIndex;
  journey.seen[activeIndex] = true;
  const phase = mod.phases[activeIndex];

  const intro = el("section", "loan-lab-intro", `
    <div><span class="loan-lab-eyebrow">Interactive journey map</span><h3>From market lead to post-disbursement support</h3><p>Select a stage to follow the customer, officer actions, decisions and communications through the loan lifecycle.</p></div>
    <div class="loan-lab-count"><strong>${Object.keys(journey.seen).length}</strong><span>/ ${mod.phases.length} stages explored</span></div>
  `);
  body.appendChild(intro);

  const nav = el("nav", "loan-stage-nav", "");
  nav.setAttribute("aria-label", "Loan journey stages");
  mod.phases.forEach((item, index) => {
    const selected = index === activeIndex;
    const seen = !!journey.seen[index];
    const button = el("button", "loan-stage-tab" + (selected ? " is-active" : "") + (seen ? " is-seen" : ""));
    button.type = "button";
    button.setAttribute("aria-current", selected ? "step" : "false");
    button.innerHTML = `<span class="loan-stage-number">${String(index + 1).padStart(2, "0")}</span>${icon(item.icon, "loan-stage-icon")}<span>${item.stage}</span>`;
    button.addEventListener("click", () => { journey.active = index; journey.seen[index] = true; renderToc(); renderRail(); renderStageKeepScroll(); });
    nav.appendChild(button);
  });
  body.appendChild(nav);

  const stage = el("section", `loan-stage loan-stage-${phase.visual}`);
  stage.innerHTML = `
    <div class="loan-stage-art" aria-hidden="true">
      <div class="loan-art-halo"></div><div class="loan-art-route"><i></i><i></i><i></i></div>
      <div class="loan-art-node loan-art-node-one">${icon(phase.icon, "loan-art-icon")}</div>
      <div class="loan-art-node loan-art-node-two">${icon("person", "loan-art-icon")}</div>
      <div class="loan-art-node loan-art-node-three">${icon("shield", "loan-art-icon")}</div>
      <span class="loan-art-stage">${phase.stage}</span><span class="loan-art-number">${String(activeIndex + 1).padStart(2, "0")}</span>
    </div>
    <div class="loan-stage-copy">
      <span class="loan-stage-kicker">Stage ${activeIndex + 1} · ${phase.stage}</span><h3>${phase.title}</h3><p class="loan-stage-summary">${phase.summary}</p>
      <div class="loan-stage-items">${phase.items.map((item, index) => `<div><span>${String(index + 1).padStart(2, "0")}</span><p>${item}</p></div>`).join("")}</div>
    </div>
  `;
  body.appendChild(stage);

  if (phase.decisions) {
    body.appendChild(el("h3", "section-title", "Eligibility decision"));
    const decisions = el("div", "loan-decision-grid");
    phase.decisions.forEach((decision, index) => decisions.appendChild(el("div", `loan-decision loan-decision-${index}`, `<span>${decision.label}</span><h4>${decision.result}</h4><details><summary>View customer communication</summary><p>${decision.body}</p></details>`)));
    body.appendChild(decisions);
  }

  if (phase.rules) {
    body.appendChild(el("h3", "section-title", "Appraisal rules"));
    const rules = el("div", "loan-rule-row");
    phase.rules.forEach((rule, index) => rules.appendChild(el("div", "loan-rule", `<span>${String(index + 1).padStart(2, "0")}</span><h4>${rule.label}</h4><p>${rule.body}</p>`)));
    body.appendChild(rules);
  }

  if (phase.messages) {
    body.appendChild(el("h3", "section-title", "Customer communication"));
    const messages = el("div", "loan-message-grid");
    phase.messages.forEach(message => messages.appendChild(el("details", "loan-message", `<summary>${icon("chat", "loan-message-icon")}<span>${message.label}</span><b>Open</b></summary><p>${message.body}</p>`)));
    body.appendChild(messages);
  }

  if (phase.documents) {
    body.appendChild(el("h3", "section-title", "Documents in this stage"));
    const documents = el("div", "loan-document-row");
    phase.documents.forEach((document, index) => {
      if (typeof document === "string") {
        documents.appendChild(el("span", "", `${icon(index === 0 ? "document" : "shield", "loan-document-icon")}${document}`));
        return;
      }
      documents.appendChild(el("details", "loan-document-card", `
        <summary>
          ${icon(index === 0 ? "document" : "shield", "loan-document-icon")}
          <span><strong>${document.title}</strong><small>${document.description}</small></span>
          <b>View</b>
        </summary>
        <div class="loan-document-viewer">
          <object data="${document.file}" type="application/pdf" aria-label="${document.title}">
            <p>Preview is unavailable. <a href="${document.file}" target="_blank" rel="noopener">Open ${document.title}</a>.</p>
          </object>
          <a class="loan-document-open" href="${document.file}" target="_blank" rel="noopener">Open in new tab ↗</a>
        </div>
      `));
    });
    body.appendChild(documents);
  }

  const controls = el("div", "loan-stage-controls");
  if (activeIndex > 0) {
    const previous = el("button", "btn btn-outline", "← Previous stage");
    previous.addEventListener("click", () => { journey.active = activeIndex - 1; journey.seen[activeIndex - 1] = true; renderToc(); renderRail(); renderStageKeepScroll(); });
    controls.appendChild(previous);
  }
  if (activeIndex < mod.phases.length - 1) {
    const next = el("button", "btn btn-gold", "Next stage →");
    next.addEventListener("click", () => { journey.active = activeIndex + 1; journey.seen[activeIndex + 1] = true; renderToc(); renderRail(); renderStageKeepScroll(); });
    controls.appendChild(next);
  }
  body.appendChild(controls);

  if (Object.keys(journey.seen).length >= mod.phases.length) body.appendChild(el("div", "score-banner pass", `All ${mod.phases.length} loan-journey stages explored.`));
}

/* ----------------------------- Renderer: journey (visual, replaces sequence quiz) ----------------------------- */

function renderJourney(body, lv, mod) {
  if (mod.visual) body.appendChild(buildVisual(mod.visual));

  const opened = state.journey[mod.id] || (state.journey[mod.id] = {});
  const track = el("div", "journey-track");

  mod.steps.forEach((st, i) => {
    const isOpen = !!opened[i];
    const node = el("div", "journey-node" + (isOpen ? " is-open" : ""));
    node.innerHTML = `
      <div class="journey-line"></div>
      <button class="journey-dot" aria-label="Toggle checkpoint ${i + 1}">${icon(st.icon, "journey-dot-icon")}<span class="journey-n">${String(i + 1).padStart(2, "0")}</span></button>
      <div class="journey-card">
        <p class="journey-label">${st.label}</p>
        <p class="journey-hint">${st.hint}</p>
      </div>`;
    node.querySelector(".journey-dot").addEventListener("click", () => {
      opened[i] = !opened[i];
      renderToc(); renderRail(); renderStageKeepScroll();
    });
    track.appendChild(node);
  });
  body.appendChild(track);

  const doneCount = Object.keys(opened).length;
  if (doneCount >= mod.steps.length) {
    body.appendChild(el("div", "score-banner pass", `All ${mod.steps.length} checkpoints reviewed - that's the full lifecycle from lead to release.`));
  } else {
    body.appendChild(el("p", "lede", `${doneCount} / ${mod.steps.length} checkpoints opened.`));
  }
}

/* ----------------------------- Renderer: animated role-play scenes ----------------------------- */

function renderRoleplayScenes(body, lv, mod) {
  const sceneIndex = Math.min(state.roleplayScene[mod.id] || 0, mod.scenarios.length - 1);
  const scenario = mod.scenarios[sceneIndex];
  const frame = (mod.video && mod.video.frames || [])[sceneIndex];
  const isLast = sceneIndex === mod.scenarios.length - 1;
  const emotions = ["Worried about gold safety", "Anxious about repayment", "Sceptical about value", "Unsure about documentation"];

  body.appendChild(el("section", "roleplay-intro", `<div><span class="tag">${mod.video.title}</span><h3>Read the emotion. Then choose the response.</h3><p>${mod.video.caption}</p></div><div class="roleplay-progress" aria-label="Role-play progress">${mod.scenarios.map((_, index) => `<i class="${index === sceneIndex ? "is-current" : index < sceneIndex ? "is-seen" : ""}"></i>`).join("")}</div>`));

  const stage = el("section", `roleplay-animated-stage roleplay-stage-${sceneIndex}`);
  stage.innerHTML = `
    <div class="roleplay-art" aria-hidden="true">
      <div class="roleplay-light"></div>
      <div class="rp-emotion-chip">${emotions[sceneIndex]}</div>
      <div class="rp-actor rp-customer rp-customer-${sceneIndex}"><i class="rp-hair"></i><i class="rp-head"></i><i class="rp-expression"></i><i class="rp-torso"></i><i class="rp-arm rp-arm-left"></i><i class="rp-arm rp-arm-right"></i><i class="rp-prop"></i></div>
      <div class="rp-actor rp-officer"><i class="rp-hair"></i><i class="rp-head"></i><i class="rp-expression"></i><i class="rp-torso"></i><i class="rp-arm rp-arm-left"></i><i class="rp-arm rp-arm-right"></i></div>
      <div class="rp-chat-bubble rp-chat-customer"></div><div class="rp-chat-bubble rp-chat-officer"></div>
      <span class="roleplay-scene-number">${String(sceneIndex + 1).padStart(2, "0")}</span>
    </div>
    <div class="roleplay-copy">
      <div class="roleplay-copy-head"><span class="persona-badge">${icon(scenario.icon, "badge-icon")}${scenario.persona} customer</span>${frame ? `<figure class="roleplay-reference"><img src="${frame.src}" alt="${frame.label}"><figcaption>${frame.label}</figcaption></figure>` : ""}</div>
      <p class="roleplay-customer-line">${scenario.line}</p>
      <div class="roleplay-guidance"><span>What a certified officer does</span><p>${scenario.response}</p></div>
      <div class="roleplay-avoid"><span>What to avoid</span><p>${scenario.avoid}</p></div>
    </div>
  `;
  body.appendChild(stage);

  const controls = el("div", "roleplay-controls");
  if (sceneIndex > 0) {
    const previous = el("button", "btn btn-outline", "← Previous scenario");
    previous.addEventListener("click", () => { state.roleplayScene[mod.id] = sceneIndex - 1; renderToc(); renderStageKeepScroll(); });
    controls.appendChild(previous);
  }
  const next = el("button", "btn btn-gold", isLast ? `Next skill: ${lv.modules[state.module + 1].title} →` : "Next scenario →");
  next.addEventListener("click", () => {
    if (isLast) {
      state.module += 1;
      renderToc(); renderStage();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    state.roleplayScene[mod.id] = sceneIndex + 1;
    renderToc(); renderStageKeepScroll();
  });
  controls.appendChild(next);
  body.appendChild(controls);
}

/* ----------------------------- Renderer: playbook (visual, replaces scenario quiz) ----------------------------- */

function renderPlaybook(body, lv, mod) {
  const revealed = state.playbook[mod.id] || (state.playbook[mod.id] = {});

  if (mod.video) {
    const frames = mod.video.frames || [];
    const frameIndex = Math.min(state.video[mod.id] || 0, Math.max(frames.length - 1, 0));
    const frame = frames[frameIndex] || {};
    const videoCard = el("div", "training-video");
    videoCard.innerHTML = `
      <div class="video-copy">
        <span class="tag">${mod.video.title}</span>
        <p>${mod.video.caption}</p>
      </div>
      <div class="video-stage">
        <img src="${frame.src}" alt="${frame.label || mod.video.title}">
      </div>
      <div class="video-controls">
        <p>${frameIndex + 1} / ${frames.length} - ${frame.label || ""}</p>
        <button class="btn btn-gold video-next">${frameIndex >= frames.length - 1 ? "Replay" : "Next"}</button>
      </div>
    `;
    videoCard.querySelector(".video-next").addEventListener("click", () => {
      state.video[mod.id] = frameIndex >= frames.length - 1 ? 0 : frameIndex + 1;
      renderStageKeepScroll();
    });
    body.appendChild(videoCard);
  }

  mod.scenarios.forEach((sc, i) => {
    const isOpen = !!revealed[i];
    const card = el("div", "scenario-card" + (isOpen ? " is-open" : ""));
    card.innerHTML = `
      <span class="persona-badge">${icon(sc.icon, "badge-icon")}${sc.persona} customer</span>
      <p class="scenario-line">${sc.line}</p>
      ${isOpen ? `
        <div class="reveal-block">
          <p class="reveal-label good">What a certified officer does</p>
          <p class="reveal-text">${sc.response}</p>
          <p class="reveal-label bad">What to avoid</p>
          <p class="reveal-text">${sc.avoid}</p>
        </div>` : `<button class="btn btn-outline reveal-btn">Show the response</button>`}
    `;
    if (!isOpen) {
      card.querySelector(".reveal-btn").addEventListener("click", () => {
        revealed[i] = true;
        renderToc(); renderRail(); renderStageKeepScroll();
      });
    }
    body.appendChild(card);
  });

  const doneCount = Object.keys(revealed).length;
  if (doneCount >= mod.scenarios.length) {
    body.appendChild(el("div", "score-banner pass", `All ${mod.scenarios.length} scenarios reviewed.`));
  }
}

/* ----------------------------- Renderer: checklist ----------------------------- */

function renderChecklist(body, lv, mod) {
  const c = state.checklist[mod.id] || (state.checklist[mod.id] = {});
  mod.groups.forEach(g => {
    body.appendChild(el("h3", "section-title checklist-cat-title", `${icon(g.icon, "section-icon")}${g.cat}`));
    g.items.forEach((item, i) => {
      const key = g.cat + "|" + i;
      const row = el("div", "check-item");
      row.innerHTML = `<input type="checkbox" id="ck-${key}" ${c[key] ? "checked" : ""}><label for="ck-${key}">${item}</label>`;
      row.querySelector("input").addEventListener("change", (e) => {
        c[key] = e.target.checked;
        renderToc(); renderRail();
        updateChecklistBanner(body, mod, c);
      });
      body.appendChild(row);
    });
  });
  const banner = el("div", null);
  banner.id = "checklistBanner";
  body.appendChild(banner);
  updateChecklistBanner(body, mod, c);
}

function updateChecklistBanner(body, mod, c) {
  const total = mod.groups.reduce((n, g) => n + g.items.length, 0);
  const done = Object.values(c).filter(Boolean).length;
  const b = $("#checklistBanner", body);
  if (!b) return;
  const pct = Math.round((done / total) * 100);
  b.innerHTML = `<div class="progress-mini"><span style="width:${pct}%;"></span></div><p style="margin-top:8px;font-size:12.5px;color:var(--ink-soft);">${done} / ${total} checked (${pct}%)</p>`;
}

/* ----------------------------- Renderer: simulator ----------------------------- */

function renderSimulator(body, lv, mod) {
  if (mod.visual) body.appendChild(buildVisual(mod.visual));

  const card = el("div", "card");
  card.innerHTML = `
    <div class="sim-row"><label>Qualified leads per day <span class="sim-value" id="simLeadsVal">6</span></label>
      <input type="range" id="simLeads" min="1" max="15" value="6"></div>
    <div class="sim-row"><label>Conversion rate <span class="sim-value" id="simConvVal">25%</span></label>
      <input type="range" id="simConv" min="5" max="60" value="25"></div>
    <div class="sim-row"><label>Average ticket size <span class="sim-value" id="simTicketVal">Rs.1,20,000</span></label>
      <input type="range" id="simTicket" min="20000" max="500000" step="5000" value="120000"></div>
    <div class="sim-output">
      <div class="stat"><span>Monthly qualified leads</span><strong id="simOutLeads">-</strong></div>
      <div class="stat"><span>Loans disbursed / month</span><strong id="simOutLoans">-</strong></div>
      <div class="stat"><span>Monthly disbursement</span><strong id="simOutAmt">-</strong></div>
      <div class="stat"><span>Illustrative incentive tier</span><strong id="simOutTier">-</strong></div>
    </div>
    <p class="lede" style="margin-top:14px;font-size:12px;">Working month assumed at 26 field days, in line with the daily 9:30 AM / 9-hour field-presence standard. Figures are illustrative for practice, not an actual payout schedule.</p>
  `;
  body.appendChild(card);

  function compute() {
    const leads = +$("#simLeads", body).value;
    const conv = +$("#simConv", body).value;
    const ticket = +$("#simTicket", body).value;
    $("#simLeadsVal", body).textContent = leads;
    $("#simConvVal", body).textContent = conv + "%";
    $("#simTicketVal", body).textContent = "Rs." + (+ticket).toLocaleString("en-IN");

    const monthlyLeads = leads * 26;
    const loans = Math.round(monthlyLeads * (conv / 100));
    const amount = loans * ticket;
    let tier = "Base";
    if (amount >= 4000000) tier = "Tier 3 - top band";
    else if (amount >= 1500000) tier = "Tier 2 - mid band";

    $("#simOutLeads", body).textContent = monthlyLeads;
    $("#simOutLoans", body).textContent = loans;
    $("#simOutAmt", body).textContent = "Rs." + amount.toLocaleString("en-IN");
    $("#simOutTier", body).textContent = tier;
    state.simTouched = true;
  }
  ["simLeads", "simConv", "simTicket"].forEach(id => $("#" + id, body).addEventListener("input", () => { compute(); renderToc(); renderRail(); }));
  compute();
}

/* ----------------------------- Renderer: certificate (completion record) ----------------------------- */

function renderCertificate(body) {
  const totalModules = LEVELS.reduce((n, lv) => n + lv.modules.length, 0);
  const doneModules = LEVELS.reduce((n, lv) => n + lv.modules.filter(m => moduleDone(lv, m)).length, 0);
  const completionPct = Math.round((doneModules / totalModules) * 100);

  const ckMod = LEVELS[2].modules.find(m => m.type === "checklist");
  const ckState = state.checklist[ckMod.id] || {};
  const ckTotal = ckMod.groups.reduce((n, g) => n + g.items.length, 0);
  const ckDone = Object.values(ckState).filter(Boolean).length;

  const baseline = Object.keys(state.survey).length
    ? (Object.values(state.survey).reduce((a, b) => a + b, 0) / Object.keys(state.survey).length)
    : null;

  const complete = completionPct >= 100;

  const summaryCard = el("div", "card");
  summaryCard.style.marginBottom = "20px";
  summaryCard.innerHTML = `
    <h4 style="margin-bottom:14px;font-size:14.5px;">${icon("trending", "card-icon-inline")} Progress summary</h4>
    <div class="stat-row">
      <div class="stat"><span>Starting confidence</span><strong>${baseline ? baseline.toFixed(1) + " / 5" : "-"}</strong></div>
      <div class="stat"><span>Observation checklist</span><strong>${ckTotal ? ckDone + " / " + ckTotal : "-"}</strong></div>
      <div class="stat" style="background:var(--gold-soft);border-color:var(--gold);"><span>Programme completion</span><strong>${completionPct}%</strong></div>
    </div>
  `;
  body.appendChild(summaryCard);

  const nameRow = el("div", "card");
  nameRow.style.marginBottom = "20px";
  nameRow.innerHTML = `<label style="font-weight:600;font-size:13.5px;">Officer name for the record</label>
    <input id="certName" type="text" placeholder="Enter full name" value="${state.learnerName}" style="display:block;width:100%;margin-top:8px;padding:10px;border:1px solid var(--rule);border-radius:3px;font-family:var(--body);">`;
  body.appendChild(nameRow);
  $("#certName", nameRow).addEventListener("input", (e) => {
    state.learnerName = e.target.value;
    $("#certDisplayName", body).textContent = e.target.value || "____________________";
    renderToc(); renderRail();
  });

  const cert = el("div", "certificate");
  cert.innerHTML = `
    <p class="cert-eyebrow">Manipal Fintech - Axis Bank Co-Lending Programme</p>
    <h3>Certificate of Completion</h3>
    <p style="color:var(--ink-soft);font-size:13px;">This certifies that</p>
    <p class="cert-name" id="certDisplayName">${state.learnerName || "____________________"}</p>
    <p style="color:var(--ink-soft);font-size:13px;max-width:440px;margin:0 auto;">has worked through the Gold Co-Lending Training programme, reaching <strong>${completionPct}%</strong> completion.</p>
    <div class="cert-seal">${complete ? "COMPLETE" : "IN PROGRESS"}<br>${completionPct}%</div>
    <p style="font-family:var(--mono);font-size:11px;color:var(--ink-soft);">Issued ${new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</p>
  `;
  body.appendChild(cert);

  const printBtn = el("button", "btn btn-gold", "Print certificate");
  printBtn.style.marginTop = "18px";
  printBtn.addEventListener("click", () => window.print());
  body.appendChild(printBtn);

  if (!complete) {
    body.appendChild(el("div", "callout", "Some modules are still open - work through the remaining checkpoints, then come back to finish your record."));
  } else {
    body.appendChild(el("div", "callout seal", "Every module has been worked through. This record is ready to be signed off by a branch trainer."));
  }
}

/* ----------------------------- Init ----------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  renderAll();
});



