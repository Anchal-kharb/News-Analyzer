import { useMemo, useState, useCallback, useEffect } from 'react'
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  MarkerType,
} from 'reactflow'
import 'reactflow/dist/style.css'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { GRAPH_NODES, GRAPH_EDGES, buildFocusedGraph } from '../data/graph'
import { getNewsById } from '../data/news'
import { nodeTypes, LEGEND } from '../components/GraphNodes'
import { Network, X, ArrowRight, Filter, Maximize2, BookOpen } from 'lucide-react'
import { CATEGORIES } from '../data/config'
import { cx } from '../utils/format'
import { useTheme } from '../context/ThemeContext'

const RF_COLORS = {
  day: { bg: '#E8E8E8', edge: '#B0B0B0', mask: 'rgba(255,255,255,0.7)', news: '#000000', org: '#4D4D4D', concept: '#7D7D7D', other: '#B0B0B0' },
  dark: { bg: '#181818', edge: '#7D7D7D', mask: 'rgba(0,0,0,0.65)', news: '#FFFFFF', org: '#B0B0B0', concept: '#7D7D7D', other: '#4D4D4D' },
  eye: { bg: '#E8DEC6', edge: '#BAA882', mask: 'rgba(245,236,216,0.7)', news: '#4D4D4D', org: '#7D7D7D', concept: '#7D7D7D', other: '#B0B0B0' },
}

const styledEdges = (edges, rf) =>
  edges.map((e) => ({
    ...e,
    type: 'smoothstep',
    animated: false,
    markerEnd: { type: MarkerType.ArrowClosed, color: rf.edge },
    label: e.label,
    labelStyle: { fontSize: 10, fill: rf.edge, fontWeight: 500 },
    labelBgStyle: { fill: rf.bg, fillOpacity: 0.92 },
    labelBgPadding: [4, 2],
    labelBgBorderRadius: 4,
    style: { stroke: rf.edge, strokeWidth: 1.5 },
  }))

export default function KnowledgeMap() {
  const { articleId } = useParams()
  const navigate = useNavigate()
  const { theme } = useTheme()
  const rf = RF_COLORS[theme] || RF_COLORS.day
  const [scope, setScope] = useState(articleId ? 'focused' : 'all')
  const [selectedNode, setSelectedNode] = useState(null)
  const [filterCats, setFilterCats] = useState([])
  const [dateRange, setDateRange] = useState('all')

  const initial = useMemo(() => {
    if (articleId) {
      const g = buildFocusedGraph(articleId)
      return { nodes: g.nodes, edges: styledEdges(g.edges, rf) }
    }
    return { nodes: GRAPH_NODES, edges: styledEdges(GRAPH_EDGES, rf) }
  }, [articleId])

  const [nodes, setNodes, onNodesChange] = useNodesState(initial.nodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initial.edges)

  useEffect(() => {
    let g
    if (scope === 'focused' && articleId) {
      g = buildFocusedGraph(articleId)
    } else {
      g = { nodes: GRAPH_NODES, edges: GRAPH_EDGES }
    }
    setNodes(g.nodes)
    setEdges(styledEdges(g.edges, rf))
    setSelectedNode(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scope, articleId])

  useEffect(() => {
    let working =
      scope === 'focused' && articleId
        ? buildFocusedGraph(articleId)
        : { nodes: GRAPH_NODES, edges: GRAPH_EDGES }
    if (filterCats.length) {
      const filteredNodes = working.nodes.filter((n) => {
        if (n.type !== 'newsNode') return true
        const article = getNewsById(n.data.articleId)
        return article && filterCats.includes(article.category)
      })
      const validIds = new Set(filteredNodes.map((n) => n.id))
      const filteredEdges = working.edges.filter((e) => validIds.has(e.source) && validIds.has(e.target))
      working = { nodes: filteredNodes, edges: filteredEdges }
    }
    if (dateRange !== 'all') {
      const cutoff = dateRange === '30' ? '2026-10-25' : '2026-11-10'
      const filteredNodes = working.nodes.filter((n) => {
        if (n.type !== 'newsNode') return true
        const article = getNewsById(n.data.articleId)
        return article && article.publishedDate >= cutoff
      })
      const validIds = new Set(filteredNodes.map((n) => n.id))
      const filteredEdges = working.edges.filter((e) => validIds.has(e.source) && validIds.has(e.target))
      working = { nodes: filteredNodes, edges: filteredEdges }
    }
    setNodes(working.nodes)
    setEdges(styledEdges(working.edges, rf))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterCats, dateRange, scope, articleId])

  const onNodeClick = useCallback((_, node) => {
    setSelectedNode(node)
  }, [])

  const focusArticle = getNewsById(articleId)

  return (
    <div className="container-page py-10">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="label-text mb-1">Knowledge Roadmap</p>
          <h1 className="section-title">
            {focusArticle ? 'Connected story' : 'AI Knowledge Graph'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-smoke">
            {focusArticle
              ? `Visualising verified relationships around: "${focusArticle.headline}".`
              : 'An interactive graph of how news events, concepts, organisations and policies interconnect. Click any node to explore.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setScope('all')}
            className={cx('btn-ghost', scope === 'all' && 'border-ink bg-offwhite')}
          >
            <Network className="h-4 w-4" /> Full graph
          </button>
          {articleId && (
            <button
              onClick={() => setScope('focused')}
              className={cx('btn-ghost', scope === 'focused' && 'border-ink bg-offwhite')}
            >
              <Maximize2 className="h-4 w-4" /> Focused
            </button>
          )}
          {!articleId && (
            <Link to="/explore" className="btn-ghost">
              <BookOpen className="h-4 w-4" /> Pick an article to focus
            </Link>
          )}
        </div>
      </div>

      <div className="card mb-5 flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 text-sm font-medium text-ink">
          <Filter className="h-4 w-4" /> Filters:
        </div>
        <div className="flex flex-wrap gap-1.5">
          <span className="text-xs text-mist self-center">Category:</span>
          {CATEGORIES.slice(0, 7).map((c) => {
            const active = filterCats.includes(c.id)
            return (
              <button
                key={c.id}
                onClick={() =>
                  setFilterCats((f) => (active ? f.filter((x) => x !== c.id) : [...f, c.id]))
                }
                className={cx('chip', active && 'border-ink bg-ink text-paper')}
              >
                {c.name}
              </button>
            )
          })}
          {filterCats.length > 0 && (
            <button onClick={() => setFilterCats([])} className="text-xs text-smoke hover:text-ink">
              Clear
            </button>
          )}
        </div>
        <div className="flex items-center gap-2 sm:ml-auto">
          <span className="text-xs text-mist">Date:</span>
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs text-ink focus:outline-none"
          >
            <option value="all">All dates</option>
            <option value="30">Last ~30 days</option>
            <option value="15">Last ~15 days</option>
          </select>
        </div>
      </div>

      <div className="card relative h-[640px] w-full overflow-hidden">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.15 }}
          minZoom={0.2}
          maxZoom={2}
          proOptions={{ hideAttribution: true }}
        >
          <Background color={rf.bg} gap={24} size={1} />
          <Controls showInteractive={false} />
          <MiniMap
            nodeColor={(n) => {
              if (n.type === 'newsNode') return rf.news
              if (n.type === 'orgNode') return rf.org
              if (n.type === 'conceptNode') return rf.concept
              return rf.other
            }}
            maskColor={rf.mask}
            pannable
          />
        </ReactFlow>

        <div className="pointer-events-none absolute left-4 top-4 z-10 card p-3">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-mist">Legend</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
            {LEGEND.map((l) => {
              const Icon = l.icon
              return (
                <div key={l.label} className="flex items-center gap-1.5 text-xs text-smoke">
                  <div className={cx('grid h-5 w-5 place-items-center', l.bg, l.shape)}>
                    <Icon className="h-3 w-3" />
                  </div>
                  {l.label}
                </div>
              )
            })}
          </div>
        </div>

        {selectedNode && (
          <NodeInspector node={selectedNode} onClose={() => setSelectedNode(null)} navigate={navigate} />
        )}
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div className="card p-6">
          <h3 className="text-base font-semibold text-ink">How relationships are built</h3>
          <p className="mt-2 text-sm text-smoke">
            The AI extracts entities (organisations, policies, concepts) and relations directly from
            article content and verified background knowledge. Edges are only drawn where a source-supported
            relationship exists — the graph never invents connections.
          </p>
          <div className="mt-4 space-y-2 text-xs text-mist">
            <p>• <span className="text-smoke">News → Concept</span> — what the article illustrates.</p>
            <p>• <span className="text-smoke">News → Organization</span> — the deciding / executing body.</p>
            <p>• <span className="text-smoke">News → Policy</span> — the act, scheme or framework involved.</p>
            <p>• <span className="text-smoke">News ↔ News</span> — shared theme or governing body.</p>
          </div>
        </div>
        <div className="card p-6">
          <h3 className="text-base font-semibold text-ink">Try these paths</h3>
          <ul className="mt-3 space-y-2">
            {['n01', 'n11', 'n03', 'n06'].map((id) => {
              const a = getNewsById(id)
              return (
                <li key={id}>
                  <Link
                    to={`/knowledge-map/${id}`}
                    className="group flex items-center justify-between rounded-lg border border-line px-3 py-2.5 text-sm transition-colors hover:bg-offwhite"
                  >
                    <span className="font-medium text-ink">{a.headline}</span>
                    <ArrowRight className="h-4 w-4 text-mist transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </div>
  )
}

function NodeInspector({ node, onClose, navigate }) {
  const article = node.data.articleId ? getNewsById(node.data.articleId) : null
  const kind = node.type === 'newsNode' ? 'News article' : node.data.kind || node.type

  return (
    <div className="absolute bottom-4 right-4 z-10 w-72 card p-4 animate-fade-in">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-mist">{kind}</p>
          <p className="mt-1 text-sm font-semibold leading-snug text-ink">{node.data.label}</p>
        </div>
        <button onClick={onClose} className="text-mist hover:text-ink" aria-label="Close inspector">
          <X className="h-4 w-4" />
        </button>
      </div>

      {article ? (
        <div className="mt-3 space-y-2.5">
          <p className="line-clamp-3 text-xs text-smoke">{article.summary}</p>
          <div className="flex flex-wrap gap-1">
            {article.tags.slice(0, 3).map((t) => (
              <span key={t} className="chip text-[10px]">{t}</span>
            ))}
          </div>
          <button
            onClick={() => navigate(`/news/${article.id}`)}
            className="btn-primary w-full text-xs"
          >
            Open full article <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <p className="mt-3 text-xs text-smoke">
          This is a {kind.toLowerCase()} node. Click a connected <strong>News</strong> node to view its
          full article and exam insights.
        </p>
      )}
    </div>
  )
}
