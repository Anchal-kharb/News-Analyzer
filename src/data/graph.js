// Knowledge graph dataset for News Analyzer.
// Nodes are typed: news, concept, organization, policy/scheme, person.
// Edges describe real relationships supported by the article content.

export const GRAPH_NODES = [
  // News nodes (square-ish)
  { id: 'n01', type: 'newsNode', data: { label: 'Classical languages in Eighth Schedule', articleId: 'n01' }, position: { x: -120, y: -220 } },
  { id: 'n02', type: 'newsNode', data: { label: 'RBI keeps repo rate unchanged', articleId: 'n02' }, position: { x: 420, y: -240 } },
  { id: 'n03', type: 'newsNode', data: { label: 'G20 AI governance session', articleId: 'n03' }, position: { x: -260, y: 60 } },
  { id: 'n04', type: 'newsNode', data: { label: 'ISRO reusable launch vehicle', articleId: 'n04' }, position: { x: 600, y: 60 } },
  { id: 'n05', type: 'newsNode', data: { label: 'GST slab rationalisation', articleId: 'n05' }, position: { x: 740, y: -260 } },
  { id: 'n06', type: 'newsNode', data: { label: 'Electoral bonds disclosure plea', articleId: 'n06' }, position: { x: 80, y: -440 } },
  { id: 'n09', type: 'newsNode', data: { label: 'Women\'s reservation passed', articleId: 'n09' }, position: { x: -360, y: -440 } },
  { id: 'n11', type: 'newsNode', data: { label: '12 GW renewable capacity added', articleId: 'n11' }, position: { x: 940, y: 220 } },
  { id: 'n12', type: 'newsNode', data: { label: 'Revised NDC update', articleId: 'n12' }, position: { x: 600, y: 360 } },
  { id: 'n13', type: 'newsNode', data: { label: 'Loss & Damage Fund', articleId: 'n13' }, position: { x: 220, y: 360 } },

  // Concept nodes (circle)
  { id: 'c-constitution', type: 'conceptNode', data: { label: 'Constitution & Amendments', kind: 'concept' }, position: { x: -180, y: -640 } },
  { id: 'c-language-policy', type: 'conceptNode', data: { label: 'Linguistic Heritage', kind: 'concept' }, position: { x: -420, y: -300 } },
  { id: 'c-monetary', type: 'conceptNode', data: { label: 'Monetary Policy & Inflation', kind: 'concept' }, position: { x: 520, y: -460 } },
  { id: 'c-ai-governance', type: 'conceptNode', data: { label: 'AI & Digital Governance', kind: 'concept' }, position: { x: -60, y: 60 } },
  { id: 'c-space', type: 'conceptNode', data: { label: 'Space Technology', kind: 'concept' }, position: { x: 820, y: -100 } },
  { id: 'c-indirect-tax', type: 'conceptNode', data: { label: 'Indirect Tax Reform', kind: 'concept' }, position: { x: 920, y: -440 } },
  { id: 'c-electoral', type: 'conceptNode', data: { label: 'Electoral Reforms', kind: 'concept' }, position: { x: -120, y: -560 } },
  { id: 'c-climate', type: 'conceptNode', data: { label: 'Climate Action', kind: 'concept' }, position: { x: 760, y: 420 } },
  { id: 'c-renewable', type: 'conceptNode', data: { label: 'Renewable Energy', kind: 'concept' }, position: { x: 1080, y: 120 } },
  { id: 'c-representation', type: 'conceptNode', data: { label: 'Political Representation', kind: 'concept' }, position: { x: -560, y: -560 } },
  { id: 'c-sdg', type: 'conceptNode', data: { label: 'Sustainable Development Goals', kind: 'concept' }, position: { x: 480, y: 560 } },
  { id: 'c-trade', type: 'conceptNode', data: { label: 'Trade & Globalisation', kind: 'concept' }, position: { x: 1140, y: -260 } },

  // Organization nodes (hexagon-like)
  { id: 'o-rbi', type: 'orgNode', data: { label: 'Reserve Bank of India', kind: 'organization' }, position: { x: 660, y: -340 } },
  { id: 'o-mpc', type: 'orgNode', data: { label: 'Monetary Policy Committee', kind: 'organization' }, position: { x: 880, y: -520 } },
  { id: 'o-ec', type: 'orgNode', data: { label: 'Election Commission', kind: 'organization' }, position: { x: -40, y: -640 } },
  { id: 'o-parliament', type: 'orgNode', data: { label: 'Parliament of India', kind: 'organization' }, position: { x: -320, y: -560 } },
  { id: 'o-isro', type: 'orgNode', data: { label: 'ISRO', kind: 'organization' }, position: { x: 1000, y: 0 } },
  { id: 'o-mnre', type: 'orgNode', data: { label: 'MNRE', kind: 'organization' }, position: { x: 1180, y: 240 } },
  { id: 'o-un', type: 'orgNode', data: { label: 'United Nations', kind: 'organization' }, position: { x: 60, y: 520 } },
  { id: 'o-unfccc', type: 'orgNode', data: { label: 'UNFCCC', kind: 'organization' }, position: { x: 420, y: 460 } },
  { id: 'o-worldbank', type: 'orgNode', data: { label: 'World Bank', kind: 'organization' }, position: { x: 220, y: 560 } },
  { id: 'o-g20', type: 'orgNode', data: { label: 'G20', kind: 'organization' }, position: { x: -240, y: 200 } },
  { id: 'o-gstc', type: 'orgNode', data: { label: 'GST Council', kind: 'organization' }, position: { x: 980, y: -200 } },

  // Policy / Scheme / Act nodes (rounded rectangle)
  { id: 'p-8th', type: 'policyNode', data: { label: 'Eighth Schedule', kind: 'policy' }, position: { x: -380, y: -100 } },
  { id: 'p-fit', type: 'policyNode', data: { label: 'Flexible Inflation Targeting', kind: 'policy' }, position: { x: 700, y: -180 } },
  { id: 'p-dpdp', type: 'policyNode', data: { label: 'DPDP Act, 2023', kind: 'policy' }, position: { x: -120, y: 220 } },
  { id: 'p-spac', type: 'policyNode', data: { label: 'Space Policy 2023', kind: 'policy' }, position: { x: 1180, y: 60 } },
  { id: 'p-cgst', type: 'policyNode', data: { label: 'CGST Act, 2017', kind: 'policy' }, position: { x: 1040, y: -340 } },
  { id: 'p-women', type: 'policyNode', data: { label: '106th Amendment', kind: 'policy' }, position: { x: -560, y: -340 } },
  { id: 'p-eb', type: 'policyNode', data: { label: 'Electoral Bonds Scheme', kind: 'policy' }, position: { x: 240, y: -560 } },
  { id: 'p-ndc', type: 'policyNode', data: { label: 'NDC (Paris Agreement)', kind: 'policy' }, position: { x: 760, y: 540 } },
  { id: 'p-sdg7', type: 'policyNode', data: { label: 'SDG 7 — Affordable Clean Energy', kind: 'policy' }, position: { x: 1280, y: 360 } },
  { id: 'p-panch', type: 'policyNode', data: { label: 'Panchamrit', kind: 'policy' }, position: { x: 940, y: 420 } },
  { id: 'p-ld', type: 'policyNode', data: { label: 'Loss & Damage Fund', kind: 'policy' }, position: { x: 380, y: 640 } },
]

export const GRAPH_EDGES = [
  // News -> Concept
  { id: 'e-n01-c', source: 'n01', target: 'c-constitution', label: 'concerns' },
  { id: 'e-n01-l', source: 'n01', target: 'c-language-policy', label: 'addresses' },
  { id: 'e-n02-m', source: 'n02', target: 'c-monetary', label: 'illustrates' },
  { id: 'e-n03-ai', source: 'n03', target: 'c-ai-governance', label: 'illustrates' },
  { id: 'e-n04-s', source: 'n04', target: 'c-space', label: 'illustrates' },
  { id: 'e-n05-t', source: 'n05', target: 'c-indirect-tax', label: 'illustrates' },
  { id: 'e-n06-e', source: 'n06', target: 'c-electoral', label: 'concerns' },
  { id: 'e-n09-r', source: 'n09', target: 'c-representation', label: 'illustrates' },
  { id: 'e-n09-c', source: 'n09', target: 'c-constitution', label: 'amends' },
  { id: 'e-n11-r', source: 'n11', target: 'c-renewable', label: 'illustrates' },
  { id: 'e-n11-cl', source: 'n11', target: 'c-climate', label: 'supports' },
  { id: 'e-n12-cl', source: 'n12', target: 'c-climate', label: 'operationalises' },
  { id: 'e-n13-cl', source: 'n13', target: 'c-climate', label: 'addresses' },
  { id: 'e-n13-sdg', source: 'n13', target: 'c-sdg', label: 'supports' },
  { id: 'e-n12-sdg', source: 'n12', target: 'c-sdg', label: 'supports' },
  { id: 'e-n11-sdg', source: 'n11', target: 'c-sdg', label: 'supports' },
  { id: 'e-n10-t', source: 'n10', target: 'c-trade', label: 'illustrates' },

  // News -> Organization
  { id: 'e-n02-rbi', source: 'n02', target: 'o-rbi', label: 'decided by' },
  { id: 'e-n02-mpc', source: 'n02', target: 'o-mpc', label: 'decided by' },
  { id: 'e-n05-gstc', source: 'n05', target: 'o-gstc', label: 'recommended by' },
  { id: 'e-n06-ec', source: 'n06', target: 'o-ec', label: 'overseen by' },
  { id: 'e-n09-ec', source: 'n09', target: 'o-ec', label: 'operationalised by' },
  { id: 'e-n09-parl', source: 'n09', target: 'o-parliament', label: 'passed by' },
  { id: 'e-n06-parl', source: 'n06', target: 'o-parliament', label: 'involves' },
  { id: 'e-n04-isro', source: 'n04', target: 'o-isro', label: 'conducted by' },
  { id: 'e-n11-mnre', source: 'n11', target: 'o-mnre', label: 'under' },
  { id: 'e-n13-un', source: 'n13', target: 'o-un', label: 'endorsed by' },
  { id: 'e-n13-unfccc', source: 'n13', target: 'o-unfccc', label: 'under' },
  { id: 'e-n13-wb', source: 'n13', target: 'o-worldbank', label: 'hosted by' },
  { id: 'e-n12-unfccc', source: 'n12', target: 'o-unfccc', label: 'submitted to' },
  { id: 'e-n03-g20', source: 'n03', target: 'o-g20', label: 'hosted by' },

  // News -> Policy
  { id: 'e-n01-8th', source: 'n01', target: 'p-8th', label: 'expands' },
  { id: 'e-n02-fit', source: 'n02', target: 'p-fit', label: 'operates under' },
  { id: 'e-n03-dpdp', source: 'n03', target: 'p-dpdp', label: 'complements' },
  { id: 'e-n04-spac', source: 'n04', target: 'p-spac', label: 'under' },
  { id: 'e-n05-cgst', source: 'n05', target: 'p-cgst', label: 'amends' },
  { id: 'e-n09-w', source: 'n09', target: 'p-women', label: 'enacts' },
  { id: 'e-n06-eb', source: 'n06', target: 'p-eb', label: 'concerns' },
  { id: 'e-n12-ndc', source: 'n12', target: 'p-ndc', label: 'updates' },
  { id: 'e-n12-panch', source: 'n12', target: 'p-panch', label: 'extends' },
  { id: 'e-n11-panch', source: 'n11', target: 'p-panch', label: 'implements' },
  { id: 'e-n11-sdg7', source: 'n11', target: 'p-sdg7', label: 'supports' },
  { id: 'e-n13-ld', source: 'n13', target: 'p-ld', label: 'operationalises' },

  // Concept -> Concept / cross-link
  { id: 'e-cl-r', source: 'c-climate', target: 'c-renewable', label: 'drives' },
  { id: 'e-cl-sdg', source: 'c-climate', target: 'c-sdg', label: 'aligns with' },
  { id: 'e-ai-gov', source: 'c-ai-governance', target: 'p-dpdp', label: 'linked to' },

  // News -> News (related articles)
  { id: 'e-n01-09', source: 'n01', target: 'n09', label: 'related constitutional reform' },
  { id: 'e-n01-06', source: 'n01', target: 'n06', label: 'related policy debate' },
  { id: 'e-n09-06', source: 'n09', target: 'n06', label: 'shared body — Parliament/EC' },
  { id: 'e-n02-05', source: 'n02', target: 'n05', label: 'both affect economy' },
  { id: 'e-n02-08', source: 'n02', target: 'n08', label: 'same theme' },
  { id: 'e-n05-08', source: 'n05', target: 'n08', label: 'both macroeconomy' },
  { id: 'e-n03-04', source: 'n03', target: 'n04', label: 'both S&T governance' },
  { id: 'e-n03-07', source: 'n03', target: 'p-dpdp', label: 'complements' },
  { id: 'e-n11-12', source: 'n11', target: 'n12', label: 'shared climate target' },
  { id: 'e-n12-13', source: 'n12', target: 'n13', label: 'same climate framework' },
  { id: 'e-n11-13', source: 'n11', target: 'n13', label: 'climate finance link' },
  { id: 'e-n10-05', source: 'n10', target: 'n05', label: 'trade-tax link' },
]

// Default focused subset (used when an article is selected)
export const buildFocusedGraph = (articleId) => {
  const relatedEdges = GRAPH_EDGES.filter((e) => e.source === articleId || e.target === articleId)
  const nodeIds = new Set([articleId])
  relatedEdges.forEach((e) => {
    nodeIds.add(e.source)
    nodeIds.add(e.target)
  })
  // also include one-hop neighbours' direct links for richer context
  const neighbourEdges = GRAPH_EDGES.filter((e) =>
    nodeIds.has(e.source) && nodeIds.has(e.target),
  )
  return {
    nodes: GRAPH_NODES.filter((n) => nodeIds.has(n.id)),
    edges: relatedEdges.concat(neighbourEdges).filter(
      (e, i, arr) => arr.findIndex((x) => x.id === e.id) === i,
    ),
  }
}
