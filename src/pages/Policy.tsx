import { useEffect, useState } from "react";
import { ExternalLink, Search, Loader2, RefreshCw } from "lucide-react";

interface PolicyItem {
  id: string;
  source: string;
  type: string;
  title: string;
  url: string;
  published_at: string;
  summary: string;
  tags: string[];
}

interface PolicyMeta {
  tracker_name: string;
  version: number;
  generated_at: string;
  last_check_start: string;
  last_check_end: string;
  sources: string[];
}

interface PolicyFeed {
  meta: PolicyMeta;
  items: PolicyItem[];
}

const SOURCE_LABELS: Record<string, string> = {
  federal_register: "Federal Register",
  white_house: "White House",
  doe: "DOE",
  nrc: "NRC",
  govinfo: "GovInfo",
  iaea: "IAEA",
  oecd_nea: "OECD-NEA",
  euratom: "EURATOM",
  onr: "ONR (UK)",
};

const labelFor = (key: string) =>
  SOURCE_LABELS[key] ?? key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const formatDate = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
};

const Policy = () => {
  const [feed, setFeed] = useState<PolicyFeed | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedSource, setSelectedSource] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");

  const loadFeed = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(`/data/policy-tracker.json?t=${Date.now()}`);
      if (!res.ok) throw new Error("Failed to load");
      const data = (await res.json()) as PolicyFeed;
      setFeed(data);
    } catch {
      setError(true);
      setFeed(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFeed();
  }, []);

  const items = feed?.items ?? [];
  const sources = feed?.meta.sources?.length
    ? feed.meta.sources
    : Array.from(new Set(items.map((i) => i.source)));

  const filtered = items
    .filter((item) => {
      const matchesSource = selectedSource === "all" || item.source === selectedSource;
      const term = searchTerm.toLowerCase();
      const matchesSearch =
        item.title.toLowerCase().includes(term) ||
        (item.summary ?? "").toLowerCase().includes(term) ||
        item.tags.some((t) => t.toLowerCase().includes(term));
      return matchesSource && matchesSearch;
    })
    .sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime());

  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-start justify-between gap-4 mb-2">
          <h1 className="font-heading text-4xl font-bold text-foreground">Global Nuclear Policy Monitor</h1>
          <button
            onClick={loadFeed}
            disabled={loading}
            className="shrink-0 mt-1 p-2 rounded-md bg-muted text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors disabled:opacity-50"
            aria-label="Refresh policy monitor"
          >
            <RefreshCw className={`h-5 w-5 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
        <p className="text-muted-foreground mb-2">
          Executive actions, regulatory notices, and international agency updates tracked across governments and
          nuclear oversight bodies worldwide.
        </p>
        {feed && (
          <p className="text-xs text-muted-foreground mb-8">
            Last updated {formatDate(feed.meta.generated_at)} · Tracking {sources.length} sources · {items.length}{" "}
            entries
          </p>
        )}

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search policy updates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 font-body"
          />
        </div>

        {/* Source filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setSelectedSource("all")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              selectedSource === "all"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-border"
            }`}
          >
            All
          </button>
          {sources.map((src) => (
            <button
              key={src}
              onClick={() => setSelectedSource(src)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedSource === src
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-border"
              }`}
            >
              {labelFor(src)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 text-primary animate-spin" />
            <span className="ml-3 text-muted-foreground">Loading policy updates...</span>
          </div>
        ) : error ? (
          <p className="text-center py-12 text-muted-foreground">
            The policy monitor file could not be loaded. Try refreshing.
          </p>
        ) : filtered.length === 0 ? (
          <p className="text-center py-12 text-muted-foreground">No policy updates match your criteria.</p>
        ) : (
          <div className="space-y-4">
            {filtered.map((item) => (
              <article key={item.id} className="retro-card hover:scale-[1.01] transition-transform">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-xs font-medium px-2 py-1 rounded bg-primary/10 text-primary">
                        {labelFor(item.source)}
                      </span>
                      <span className="text-xs font-medium px-2 py-1 rounded bg-secondary/20 text-foreground capitalize">
                        {item.type.replace(/_/g, " ")}
                      </span>
                      <span className="text-xs text-muted-foreground">{formatDate(item.published_at)}</span>
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      {item.summary?.trim() ? item.summary : "No summary provided — open the source document for details."}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {item.tags.map((tag) => (
                        <span key={tag} className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 p-2 rounded-md bg-muted text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                    aria-label={`Open source document: ${item.title}`}
                  >
                    <ExternalLink className="h-5 w-5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-8 p-4 rounded-lg bg-muted text-center">
          <p className="text-sm text-muted-foreground">
            📜 Entries come from a locally maintained tracker file. Links open the original agency document in a new tab.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Policy;
