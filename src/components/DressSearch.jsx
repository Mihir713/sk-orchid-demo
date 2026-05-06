import { useState, useMemo } from 'react'
import { Search, Tag, Filter, X } from 'lucide-react'

// ---- Shared dress store (same localStorage key as admin dashboard) ----
const STORAGE_KEY = "aa_dresses"

const SEED_DRESSES = [
  { id: 1, name: "Blue Silver Embroidered Wedding Gown", image: "", colour: "Blue", type: "Gown", occasion: "Wedding", embroidery: "Silver Embroidery", length: "Floor-Length", description: "A stunning floor-length blue gown with intricate silver embroidery. Perfect for a winter wedding.", price: 899.99, tags: ["wedding", "bridal", "silver", "embroidered", "long", "elegant"] },
  { id: 2, name: "Red Gold Bridal Lehenga", image: "", colour: "Red", type: "Lehenga", occasion: "Wedding", embroidery: "Gold Embroidery", length: "Floor-Length", description: "Traditional red lehenga with heavy gold embroidery. A classic bridal choice.", price: 1299.00, tags: ["bridal", "red", "gold", "heavy", "traditional"] },
  { id: 3, name: "Pink Mirror Work Sharara", image: "", colour: "Pink", type: "Sharara", occasion: "Mehndi", embroidery: "Mirror Work", length: "Ankle-Length", description: "Bright pink sharara set with colourful mirror work. Fun and festive for mehndi functions.", price: 499.99, tags: ["mehndi", "pink", "mirror work", "festive"] },
  { id: 4, name: "Gold Beadwork Reception Gown", image: "", colour: "Gold", type: "Gown", occasion: "Reception", embroidery: "Beadwork", length: "Floor-Length", description: "Luxurious gold gown with intricate beadwork. Perfect for a grand reception entrance.", price: 1099.00, tags: ["reception", "gold", "beadwork", "luxury"] },
  { id: 5, name: "White Casual Anarkali", image: "", colour: "White", type: "Anarkali", occasion: "Casual", embroidery: "Light Embroidery", length: "Long", description: "Elegant white anarkali with light thread embroidery. Comfortable for everyday wear.", price: 149.99, tags: ["casual", "white", "light", "everyday"] },
  { id: 6, name: "Green Organza Saree", image: "", colour: "Green", type: "Saree", occasion: "Party", embroidery: "Sequins", length: "Floor-Length", description: "Beautiful green organza saree with subtle sequin work. Perfect for parties.", price: 349.99, tags: ["party", "green", "saree", "sequins", "organza"] },
  { id: 7, name: "Black Heavy Embroidery Salwar Suit", image: "", colour: "Black", type: "Salwar Suit", occasion: "Formal", embroidery: "Heavy Embroidery", length: "Long", description: "Elegant black salwar suit with heavy embroidery. Ideal for formal events.", price: 399.99, tags: ["formal", "black", "heavy embroidery", "elegant"] },
  { id: 8, name: "Navy Indo-Western Crop Set", image: "", colour: "Navy", type: "Crop Top & Skirt", occasion: "Party", embroidery: "Thread Work", length: "Medium", description: "Trendy navy blue crop top and skirt set with delicate thread work. Modern and chic.", price: 279.99, tags: ["party", "navy", "crop top", "thread work", "modern"] },
];

/** Get dresses from localStorage (shared with admin dashboard) */
function getDresses() {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) try { return JSON.parse(stored) } catch {}
  // First visit — seed
  localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_DRESSES))
  return [...SEED_DRESSES]
}

/** Normalise text for comparison */
function normalise(text) {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, "").trim();
}

/** Score a dress against a query (keyword matching) */
function scoreDress(dress, queryWords) {
  if (!queryWords.length) return 0;
  const searchText = normalise([dress.colour, dress.type, dress.occasion, dress.embroidery, dress.length, dress.description, ...(dress.tags || []), dress.name].join(" "));
  const matches = queryWords.filter(w => searchText.includes(w)).length;
  const exactBonus = searchText.includes(queryWords.join(" ")) ? 5 : 0;
  return matches + exactBonus;
}

function searchDresses(dresses, query) {
  const trimmed = (query || "").trim();
  if (!trimmed) return dresses;
  const words = normalise(trimmed).split(/\s+/).filter(w => w.length > 1);
  if (!words.length) return dresses;
  return dresses.map(d => ({ dress: d, score: scoreDress(d, words) }))
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(s => s.dress);
}

/* ---- Sub-components for readability ---- */

function FilterSelect({ label, options, value, onChange, allLabel = "All", formatOption }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[0.7rem] font-semibold uppercase tracking-wider text-warm-black/50">{label}</label>
      <select value={value} onChange={e => onChange(e.target.value)}
        className="w-full px-3 py-2.5 rounded-lg border border-gold-pale/40 bg-cream text-warm-black text-sm focus:outline-none focus:border-gold transition-colors cursor-pointer">
        <option value="">{allLabel}</option>
        {options.map(o => <option key={o} value={o}>{formatOption ? formatOption(o) : o}</option>)}
      </select>
    </div>
  )
}

function DressCard({ dress, onViewDetails }) {
  return (
    <article onClick={() => onViewDetails(dress)}
      className="bg-white rounded-2xl overflow-hidden shadow-lg shadow-gold/5 card-hover border border-gold-pale/30 cursor-pointer">
      {/* Image / placeholder */}
      {dress.image ? (
        <img src={dress.image} alt={dress.name} className="w-full h-72 object-cover bg-cream" loading="lazy" />
      ) : (
        <div className="w-full h-72 flex items-center justify-center bg-gradient-to-br from-gold-pale/30 to-cream text-warm-black/30 text-sm">📷 No Image</div>
      )}
      <div className="p-5">
        <h3 className="font-heading text-lg font-bold text-warm-black mb-2">{dress.name}</h3>
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {[dress.colour, dress.occasion, dress.embroidery, dress.length].filter(Boolean).map(t => (
            <span key={t} className="px-2.5 py-0.5 rounded-full bg-cream text-warm-black/60 text-[0.7rem] font-medium">{t}</span>
          ))}
        </div>
        {/* Price */}
        {dress.price != null && dress.price > 0 && (
          <div className="font-heading text-xl font-bold text-gold mb-2">${Number(dress.price).toFixed(2)}</div>
        )}
        <p className="text-warm-black/60 text-sm leading-relaxed line-clamp-2 mb-4">{dress.description}</p>
        <button onClick={e => { e.stopPropagation(); onViewDetails(dress); }}
          className="text-gold font-medium text-sm border border-gold/30 px-4 py-1.5 rounded-lg hover:bg-gold hover:text-white transition-all duration-300">
          View Details
        </button>
      </div>
    </article>
  )
}

function DetailModal({ dress, onClose }) {
  if (!dress) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl relative" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-warm-black/40 hover:text-warm-black transition-colors"><X size={20} /></button>
        {dress.image && <img src={dress.image} alt={dress.name} className="w-full max-h-80 object-cover rounded-xl mb-4 bg-cream" />}
        <h2 className="font-heading text-2xl font-bold text-warm-black mb-3">{dress.name}</h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {[dress.colour, dress.type, dress.occasion, dress.embroidery, dress.length].filter(Boolean).map(t => (
            <span key={t} className="px-3 py-1 rounded-full bg-gold-pale/50 text-warm-black/70 text-xs font-medium">{t}</span>
          ))}
        </div>
        {dress.price != null && dress.price > 0 && (
          <div className="font-heading text-2xl font-bold text-gold mb-3">${Number(dress.price).toFixed(2)}</div>
        )}
        <p className="text-warm-black/70 leading-relaxed mb-3">{dress.description}</p>
        {dress.tags?.length > 0 && (
          <p className="text-warm-black/40 text-xs"><Tag size={12} className="inline mr-1" />{dress.tags.join(", ")}</p>
        )}
      </div>
    </div>
  )
}

/* ---- Main export ---- */
export default function DressSearch() {
  const [query, setQuery] = useState("")
  const [filters, setFilters] = useState({ colour: "", occasion: "", embroidery: "", length: "", type: "", maxPrice: "" })
  const [selectedDress, setSelectedDress] = useState(null)

  const allDresses = useMemo(() => getDresses(), [])

  // Derive unique filter options from dresses
  const filterOptions = useMemo(() => {
    const pick = (key) => [...new Set(allDresses.map(d => d[key]).filter(Boolean))].sort()
    return {
      colour: pick("colour"),
      occasion: pick("occasion"),
      embroidery: pick("embroidery"),
      length: pick("length"),
      type: pick("type"),
      priceRanges: [100, 200, 300, 500, 800, 1000, 1500, 2000],
    }
  }, [allDresses])

  // Apply text search + dropdown filters
  const results = useMemo(() => {
    const textResults = searchDresses(allDresses, query)
    return textResults.filter(d => {
      const f = filters
      if (f.colour && d.colour?.toLowerCase() !== f.colour.toLowerCase()) return false
      if (f.occasion && d.occasion?.toLowerCase() !== f.occasion.toLowerCase()) return false
      if (f.embroidery && d.embroidery?.toLowerCase() !== f.embroidery.toLowerCase()) return false
      if (f.length && d.length?.toLowerCase() !== f.length.toLowerCase()) return false
      if (f.type && d.type?.toLowerCase() !== f.type.toLowerCase()) return false
      if (f.maxPrice) {
        const max = parseFloat(f.maxPrice)
        if (d.price == null || d.price > max) return false
      }
      return true
    })
  }, [query, filters])

  const updateFilter = (key, value) => setFilters(prev => ({ ...prev, [key]: value }))
  const clearFilters = () => setFilters({ colour: "", occasion: "", embroidery: "", length: "", type: "", maxPrice: "" })

  return (
    <>
      <section id="dress-search" className="py-24 md:py-32 bg-gradient-to-b from-white to-cream relative">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-12">
            <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">Find Your Dress</span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-warm-black mt-3 mb-4">
              Search Our <span className="text-gold">Collection</span>
            </h2>
            <p className="text-warm-black/60 text-lg max-w-xl mx-auto">
              Describe the dress you're looking for — colour, embroidery, occasion, anything.
            </p>
          </div>

          {/* Search bar */}
          <div className="flex gap-3 max-w-xl mx-auto mb-8">
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-warm-black/30" />
              <input type="text" value={query} onChange={e => setQuery(e.target.value)} placeholder='e.g. "bluish wedding gown with silver embroidery"'
                className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gold-pale/40 bg-white text-warm-black text-sm focus:outline-none focus:border-gold transition-colors placeholder:text-warm-black/30" />
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-2xl p-6 shadow-lg shadow-gold/5 border border-gold-pale/30 mb-8">
            <div className="flex items-center gap-2 mb-4 text-warm-black/50 text-sm font-medium">
              <Filter size={16} /> Filters
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <FilterSelect label="Colour" options={filterOptions.colour} value={filters.colour} onChange={v => updateFilter("colour", v)} />
              <FilterSelect label="Occasion" options={filterOptions.occasion} value={filters.occasion} onChange={v => updateFilter("occasion", v)} />
              <FilterSelect label="Embroidery" options={filterOptions.embroidery} value={filters.embroidery} onChange={v => updateFilter("embroidery", v)} />
              <FilterSelect label="Length" options={filterOptions.length} value={filters.length} onChange={v => updateFilter("length", v)} />
              <FilterSelect label="Dress Type" options={filterOptions.type} value={filters.type} onChange={v => updateFilter("type", v)} />
              <FilterSelect label="Max Price" options={filterOptions.priceRanges} allLabel="Any Price" formatOption={v => `Under $${v}`} value={filters.maxPrice} onChange={v => updateFilter("maxPrice", v)} />
            </div>
            <button onClick={clearFilters} className="mt-4 text-sm text-warm-black/40 hover:text-gold transition-colors">Clear Filters</button>
          </div>

          {/* Results count */}
          <p className="text-sm text-warm-black/50 mb-6 text-center">
            {results.length > 0 ? `Showing ${results.length} dress${results.length !== 1 ? "es" : ""}` : ""}
          </p>

          {/* Grid */}
          {results.length === 0 ? (
            <div className="text-center py-16 text-warm-black/40">
              <p className="text-lg">No dresses match your search.</p>
              <p className="text-sm mt-1">Try different keywords or clear the filters.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {results.map(dress => (
                <DressCard key={dress.id} dress={dress} onViewDetails={setSelectedDress} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Detail modal */}
      {selectedDress && <DetailModal dress={selectedDress} onClose={() => setSelectedDress(null)} />}
    </>
  )
}
