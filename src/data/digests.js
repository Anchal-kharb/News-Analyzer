// Daily & weekly current affairs aggregations derived from the news dataset.

import { NEWS, getNewsById } from './news'

export const DAILY_DIGESTS = [
  {
    date: '2026-11-24',
    headline: 'Classical languages expanded; MPC stance holds',
    articleIds: ['n01'],
    revisionPoints: [
      '12 classical languages after the latest approval; 22 in the Eighth Schedule.',
      'Tamil was the first classical language (2004).',
      'Ministry of Culture is the decision-making body on classical status.',
    ],
  },
  {
    date: '2026-11-21',
    headline: 'RBI holds repo rate; CPI inflation eases',
    articleIds: ['n02', 'n08'],
    revisionPoints: [
      'Repo at 6.5%; CPI eased to 4.8%.',
      'MPC is a 6-member committee under RBI Act; Governor has casting vote.',
      'FIT band: 4% ± 2%.',
    ],
  },
  {
    date: '2026-11-19',
    headline: 'G20 AI governance; ISRO RLV test',
    articleIds: ['n03', 'n04'],
    revisionPoints: [
      'EU AI Act (2024) is the first comprehensive AI law.',
      'India is a founding member of GPAI (2020).',
      'RLV-TD aims to cut launch cost by up to 80%.',
      'IN-SPACe is the nodal agency for the private space sector.',
    ],
  },
  {
    date: '2026-11-14',
    headline: 'GST slabs rationalised',
    articleIds: ['n05'],
    revisionPoints: [
      'New slabs: 0%, 5%, 15%, 28%.',
      'GST Council under Article 279A; Centre 1/3rd, States 2/3rd vote.',
      'GST came via the 101st Constitutional Amendment.',
    ],
  },
  {
    date: '2026-11-05',
    headline: 'Women\'s reservation passed; electoral bonds verdict awaited',
    articleIds: ['n09', 'n06'],
    revisionPoints: [
      '106th Amendment — Articles 330A & 332A.',
      'Operational after census + delimitation.',
      'Electoral bonds struck down in 2024.',
    ],
  },
  {
    date: '2026-10-29',
    headline: 'India updates NDC; renewable capacity crosses 200 GW',
    articleIds: ['n12', 'n11'],
    revisionPoints: [
      'Emissions intensity reduction target: 50% by 2030.',
      '500 GW non-fossil target by 2030 (Panchamrit).',
      'Net-zero by 2070.',
    ],
  },
  {
    date: '2026-10-26',
    headline: 'Loss & Damage Fund operationalised',
    articleIds: ['n13'],
    revisionPoints: [
      'Agreed at COP27 (2022), operationalised COP28 (2023).',
      'Hosted by World Bank on interim basis.',
      'India co-chairs transitional committee.',
    ],
  },
]

export const WEEKLY_DIGESTS = [
  {
    week: 'Week 47',
    range: 'Nov 17 – Nov 23, 2026',
    headline: 'Languages, monetary policy and AI governance',
    articleIds: ['n01', 'n02', 'n03'],
    topEvents: [
      'Six languages granted classical status.',
      'RBI holds repo rate at 6.5%.',
      'G20 working session on AI governance.',
    ],
    connectedTopics: ['Constitutional reforms', 'Monetary policy', 'Digital governance'],
    quizIds: ['n01', 'n02', 'n03'],
  },
  {
    week: 'Week 46',
    range: 'Nov 10 – Nov 16, 2026',
    headline: 'Space tech, GST reform and the digital law',
    articleIds: ['n04', 'n05', 'n07'],
    topEvents: [
      'ISRO tests reusable launch vehicle pod.',
      'GST Council merges 12% and 18% into 15%.',
      'Cabinet clears Digital India Bill draft.',
    ],
    connectedTopics: ['Space sector reforms', 'Indirect tax', 'Digital regulation'],
    quizIds: ['n04', 'n05', 'n07'],
  },
  {
    week: 'Week 45',
    range: 'Nov 03 – Nov 09, 2026',
    headline: 'Economy, electoral reforms and trade',
    articleIds: ['n08', 'n06', 'n10'],
    topEvents: [
      'CPI inflation eases to 4.8%.',
      'SC reserves verdict on electoral bonds disclosure.',
      'India-EU resume FTA talks.',
    ],
    connectedTopics: ['Inflation', 'Electoral transparency', 'Bilateral trade'],
    quizIds: ['n08', 'n06', 'n10'],
  },
  {
    week: 'Week 44',
    range: 'Oct 27 – Nov 02, 2026',
    headline: 'Climate week — NDC update and renewable push',
    articleIds: ['n11', 'n12'],
    topEvents: [
      'India adds 12 GW renewable capacity in H1 FY27.',
      'Cabinet approves revised NDC update.',
    ],
    connectedTopics: ['Renewable energy', 'Climate commitments', 'NDC framework'],
    quizIds: ['n11', 'n12'],
  },
  {
    week: 'Week 43',
    range: 'Oct 20 – Oct 26, 2026',
    headline: 'Global climate finance and Asian Games gold',
    articleIds: ['n13', 'n14'],
    topEvents: [
      'Loss & Damage Fund operationalised; India co-chairs.',
      'Indian men\'s hockey wins Asian Games gold.',
    ],
    connectedTopics: ['Climate finance', 'UN governance', 'Sports policy'],
    quizIds: ['n13', 'n14'],
  },
]

export const getDailyArticles = (date) =>
  DAILY_DIGESTS.find((d) => d.date === date)?.articleIds.map(getNewsById).filter(Boolean) || []
