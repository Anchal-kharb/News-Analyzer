// Realistic sample news dataset for News Analyzer.
// Each article includes AI-generated structured fields that the UI renders.
// `related` references other article ids used by the Knowledge Graph.

export const NEWS = [
  {
    id: 'n01',
    headline: 'India approves inclusion of six classical languages in Eighth Schedule push',
    newspaper: 'the-hindu',
    publishedDate: '2026-11-24',
    category: 'national',
    readTime: 4,
    url: 'https://www.thehindu.example/news/national/classical-languages-eighth-schedule',
    summary:
      'The Union Cabinet approved the inclusion of Marathi, Pali, Prakrit, Assamese, Bengali and Odia as classical languages, expanding the list from six to twelve. The decision grants these languages enhanced institutional support for preservation, research and translation through the Central Institute of Indian Languages.',
    importance:
      'Strengthens India\'s linguistic heritage policy and is a recurring Prelims fact on the Eighth Schedule (currently 22 languages) and the criteria for classical status.',
    facts: [
      'Six new languages granted classical status, taking the total to twelve.',
      'Classical language criteria: high antiquity of early texts (over 1,500–2,000 years), a distinct literary tradition, and a body of ancient text/epigraphy.',
      'The Eighth Schedule currently lists 22 languages; classical status is separate from Schedule inclusion.',
      'Tamil was the first (2004), followed by Sanskrit, Kannada, Telugu, Malayalam and Odia.',
    ],
    keyPoints: [
      'Distinction between Eighth Schedule languages and "Classical Language" status.',
      'Classical languages receive: two major international awards, a Chair in a Central University, and a Centre of Excellence for Studies.',
      'Implemented through the Ministry of Culture; Sahitya Akademi supports literary preservation.',
      'Likely Prelims MCQ angle: number of classical languages and the awarding body.',
    ],
    references: [
      { type: 'Constitutional Article', label: 'Article 344 & 351 — Eighth Schedule' },
      { type: 'Body', label: 'Central Institute of Indian Languages (CIIL), Mysuru' },
      { type: 'Ministry', label: 'Ministry of Culture' },
      { type: 'Scheme', label: 'Scheme for Development of Sanskrit & Other Classical Languages' },
    ],
    related: ['n06', 'n09'],
    tags: ['Constitution', 'Cultural Heritage', 'Language Policy', 'Ministry of Culture'],
    examInsights: {
      prelims: [
        'Number of languages in the Eighth Schedule: 22.',
        'Number of Classical Languages after this approval: 12.',
        'Tamil was the first to be declared classical (2004).',
        'Decision-making body for classical status: Ministry of Culture on the recommendation of the Linguistic Experts Committee.',
      ],
      mains:
        'Discuss the constitutional and institutional framework for the protection of languages in India. How does "classical language" status complement the Eighth Schedule, and what are its limitations in preserving living languages?',
      staticGk: [
        'Article 343: Official language of the Union (Hindi, Devanagari).',
        'Article 351: Duty of the Union to promote Hindi.',
        'Mandali Commission (2003) recommendations on languages.',
      ],
      definitions: [
        { term: 'Classical Language', meaning: 'A language with high antiquity and a rich, distinct literary tradition recognised by the Government of India.' },
        { term: 'Eighth Schedule', meaning: 'Part of the Constitution listing 22 languages recognised for official communication and representation in the Official Languages Commission.' },
      ],
      mcqs: [
        {
          q: 'Which was the first language to be accorded Classical Language status by the Government of India?',
          options: ['Sanskrit', 'Tamil', 'Kannada', 'Telugu'],
          answer: 1,
          explanation: 'Tamil was declared a Classical Language in 2004, the first to receive this status.',
        },
        {
          q: 'How many languages are currently listed in the Eighth Schedule of the Indian Constitution?',
          options: ['18', '20', '22', '24'],
          answer: 2,
          explanation: 'The Eighth Schedule lists 22 languages, with the last additions made via the 92nd Amendment Act, 2003.',
        },
      ],
      descriptive: [
        'Evaluate the role of the Eighth Schedule in preserving India\'s linguistic diversity. Suggest measures to extend similar protection to endangered tribal languages.',
        'Critically examine the criteria and implications of granting "Classical Language" status in India.',
      ],
    },
  },
  {
    id: 'n02',
    headline: 'RBI keeps repo rate unchanged at 6.5% as food inflation moderates',
    newspaper: 'business-standard',
    publishedDate: '2026-11-21',
    category: 'economy',
    readTime: 5,
    url: 'https://www.business-standard.example/economy/rbi-repo-rate',
    summary:
      'The Monetary Policy Committee retained the repo rate at 6.5% for the sixth consecutive meeting while lowering its CPI inflation projection for Q3 on easing vegetable prices. The stance of "withdrawal of accommodation" was maintained.',
    importance:
      'A high-frequency Prelims and Mains topic — tests understanding of the MPC framework, repo transmission, and inflation targeting under the flexible inflation targeting regime.',
    facts: [
      'Repo rate: 6.5%; reverse repo: 3.35% (unchanged).',
      'CPI inflation projection revised down to 4.5% for FY27 from 4.7%.',
      'Real GDP growth projection retained at 6.8%.',
      'MPC is a six-member committee with three RBI nominees and three external members; Governor has a casting vote in case of a tie.',
    ],
    keyPoints: [
      'Flexible Inflation Targeting (FIT) band: 4% ± 2% (i.e., 2%–6%).',
      'Repo rate is the rate at which RBI lends to commercial banks against securities.',
      'Stance of "withdrawal of accommodation" signals continued tightening bias.',
      'Food inflation (especially vegetables) is the dominant driver of CPI in India.',
    ],
    references: [
      { type: 'Act', label: 'RBI Act, 1934 (Section 45ZA–ZZF) — MPC framework' },
      { type: 'Body', label: 'Reserve Bank of India' },
      { type: 'Report', label: 'Monetary Policy Report (MPR)' },
      { type: 'Index', label: 'Consumer Price Index (CPI) — NSO' },
    ],
    related: ['n05', 'n08'],
    tags: ['Monetary Policy', 'RBI', 'Inflation', 'Repo Rate', 'MPC', 'Banking'],
    examInsights: {
      prelims: [
        'Current repo rate: 6.5%.',
        'MPC constituted under the RBI Act (amended 2016); first meeting in October 2016.',
        'Inflation target set jointly by Centre + RBI every 5 years.',
        'MPC has 6 members; quorum is 4; Governor has casting vote.',
      ],
      mains:
        'Examine the effectiveness of the flexible inflation targeting framework in India. To what extent has the Monetary Policy Committee succeeded in anchoring inflation expectations while supporting growth?',
      staticGk: [
        'Repo, reverse repo, MSF, bank rate — definitions and current rates.',
        'CPI vs WPI: basket composition and base year (CPI 2012, WPI 2011-12).',
        'Inflation targeting agreement (2015) between Government and RBI.',
      ],
      definitions: [
        { term: 'Repo Rate', meaning: 'The rate at which the RBI lends short-term liquidity to banks against collateral of government securities.' },
        { term: 'MSF', meaning: 'Marginal Standing Facility — banks borrow overnight from RBI against securities, 0.25% above repo.' },
        { term: 'CPI', meaning: 'Consumer Price Index measures the average change in prices of a basket of goods and services consumed by households.' },
      ],
      mcqs: [
        {
          q: 'Under the flexible inflation targeting framework, the inflation target for India is:',
          options: ['3% ± 1%', '4% ± 2%', '5% ± 2%', '4% ± 1%'],
          answer: 1,
          explanation: 'The statutory target is 4% with a tolerance band of ±2% (i.e., 2%–6%).',
        },
        {
          q: 'The Monetary Policy Committee was constituted under which Act?',
          options: ['Banking Regulation Act, 1949', 'RBI Act, 1934', 'FEMA, 1999', 'Negotiable Instruments Act, 1881'],
          answer: 1,
          explanation: 'The MPC was inserted into the RBI Act, 1934 via the 2016 amendment.',
        },
      ],
      descriptive: [
        'Critically assess the role of the Monetary Policy Committee in maintaining price stability in India.',
        'Explain the transmission mechanism of monetary policy in India and the constraints that weaken it.',
      ],
    },
  },
  {
    id: 'n03',
    headline: 'India hosts G20 Summit working session on AI governance framework',
    newspaper: 'indian-express',
    publishedDate: '2026-11-19',
    category: 'international',
    readTime: 6,
    url: 'https://indianexpress.example/news/world/g20-ai-governance',
    summary:
      'The G20 working session on AI governance, hosted by India, proposed a risk-tiered regulatory framework distinguishing high-impact general-purpose AI systems from narrow applications. Members agreed on principles for transparency, accountability and cross-border data flows.',
    importance:
      'AI governance is a fast-emerging Prelims-adjacent theme and a high-probability Mains question on ethics of emerging technologies and India\'s global positioning.',
    facts: [
      'Risk-tiered approach: minimal / limited / high / unacceptable risk categories.',
      'India pushed for "democratic access" to AI compute through a Global AI Partnership.',
      'Outcome document: New Delhi AI Principles on Transparency and Accountability.',
      'G20 members represent ~85% of global GDP and ~75% of global trade.',
    ],
    keyPoints: [
      'AI governance intersects with data protection (DPDP Act, 2023), cybersecurity and labour policy.',
      'India is a founding member of the Global Partnership on AI (GPAI).',
      'EU AI Act (2024) is the world\'s first comprehensive AI law — reference framework.',
      'G20 operates by consensus; declarations are politically, not legally, binding.',
    ],
    references: [
      { type: 'Act', label: 'Digital Personal Data Protection Act, 2023' },
      { type: 'Body', label: 'Global Partnership on AI (GPAI)' },
      { type: 'Body', label: 'G20' },
      { type: 'Report', label: 'NITI Aayog — Responsible AI for All' },
    ],
    related: ['n04', 'n07'],
    tags: ['Artificial Intelligence', 'G20', 'Governance', 'Digital India', 'Data Protection'],
    examInsights: {
      prelims: [
        'G20 established in 1999; India hosted the presidency in 2023.',
        'GPAI founded in 2020; India is a founding member.',
        'DPDP Act, 2023 regulates personal data processing in India.',
        'No binding treaty on global AI exists yet.',
      ],
      mains:
        'Discuss the need for a global AI governance framework. How can India balance innovation, ethics, and sovereignty in regulating Artificial Intelligence?',
      staticGk: [
        'Difference between narrow AI, general AI and super AI.',
        'Fundamental Duties (Article 51A) and DPSP relevance to technology ethics.',
        'Constitutional right to privacy — Puttaswamy judgment (2017).',
      ],
      definitions: [
        { term: 'General-purpose AI', meaning: 'AI systems capable of performing a wide range of tasks not specified at design, e.g., large language models.' },
        { term: 'Data Fiduciary', meaning: 'Under the DPDP Act, an entity that determines the purpose and means of processing personal data.' },
      ],
      mcqs: [
        {
          q: 'Which of the following is the world\'s first comprehensive legal framework for AI?',
          options: ['EU AI Act', 'US AI Bill', 'India AI Policy', 'China AI Law'],
          answer: 0,
          explanation: 'The EU AI Act, adopted in 2024, is the world\'s first comprehensive legal framework regulating AI by risk tier.',
        },
        {
          q: 'India was a founding member of which AI-related multilateral body?',
          options: ['OECD AI Council', 'Global Partnership on AI (GPAI)', 'UN AI Convention', 'WTO AI Group'],
          answer: 1,
          explanation: 'GPAI was founded in 2020 with India as a founding member.',
        },
      ],
      descriptive: [
        'Critically evaluate India\'s approach to AI regulation in the light of the Digital Personal Data Protection Act, 2023.',
        'Examine the ethical, economic and geopolitical dimensions of global AI governance.',
      ],
    },
  },
  {
    id: 'n04',
    headline: 'ISRO successfully tests reusable launch vehicle pod for low-cost access to space',
    newspaper: 'the-hindu',
    publishedDate: '2026-11-16',
    category: 'science-tech',
    readTime: 5,
    url: 'https://www.thehindu.example/sci-tech/space/isro-rlv-test',
    summary:
      'ISRO completed the autonomous landing experiment of its Reusable Launch Vehicle (RLV-TD) pod, validating navigation and landing systems for a future orbital reusable launcher. The programme aims to cut launch costs by up to 80%.',
    importance:
      'A standard Prelims Science & Tech fixture — tests factual recall of missions and an understanding of India\'s space economics.',
    facts: [
      'RLV-TD programme: technology demonstrator for a Two-Stage-to-Orbit (TSTO) reusable vehicle.',
      'First hypersonic flight experiment (HEX) in 2016; landing experiment (RLV-LEX) in 2023 & 2024.',
      'Target launch cost reduction: up to 80% versus expendable rockets.',
      'Built at Vikram Sarabhai Space Centre (VSSC), Thiruvananthapuram.',
    ],
    keyPoints: [
      'Reusable launchers reduce space-debris and per-kg-to-orbit cost.',
      'India\'s space sector opened to private players via IN-SPACe (2020) and Space Policy 2023.',
      'Named after RLV after the Sanskrit tradition (Pushpak — the mythic flying chariot).',
      'Aligns with global trend: SpaceX Falcon 9 reuse, Starship.',
    ],
    references: [
      { type: 'Body', label: 'ISRO / VSSC' },
      { type: 'Body', label: 'IN-SPACe (Indian National Space Promotion and Authorisation Centre)' },
      { type: 'Policy', label: 'Indian Space Policy, 2023' },
    ],
    related: ['n03', 'n11'],
    tags: ['ISRO', 'Space Mission', 'Science & Technology', 'IN-SPACe'],
    examInsights: {
      prelims: [
        'RLV-TD first flew in 2016 (HEX mission).',
        'ISRO founded in 1969; headquartered in Bengaluru.',
        'IN-SPACe created in 2020 as an autonomous nodal agency.',
        'Indian Space Policy released in 2023.',
      ],
      mains:
        'Discuss the significance of reusable launch vehicle technology for India\'s space programme. How does private sector participation under the Space Policy 2023 reshape the sector?',
      staticGk: [
        'Major ISRO missions: Chandrayaan-3, Aditya-L1, Gaganyaan (crewed), NISAR (NASA-ISRO).',
        'Space launch vehicles: PSLV, GSLV, LVM3, SSLV.',
        'Difference between geostationary and polar orbits.',
      ],
      definitions: [
        { term: 'Reusable Launch Vehicle', meaning: 'A launch system designed to be recovered and reused, reducing cost and debris.' },
        { term: 'IN-SPACe', meaning: 'Autonomous agency under DOS authorising and regulating private space activities in India.' },
      ],
      mcqs: [
        {
          q: 'The RLV-TD programme of ISRO is aimed at demonstrating which technology?',
          options: ['Cryogenic propulsion', 'Reusable launch capability', 'Crewed spaceflight', 'Interplanetary travel'],
          answer: 1,
          explanation: 'RLV-TD demonstrates reusable launch and autonomous landing for a future Two-Stage-to-Orbit vehicle.',
        },
        {
          q: 'IN-SPACe, the nodal agency for private space sector, was established in the year:',
          options: ['2018', '2020', '2022', '2023'],
          answer: 1,
          explanation: 'IN-SPACe was established in 2020 as an autonomous body under the Department of Space.',
        },
      ],
      descriptive: [
        'Assess the role of private sector participation in India\'s space programme with reference to the Space Policy 2023.',
        'Explain how reusable launch vehicle technology contributes to sustainable and affordable space access.',
      ],
    },
  },
  {
    id: 'n05',
    headline: 'GST Council trims slabs to three, merges 12% and 18% into 15%',
    newspaper: 'live-mint',
    publishedDate: '2026-11-14',
    category: 'economy',
    readTime: 6,
    url: 'https://livemint.example/economy/gst-slab-rationalisation',
    summary:
      'The GST Council recommended merging the 12% and 18% slabs into a single 15% rate, retaining the 5% and 28% slabs. The move is part of broader rate rationalisation aimed at revenue neutrality and simplification of the indirect tax structure.',
    importance:
      'A classic Mains economy question on indirect tax reform and a likely Prelims fact on GST architecture.',
    facts: [
      'Earlier slabs: 0%, 5%, 12%, 18%, 28%.',
      'Proposed slabs: 0%, 5%, 15%, 28%.',
      'GST Council is a constitutional body under Article 279A.',
      'Decisions need a 3/4th majority; Centre has 1/3rd vote, states collectively 2/3rd.',
    ],
    keyPoints: [
      'Goods and Services Tax came into force on 1 July 2017 via 101st Constitutional Amendment.',
      'GST Council chaired by Union Finance Minister; Vice-Chair elected by members.',
      'Compensation cess to states ended in June 2022.',
      'Simplification reduces litigation and classification disputes.',
    ],
    references: [
      { type: 'Constitutional Article', label: 'Article 279A — GST Council' },
      { type: 'Act', label: 'Central Goods and Services Tax (CGST) Act, 2017' },
      { type: 'Body', label: 'GST Council Secretariat' },
    ],
    related: ['n02', 'n08'],
    tags: ['GST Council', 'Indirect Tax', 'Constitution', 'Tax Reform'],
    examInsights: {
      prelims: [
        'GST implemented via 101st Constitutional Amendment Act, 2016.',
        'GST Council is a constitutional body (Article 279A).',
        'Voting: Centre 1/3rd, States 2/3rd; effective decision needs 75%.',
        'Four principal slabs: 5%, 12%, 18%, 28%.',
      ],
      mains:
        'Analyse the rationale and likely impact of GST rate rationalisation on inflation, government revenue and federal fiscal federalism in India.',
      staticGk: [
        'Concurrent list — GST on intra-state supply; IGST on inter-state.',
        'GST network (GSTN) — a Section 8 company.',
        'Anti-profiteering authority and its winding up.',
      ],
      definitions: [
        { term: 'GST', meaning: 'A destination-based indirect tax on the supply of goods and services, subsuming multiple central and state taxes.' },
        { term: 'Compensation Cess', meaning: 'A levy collected to compensate states for revenue loss due to GST; ended June 2022.' },
      ],
      mcqs: [
        {
          q: 'The GST Council was inserted into the Constitution through which Amendment?',
          options: ['100th Amendment', '101st Amendment', '122nd Amendment', '115th Amendment'],
          answer: 1,
          explanation: 'The 101st Constitutional Amendment (2016) introduced the GST regime and Article 279A.',
        },
        {
          q: 'In the GST Council, the voting share of the Centre and the States is:',
          options: ['50% : 50%', '33% : 67%', '25% : 75%', '40% : 60%'],
          answer: 1,
          explanation: 'The Centre holds 1/3rd and the States collectively 2/3rd; decisions require a 75% majority.',
        },
      ],
      descriptive: [
        'Critically evaluate the achievements and limitations of the GST regime in India since 2017.',
        'Examine the federal dimensions of the GST Council in the context of cooperative federalism.',
      ],
    },
  },
  {
    id: 'n06',
    headline: 'Supreme Court reserves verdict on electoral bond disclosure plea',
    newspaper: 'indian-express',
    publishedDate: '2026-11-12',
    category: 'politics',
    readTime: 6,
    url: 'https://indianexpress.example/news/political-electoral/electoral-bonds-disclosure',
    summary:
      'A Constitution Bench reserved its verdict on a batch of petitions seeking disclosure of donors whose electoral bonds were redeemed before the scheme was struck down. The Centre argued anonymity protected donors from retaliation.',
    importance:
      'Direct Prelims fact (the earlier 2024 verdict) and a high-yield Mains question on electoral reforms and transparency.',
    facts: [
      'Electoral Bonds Scheme notified in January 2018 via amendment to FCRA, RBI Act and Companies Act.',
      'Struck down unconstitutional in February 2024 (Association for Democratic Reforms vs UoI).',
      'SBI was the sole authorised bank for issuance.',
      'Bonds available in denominations of ₹1,000 to ₹1 crore.',
    ],
    keyPoints: [
      'Doctrine of "political contribution" and right to information under Article 19(1)(a).',
      'Scheme allowed unlimited anonymous corporate donations.',
      'Disclosure vs. donor privacy trade-off.',
      'Alternative mechanisms: Electoral Trusts, state funding of elections.',
    ],
    references: [
      { type: 'Case', label: 'Association for Democratic Reforms vs Union of India (2024)' },
      { type: 'Body', label: 'Election Commission of India' },
      { type: 'Act', label: 'Representation of the People Act, 1951' },
      { type: 'Body', label: 'State Bank of India' },
    ],
    related: ['n01', 'n09'],
    tags: ['Election Commission', 'Constitution', 'Judiciary', 'Electoral Bonds'],
    examInsights: {
      prelims: [
        'Electoral Bonds Scheme introduced in 2018, struck down in 2024.',
        'Issued through SBI; denominations ₹1,000–₹1 crore.',
        'ECI is a constitutional body under Article 324.',
        'Voting is a constitutional right (Article 326), confirmed as fundamental by SC in 2013.',
      ],
      mains:
        'Assess the role of electoral funding transparency in strengthening Indian democracy. Suggest reforms to cleanse political funding without compromising donor privacy.',
      staticGk: [
        'Article 324 — Election Commission.',
        'Article 326 — Universal adult suffrage.',
        'Indrajit Gupta Committee (1998) on state funding.',
        '2nd ARC recommendations on electoral reforms.',
      ],
      definitions: [
        { term: 'Electoral Bond', meaning: 'An interest-bearing bearer instrument to donate to political parties, redeemable through an authorised bank.' },
        { term: 'FCRA', meaning: 'Foreign Contribution (Regulation) Act — governs receipt of foreign funds by NGOs and (post-amendment) by political parties.' },
      ],
      mcqs: [
        {
          q: 'The Electoral Bonds Scheme was struck down as unconstitutional by the Supreme Court in which year?',
          options: ['2021', '2022', '2023', '2024'],
          answer: 3,
          explanation: 'The scheme was struck down in February 2024.',
        },
        {
          q: 'Which bank was the sole authorised issuer of electoral bonds?',
          options: ['RBI', 'SBI', 'Canara Bank', 'PNB'],
          answer: 1,
          explanation: 'State Bank of India was the sole authorised bank.',
        },
      ],
      descriptive: [
        'Critically analyse the Supreme Court\'s verdict on electoral bonds and its implications for electoral transparency.',
        'Discuss various electoral funding models and suggest a framework suited to India.',
      ],
    },
  },
  {
    id: 'n07',
    headline: 'Cabinet clears Digital India Bill draft for public consultation',
    newspaper: 'times-of-india',
    publishedDate: '2026-11-10',
    category: 'governance',
    readTime: 5,
    url: 'https://timesofindia.example/india/digital-india-bill',
    summary:
      'The Union Cabinet approved the draft Digital India Bill for public consultation, replacing the IT Act, 2000. It introduces a unified framework covering AI, deepfakes, online harms, and a regulated intermediary liability regime based on harm assessment.',
    importance:
      'Governance + tech convergence — a probable Mains question on regulating digital harms and a Prelims fact on the legislative update.',
    facts: [
      'Replaces Information Technology Act, 2000.',
      'Defines intermediaries into categories: social media, e-commerce, AI, search engines.',
      'Introduces Safe Harbour 2.0 with conditional immunity.',
      'Complements the DPDP Act, 2023 and the Telecommunications Act, 2023.',
    ],
    keyPoints: [
      'Three pillars of India\'s digital law: Digital India Bill, DPDP Act, Telecom Act.',
      'Algorithmic accountability for AI intermediaries.',
      'Grievance Appellate Committees for content moderation appeals.',
      'Takedown timelines (e.g., 24/72 hours) retained and strengthened.',
    ],
    references: [
      { type: 'Act', label: 'Information Technology Act, 2000 (being replaced)' },
      { type: 'Act', label: 'Digital Personal Data Protection Act, 2023' },
      { type: 'Act', label: 'Telecommunications Act, 2023' },
      { type: 'Body', label: 'Ministry of Electronics and IT (MeitY)' },
    ],
    related: ['n03', 'n12'],
    tags: ['Digital India', 'Governance & Policy', 'Artificial Intelligence', 'Data Protection'],
    examInsights: {
      prelims: [
        'IT Act enacted in 2000; based on UNCITRAL Model Law.',
        'DPDP Act 2023; Telecom Act 2023.',
        'MeitY is the nodal ministry; CERT-In for cyber incidents.',
        'Section 79 IT Act — safe harbour for intermediaries.',
      ],
      mains:
        'Evaluate the need to replace the IT Act, 2000 with the Digital India Bill. How should India balance free speech, innovation and accountability in the digital sphere?',
      staticGk: [
        'Shreya Singhal vs UoI (2015) — Section 66A struck down.',
        'Anuradha Bhasin vs UoI — internet as a medium of free speech.',
        'IT Rules 2021 — due diligence for intermediaries.',
      ],
      definitions: [
        { term: 'Safe Harbour', meaning: 'Legal immunity granted to intermediaries from liability for third-party content, subject to due-diligence conditions.' },
        { term: 'Intermediary', meaning: 'An entity that receives, stores or transmits electronic records on behalf of others.' },
      ],
      mcqs: [
        {
          q: 'The Digital India Bill proposes to replace which existing law?',
          options: ['Telecom Act, 2023', 'IT Act, 2000', 'DPDP Act, 2023', 'PDP Bill, 2019'],
          answer: 1,
          explanation: 'It replaces the Information Technology Act, 2000.',
        },
        {
          q: 'Which case led to the striking down of Section 66A of the IT Act?',
          options: ['Puttaswamy vs UoI', 'Shreya Singhal vs UoI', 'Anuradha Bhasin vs UoI', 'ADR vs UoI'],
          answer: 1,
          explanation: 'Shreya Singhal vs UoI (2015) struck down Section 66A as unconstitutional.',
        },
      ],
      descriptive: [
        'Critically examine the regulatory architecture proposed by the Digital India Bill.',
        'Discuss the limits of "safe harbour" in regulating AI-mediated content.',
      ],
    },
  },
  {
    id: 'n08',
    headline: 'CPI inflation eases to 4.8% as vegetable prices soften',
    newspaper: 'business-standard',
    publishedDate: '2026-11-08',
    category: 'economy',
    readTime: 4,
    url: 'https://www.business-standard.example/economy/cpi-inflation-october',
    summary:
      'Retail inflation measured by the CPI cooled to a three-month low of 4.8% in October, within the RBI\'s tolerance band, driven by softening food and fuel prices. Core inflation remained below 4%.',
    importance:
      'Recurring Prelims fact on indices and a Mains theme on inflation management.',
    facts: [
      'CPI inflation: 4.8% (vs 5.3% previous month).',
      'Food inflation (45.9% weight in CPI) eased to 6.1%.',
      'Core inflation (ex-food and fuel) at 3.7%.',
      'Rural inflation (5.1%) continued higher than urban (4.5%).',
    ],
    keyPoints: [
      'CPI is the headline inflation measure for monetary policy (since 2014).',
      'Weighted heavily by food — vulnerable to supply shocks.',
      'RBI target: 4% ± 2%.',
      'WPI is producer-price focused and excludes services.',
    ],
    references: [
      { type: 'Index', label: 'Consumer Price Index — NSO, MoSPI' },
      { type: 'Index', label: 'Wholesale Price Index — DIPP' },
      { type: 'Body', label: 'Ministry of Statistics and Programme Implementation' },
    ],
    related: ['n02', 'n05'],
    tags: ['Inflation', 'CPI', 'Economy', 'RBI'],
    examInsights: {
      prelims: [
        'CPI base year 2012; WPI base year 2011-12.',
        'CPI compiled by NSO under MoSPI; CPI for Industrial Workers by Labour Bureau.',
        'Food group has ~45.9% weight in CPI.',
        'Headline vs core inflation distinction.',
      ],
      mains:
        'Analyse the drivers of food inflation in India. Suggest short- and long-term measures to stabilise food prices.',
      staticGk: [
        'Components of CPI: food, fuel, clothing, housing, misc.',
        'Phillips curve — inflation-unemployment trade-off.',
        'Inflation indices: CPI, WPI, PPI, GDP deflator.',
      ],
      definitions: [
        { term: 'Headline Inflation', meaning: 'Total inflation including all items in the index.' },
        { term: 'Core Inflation', meaning: 'Inflation excluding volatile food and fuel components.' },
      ],
      mcqs: [
        {
          q: 'The current base year for the Consumer Price Index (Combined) in India is:',
          options: ['2010', '2012', '2014', '2011-12'],
          answer: 1,
          explanation: 'CPI (Combined) base year is 2012; WPI base is 2011-12.',
        },
        {
          q: 'Which authority compiles the CPI in India?',
          options: ['RBI', 'NSO under MoSPI', 'NITI Aayog', 'Labour Bureau'],
          answer: 1,
          explanation: 'CPI (Combined) is compiled by the National Statistical Office under MoSPI.',
        },
      ],
      descriptive: [
        'Examine the structural causes of food inflation in India and suggest policy interventions.',
        'Compare CPI and WPI as measures of inflation in India.',
      ],
    },
  },
  {
    id: 'n09',
    headline: 'Parliament passes bill to reserve one-third seats for women in legislatures',
    newspaper: 'the-hindu',
    publishedDate: '2026-11-05',
    category: 'politics',
    readTime: 5,
    url: 'https://www.thehindu.example/news/national/womens-reservation-bill',
    summary:
      'Parliament passed the enabling legislation to operationalise the Nari Shakti Vandan Adhiniyam, which reserves one-third of seats in the Lok Sabha and State Assemblies for women. The quota takes effect after a fresh delimitation and census.',
    importance:
      'A landmark constitutional amendment — guaranteed Prelims fact and a high-probability Mains question on representation.',
    facts: [
      'Nari Shakti Vandan Adhiniyam — 106th Constitutional Amendment Act.',
      'Reserves 1/3rd seats in Lok Sabha and State Legislative Assemblies for women.',
      'Operational after a new census and delimitation exercise.',
      'Reservation to continue for 15 years, extendable.',
    ],
    keyPoints: [
      'Article 330A (Lok Sabha) and 332A (State Assemblies) inserted.',
      'Seats reserved by rotation; identification by delimitation.',
      'Sub-reservation for SC/ST women within the quota.',
      'First introduced as the Women\'s Reservation Bill in 1996.',
    ],
    references: [
      { type: 'Constitutional Article', label: 'Articles 330A & 332A' },
      { type: 'Amendment', label: '106th Constitutional Amendment Act, 2023' },
      { type: 'Body', label: 'Election Commission of India' },
      { type: 'Body', label: 'Delimitation Commission' },
    ],
    related: ['n01', 'n06'],
    tags: ['Constitution', 'Parliament', 'Women Empowerment', 'Election Commission'],
    examInsights: {
      prelims: [
        '106th Amendment Act, 2023.',
        'Articles 330A and 332A inserted.',
        'Reservation of 1/3rd for women in Lok Sabha and State Assemblies.',
        'Operational subject to census + delimitation.',
      ],
      mains:
        'Assess the constitutional, political and administrative implications of the 106th Amendment. How can its operationalisation be made inclusive of OBC and minority women?',
      staticGk: [
        '73rd & 74th Amendments — 1/3rd reservation in panchayats and municipalities.',
        '73rd Amendment also mandates reservation for women in PRIs.',
        'Delimitation Commission under the Delimitation Act.',
      ],
      definitions: [
        { term: 'Delimitation', meaning: 'The process of fixing boundaries of constituencies based on population.' },
        { term: 'Constitutional Amendment', meaning: 'A change to the Constitution under Article 368; some need special majority, others state ratification.' },
      ],
      mcqs: [
        {
          q: 'The Nari Shakti Vandan Adhiniyam is the which Constitutional Amendment Act?',
          options: ['103rd', '104th', '105th', '106th'],
          answer: 3,
          explanation: 'It is the 106th Constitutional Amendment Act, 2023.',
        },
        {
          q: 'Reservation of seats for women under the new amendment operates after:',
          options: ['A fresh election', 'A fresh census and delimitation', 'A presidential notification', 'A Supreme Court order'],
          answer: 1,
          explanation: 'It becomes operative after a new census and subsequent delimitation.',
        },
      ],
      descriptive: [
        'Critically evaluate the constitutional design of the women\'s reservation and its potential impact on Indian democracy.',
        'Discuss the historical trajectory of the women\'s reservation movement in India.',
      ],
    },
  },
  {
    id: 'n10',
    headline: 'India, EU resume talks on ambitious trade and investment pact',
    newspaper: 'live-mint',
    publishedDate: '2026-11-03',
    category: 'international',
    readTime: 6,
    url: 'https://livemint.example/economy/india-eu-fta-talks',
    summary:
      'India and the European Union resumed the next round of negotiations on the proposed Broad-based Trade and Investment Agreement (BTIA), targeting conclusion by end-2027. Contentious issues include market access for automobiles, wine, and labour mobility.',
    importance:
      'International relations + economy intersection — a Mains theme on India\'s trade strategy and a Prelims fact on bilateral negotiations.',
    facts: [
      'Negotiations began in 2007, paused in 2013, resumed in 2022.',
      'EU is India\'s second largest trading partner (~$130 bn).',
      'Contentious: tariffs on autos and wine, data adequacy, intellectual property.',
      'Target timeline: by end of 2027.',
    ],
    keyPoints: [
      'FTA rationale: market access, regulatory alignment, supply-chain resilience.',
      'EU comprises 27 members; negotiated collectively by the European Commission.',
      'Sensitivity: Indian auto, dairy, and farm sectors.',
      'Linked to other talks: UK FTA, Gulf FTA.',
    ],
    references: [
      { type: 'Body', label: 'European Commission' },
      { type: 'Body', label: 'Ministry of Commerce & Industry' },
      { type: 'Policy', label: 'Foreign Trade Policy 2023' },
    ],
    related: ['n03', 'n05'],
    tags: ['Bilateral Relations', 'Trade', 'European Union', 'Foreign Trade Policy'],
    examInsights: {
      prelims: [
        'EU is a customs union of 27 member states.',
        'India-EU strategic partnership since 2004.',
        'EU is India\'s 2nd largest trading partner.',
        'Negotiations formally resumed in 2022.',
      ],
      mains:
        'Analyse the strategic significance of the India-EU trade agreement. What are the likely gains and risks for Indian industry and agriculture?',
      staticGk: [
        'Types of trade agreements: PTA, FTA, Customs Union, Common Market, Economic Union.',
        'WTO principles: MFN, national treatment.',
        'Tariff vs non-tariff barriers.',
      ],
      definitions: [
        { term: 'Free Trade Agreement', meaning: 'A pact between two or more countries to reduce or eliminate trade barriers on goods and services.' },
        { term: 'BTIA', meaning: 'Broad-based Trade and Investment Agreement — the proposed India-EU comprehensive pact.' },
      ],
      mcqs: [
        {
          q: 'India and the EU elevated their relationship to a Strategic Partnership in the year:',
          options: ['2002', '2004', '2007', '2021'],
          answer: 1,
          explanation: 'The India-EU Strategic Partnership was established in 2004.',
        },
        {
          q: 'A customs union differs from a free trade area because:',
          options: ['It has no internal tariffs', 'It has a common external tariff', 'It allows free movement of people', 'It has a single currency'],
          answer: 1,
          explanation: 'A customs union maintains a common external tariff unlike a mere FTA.',
        },
      ],
      descriptive: [
        'Critically examine the prospects and challenges of the India-EU Free Trade Agreement.',
        'Discuss the role of regional trade agreements in India\'s foreign economic policy.',
      ],
    },
  },
  {
    id: 'n11',
    headline: 'India adds 12 GW of renewable capacity in first half of FY27',
    newspaper: 'the-hindu',
    publishedDate: '2026-11-01',
    category: 'environment',
    readTime: 5,
    url: 'https://www.thehindu.example/sci-tech/energy/renewable-capacity-addition',
    summary:
      'India added 12 GW of renewable energy capacity in the first half of FY27, led by solar. The country is targeting 500 GW of non-fossil capacity by 2030 under its climate commitments, with current installed capacity crossing 200 GW.',
    importance:
      'A high-yield Environment + Economy topic for both Prelims (facts/missions) and Mains (climate commitments).',
    facts: [
      'New capacity added H1 FY27: 12 GW (solar ~70%).',
      'Target: 500 GW non-fossil by 2030 (Panchamrit commitments).',
      'Installed non-fossil capacity: ~210 GW.',
      'PM-KUSUM and rooftop solar (PM Surya Ghar) drive decentralised growth.',
    ],
    keyPoints: [
      'India\'s NDC: 50% installed electric capacity from non-fossil by 2030.',
      'Net-zero target by 2070 (announced at COP26, Glasgow).',
      'Green Hydrogen Mission (2023) for hard-to-abate sectors.',
      'Challenges: grid integration, financing, land acquisition, storage.',
    ],
    references: [
      { type: 'Body', label: 'Ministry of New and Renewable Energy (MNRE)' },
      { type: 'Body', label: 'International Solar Alliance (ISA)' },
      { type: 'Scheme', label: 'PM Surya Ghar: Muft Bijli Yojana' },
      { type: 'Mission', label: 'National Green Hydrogen Mission' },
    ],
    related: ['n04', 'n12', 'n13'],
    tags: ['Renewable Energy', 'Climate Change', 'SDGs', 'Environment', 'Solar'],
    examInsights: {
      prelims: [
        'India\'s net-zero target: 2070.',
        'Panchamrit — 500 GW non-fossil by 2030.',
        'ISA launched in 2015; HQ in Gurugram.',
        'National Solar Mission — 100 GW target (60 solar + 40 rooftop).',
      ],
      mains:
        'Evaluate India\'s progress towards its renewable energy and climate commitments. Identify the bottlenecks and propose a roadmap for the 500 GW target.',
      staticGk: [
        'Panchamrit five commitments (COP26, 2021).',
        'Paris Agreement (2015) — NDC framework.',
        'ISA — joint India-France initiative.',
        'Constitution: Article 48A — protection of environment.',
      ],
      definitions: [
        { term: 'NDC', meaning: 'Nationally Determined Contribution — climate action plan under the Paris Agreement.' },
        { term: 'Net Zero', meaning: 'A state in which greenhouse gas emissions are balanced by removals.' },
      ],
      mcqs: [
        {
          q: 'India\'s target year for achieving net-zero emissions is:',
          options: ['2030', '2050', '2070', '2100'],
          answer: 2,
          explanation: 'India announced a net-zero target by 2070 at COP26 in Glasgow.',
        },
        {
          q: 'The International Solar Alliance was launched jointly by India and which country?',
          options: ['USA', 'Germany', 'France', 'Japan'],
          answer: 2,
          explanation: 'ISA was launched jointly by India and France at COP21 in 2015.',
        },
      ],
      descriptive: [
        'Assess India\'s renewable energy transition in the context of its climate commitments under the Paris Agreement.',
        'Discuss the role of green hydrogen in decarbonising the Indian economy.',
      ],
    },
  },
  {
    id: 'n12',
    headline: 'Cabinet approves revised climate action plan for 2030 NDC update',
    newspaper: 'indian-express',
    publishedDate: '2026-10-29',
    category: 'environment',
    readTime: 6,
    url: 'https://indianexpress.example/news/environment/india-ndc-update',
    summary:
      'The Cabinet approved an updated Nationally Determined Contribution to be submitted to the UNFCCC, raising the emissions-intensity reduction target to 50% by 2030 (from 45%) and reaffirming the 500 GW non-fossil capacity goal.',
    importance:
      'Core environment Prelims fact (NDC, Paris Agreement) and a frequent Mains question on India\'s climate diplomacy.',
    facts: [
      'Emissions intensity of GDP reduction target raised to 50% by 2030 (vs 2005).',
      'Non-fossil capacity target: 500 GW by 2030.',
      'Earlier NDC updated in 2022 (Panchamrit).',
      'Submitted under the Paris Agreement\'s 5-year cycle.',
    ],
    keyPoints: [
      'NDCs are non-binding national pledges under the Paris Agreement (2015).',
      'India per-capita emissions still low (~2 tCO2e) vs global average.',
      'Climate Justice and CBDR-RC principle.',
      'Sectors: power, transport, agriculture, industry, buildings.',
    ],
    references: [
      { type: 'Body', label: 'UNFCCC' },
      { type: 'Agreement', label: 'Paris Agreement, 2015' },
      { type: 'Body', label: 'Ministry of Environment, Forest and Climate Change' },
      { type: 'Concept', label: 'CBDR-RC — Common but Differentiated Responsibilities' },
    ],
    related: ['n11', 'n13', 'n03'],
    tags: ['Climate Change', 'Paris Agreement', 'SDGs', 'Environment', 'UNFCCC'],
    examInsights: {
      prelims: [
        'Paris Agreement adopted in 2015, entered into force in 2016.',
        'India\'s NDC updated in 2022.',
        'Goal: limit warming to well below 2°C, pursue 1.5°C.',
        'NDC submitted every 5 years; ratchet mechanism.',
      ],
      mains:
        'Critically examine India\'s updated NDC. How does it balance development needs with climate responsibility?',
      staticGk: [
        'UNFCCC — 1992 Rio Earth Summit.',
        'Kyoto Protocol (1997) vs Paris Agreement (2015).',
        'CBDR principle.',
        'COP28 — Global Stocktake.',
      ],
      definitions: [
        { term: 'NDC', meaning: 'Nationally Determined Contribution — climate pledges submitted by parties to the UNFCCC under the Paris Agreement.' },
        { term: 'CBDR-RC', meaning: 'Common but Differentiated Responsibilities and Respective Capabilities — a foundational equity principle of climate law.' },
      ],
      mcqs: [
        {
          q: 'The Paris Agreement was adopted in which year?',
          options: ['2014', '2015', '2016', '2021'],
          answer: 1,
          explanation: 'The Paris Agreement was adopted in December 2015 at COP21.',
        },
        {
          q: 'India\'s target for emissions intensity of GDP reduction by 2030 is now (after the latest update):',
          options: ['33–35%', '45%', '50%', '60%'],
          answer: 2,
          explanation: 'The target was raised to 50% by 2030 from the earlier 45%.',
        },
      ],
      descriptive: [
        'Evaluate India\'s climate diplomacy in multilateral negotiations since the Paris Agreement.',
        'Discuss the principle of Common but Differentiated Responsibilities in the context of global climate justice.',
      ],
    },
  },
  {
    id: 'n13',
    headline: 'UN Climate Summit endorses fund for loss and damage, India co-chairs committee',
    newspaper: 'times-of-india',
    publishedDate: '2026-10-26',
    category: 'international',
    readTime: 6,
    url: 'https://timesofindia.example/news/world/un-climate-loss-damage-fund',
    summary:
      'The UN Climate Summit endorsed the operationalisation of the Loss and Damage Fund with India as a co-chair of the transitional committee. The fund will support vulnerable developing countries facing climate-induced damage.',
    importance:
      'A high-probability international relations Prelims fact and Mains theme on climate finance and global governance.',
    facts: [
      'Loss and Damage Fund agreed at COP27 (Sharm el-Sheikh, 2022).',
      'Operationalised at COP28 (Dubai, 2023).',
      'Hosted by the World Bank (interim).',
      'India co-chairs the transitional/governance committee.',
    ],
    keyPoints: [
      'Three pillars of climate action: mitigation, adaptation, loss & damage.',
      'Differentiates from adaptation finance — covers unavoidable damage.',
      'Climate finance goal: $100 bn/year (extended); New Collective Quantified Goal post-2025.',
      'Principle of CBDR underpins contributions.',
    ],
    references: [
      { type: 'Body', label: 'UNFCCC' },
      { type: 'Body', label: 'World Bank' },
      { type: 'Body', label: 'United Nations' },
      { type: 'Concept', label: 'Loss and Damage' },
    ],
    related: ['n11', 'n12'],
    tags: ['Climate Change', 'United Nations', 'SDGs', 'International Relations', 'UNFCCC'],
    examInsights: {
      prelims: [
        'Loss and Damage Fund agreed at COP27 (2022), operationalised COP28 (2023).',
        'Hosted by the World Bank on an interim basis.',
        'India is a co-chair of the transitional committee.',
        'COPs rotate annually; next host chosen by rotation.',
      ],
      mains:
        'Assess the significance of the Loss and Damage Fund in global climate justice. What are the challenges in operationalising it equitably?',
      staticGk: [
        'UNFCCC, Kyoto Protocol, Paris Agreement hierarchy.',
        'UNGA, UNEP, UNSC roles in environment.',
        'Climate finance: GCF, Adaptation Fund, World Bank.',
      ],
      definitions: [
        { term: 'Loss and Damage', meaning: 'Unavoidable harm from climate impacts that cannot be averted through mitigation or adaptation.' },
        { term: 'COP', meaning: 'Conference of the Parties — annual meeting of signatories to the UNFCCC.' },
      ],
      mcqs: [
        {
          q: 'The Loss and Damage Fund was agreed upon at which COP?',
          options: ['COP26', 'COP27', 'COP28', 'COP29'],
          answer: 1,
          explanation: 'The Fund was agreed at COP27 in Sharm el-Sheikh (2022) and operationalised at COP28.',
        },
        {
          q: 'Which institution hosts the Loss and Damage Fund on an interim basis?',
          options: ['UNEP', 'IMF', 'World Bank', 'Green Climate Fund'],
          answer: 2,
          explanation: 'The World Bank serves as the interim host for the Fund.',
        },
      ],
      descriptive: [
        'Discuss the evolution of climate finance under the UNFCCC from the $100 billion pledge to the Loss and Damage Fund.',
        'Analyse India\'s role in shaping global climate governance.',
      ],
    },
  },
  {
    id: 'n14',
    headline: 'Indian men\'s hockey team wins Asian Games gold, secures Olympic berth',
    newspaper: 'times-of-india',
    publishedDate: '2026-10-22',
    category: 'sports',
    readTime: 3,
    url: 'https://timesofindia.example/sports/hockey-asian-games-gold',
    summary:
      'The Indian men\'s hockey team defeated Pakistan 4-2 in the Asian Games final to claim gold and an automatic berth for the next Olympics. Captain Harmanpreet Singh scored twice from penalty corners.',
    importance:
      'Standard Sports Prelims fact (venues, winners) and an occasional Mains-adjacent theme on sports policy.',
    facts: [
      'Final score: India 4 — Pakistan 2.',
      'Captain: Harmanpreet Singh (penalty corner specialist).',
      'Asian Games host: Aichi-Nagoya, Japan.',
      'Olympic berth secured via gold.',
    ],
    keyPoints: [
      'India has 8 Olympic golds in men\'s hockey (all before 1980 except 1980).',
      'Khelo India and TOPS schemes fund elite athletes.',
      'Sports Authority of India (SAI) is the nodal training body.',
      'Hockey India governs the sport nationally.',
    ],
    references: [
      { type: 'Body', label: 'Indian Olympic Association (IOA)' },
      { type: 'Body', label: 'Sports Authority of India (SAI)' },
      { type: 'Scheme', label: 'Khelo India Scheme' },
      { type: 'Scheme', label: 'Target Olympic Podium Scheme (TOPS)' },
    ],
    related: [],
    tags: ['Sports', 'Olympics', 'Asian Games', 'Khelo India'],
    examInsights: {
      prelims: [
        'India has 8 Olympic hockey golds (1928–1980).',
        'Khelo India launched in 2018; TOPS in 2014.',
        'SAI established 1984; under Ministry of Youth Affairs & Sports.',
        'IOA recognised by IOC.',
      ],
      mains:
        'Assess the role of government schemes (Khelo India, TOPS) in India\'s recent sporting success. Suggest measures to build a grassroots sports ecosystem.',
      staticGk: [
        'Major multi-sport events: Olympics, Asian Games, Commonwealth Games.',
        'Sports in the State List (Schedule VII) — Union role via schemes.',
        'National Sports Policy 2001.',
      ],
      definitions: [
        { term: 'TOPS', meaning: 'Target Olympic Podium Scheme — funding elite athletes with Olympic medal potential.' },
        { term: 'Khelo India', meaning: 'A national programme to develop grassroots sports and identify talent at the school level.' },
      ],
      mcqs: [
        {
          q: 'The Khelo India Scheme is administered by which ministry?',
          options: ['Ministry of Education', 'Ministry of Youth Affairs and Sports', 'Ministry of Home Affairs', 'Ministry of Culture'],
          answer: 1,
          explanation: 'Khelo India is administered by the Ministry of Youth Affairs and Sports.',
        },
        {
          q: 'How many Olympic gold medals has India won in men\'s hockey?',
          options: ['6', '8', '10', '12'],
          answer: 1,
          explanation: 'India has won 8 Olympic gold medals in men\'s hockey, the last in 1980 (Moscow).',
        },
      ],
      descriptive: [
        'Critically evaluate India\'s sports development ecosystem and suggest reforms.',
        'Discuss the contribution of government funding to India\'s recent international sporting achievements.',
      ],
    },
  },
]

export const getNewsById = (id) => NEWS.find((n) => n.id === id)

export const getRelatedNews = (article) =>
  (article.related || []).map((id) => getNewsById(id)).filter(Boolean)
