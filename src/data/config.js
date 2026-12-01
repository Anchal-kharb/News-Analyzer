// Static configuration data: newspapers, exams, categories, tags

export const NEWSPAPERS = [
  { id: 'the-hindu', name: 'The Hindu', short: 'Hindu', color: '#5A5D64' },
  { id: 'indian-express', name: 'The Indian Express', short: 'IE', color: '#6A6D74' },
  { id: 'times-of-india', name: 'The Times of India', short: 'TOI', color: '#7A7D84' },
  { id: 'hindustan-times', name: 'Hindustan Times', short: 'HT', color: '#8A8D94' },
  { id: 'business-standard', name: 'Business Standard', short: 'BS', color: '#4A4D54' },
  { id: 'live-mint', name: 'LiveMint', short: 'Mint', color: '#9AA0A8' },
]

export const EXAMS = [
  { id: 'upsc', name: 'UPSC CSE', full: 'Union Public Service Commission — Civil Services', focus: 'Prelims + Mains', color: '#171717' },
  { id: 'ssc', name: 'SSC', full: 'Staff Selection Commission', focus: 'Tier I / II', color: '#292929' },
  { id: 'banking', name: 'Banking', full: 'IBPS / SBI PO & Clerk', focus: 'Prelims + Mains', color: '#404040' },
  { id: 'state-pcs', name: 'State PCS', full: 'State Public Service Commissions', focus: 'Prelims + Mains', color: '#525252' },
  { id: 'hssc', name: 'HSSC', full: 'Haryana Staff Selection Commission', focus: 'Group C / D', color: '#737373' },
  { id: 'rbi-grade-b', name: 'RBI Grade B', full: 'Reserve Bank of India Officer', focus: 'Phase I / II', color: '#525252' },
  { id: 'nta-ugc', name: 'NTA / UGC NET', full: 'National Testing Agency — UGC NET', focus: 'Paper I & II', color: '#404040' },
]

export const CATEGORIES = [
  { id: 'national', name: 'National' },
  { id: 'international', name: 'International' },
  { id: 'economy', name: 'Economy' },
  { id: 'politics', name: 'Politics' },
  { id: 'science-tech', name: 'Science & Technology' },
  { id: 'environment', name: 'Environment' },
  { id: 'sports', name: 'Sports' },
  { id: 'governance', name: 'Governance & Policy' },
  { id: 'defence', name: 'Defence & Security' },
  { id: 'social', name: 'Social Issues' },
]

export const TAGS_LIBRARY = [
  'Climate Change', 'United Nations', 'SDGs', 'Paris Agreement', 'GST Council',
  'Monetary Policy', 'RBI', 'Inflation', 'Constitution', 'Judiciary',
  'Parliament', 'Election Commission', 'WHO', 'G20', 'BRICS', 'QUAD',
  'ISRO', 'Space Mission', 'Renewable Energy', 'Artificial Intelligence',
  'Semiconductor', 'Digital India', 'Agriculture', 'MSP', 'World Bank',
  'IMF', 'WTO', 'Bilateral Relations', 'Schemes', 'Subsidy', 'Banking',
]
