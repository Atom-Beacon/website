import { Building2, ExternalLink, MapPin, ArrowRight, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { companies, type Company } from "@/data/companies";

export { companies };
export type { Company };

/* @todo:
   - Add a "Fusion Pioneers" subsection for fusion-focused companies
   - Add geographic filtering (Americas, Europe, Asia)
   - Add pure-play vs conglomerate toggle
*/

const Business = () => (
  <div className="container py-12">
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center gap-3 mb-2">
        <Building2 className="h-8 w-8 text-primary" />
        <h1 className="font-heading text-4xl font-bold text-foreground">Nuclear Energy Companies</h1>
      </div>
      <p className="text-muted-foreground mb-4 text-lg">
        The companies driving nuclear innovation — from uranium mining to advanced reactor design. Pure-play nuclear companies are highlighted.
      </p>
      <p className="text-sm text-muted-foreground mb-12">
        Each company has a <Link to="/companies" className="text-primary hover:underline">dedicated investor profile</Link> with market data, funding history, and press releases.
      </p>

      <div className="space-y-10">
        {companies.map((company, i) => (
          <article
            key={company.name}
            className="retro-card animate-fade-in-up opacity-0"
            style={{ animationDelay: `${i * 0.05}s`, animationFillMode: 'forwards' }}
          >
            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="font-heading text-2xl font-bold text-foreground">{company.name}</h2>
                  {company.purePlay && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">Pure Nuclear</span>
                  )}
                  {company.isPublic && company.ticker && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-secondary/50 text-foreground font-mono font-medium">
                      {company.exchange}: {company.ticker}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" />
                  {company.hq}
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <Link
                  to={`/companies/${company.slug}`}
                  className="inline-flex items-center gap-1 text-sm text-primary hover:underline font-medium"
                >
                  <TrendingUp className="h-3.5 w-3.5" />
                  Investor Profile
                </Link>
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-primary hover:underline font-medium"
                >
                  Official Website <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium mb-2">{company.focus}</p>

            <div className="space-y-3 mb-4">
              <p className="text-muted-foreground leading-relaxed">{company.description}</p>
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-1">What Makes Them Exciting</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{company.exciting}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-1">Challenges</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{company.challenges}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <h3 className="text-sm font-semibold text-foreground mb-2">Recent Headlines</h3>
              <ul className="space-y-1.5">
                {company.recentNews.map((news, j) => (
                  <li key={j}>
                    <a
                      href={news.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline inline-flex items-start gap-1"
                    >
                      <ArrowRight className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                      {news.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 retro-card bg-primary/5">
        <h3 className="font-heading text-xl font-semibold text-foreground mb-3">About This Page</h3>
        <p className="text-muted-foreground leading-relaxed text-sm">
          This page provides an overview of key companies in the nuclear energy sector. Company information is compiled from public sources including company websites, SEC filings, press releases, and industry reports. News headlines link to company newsrooms — visit their sites for the latest updates. <strong>This is not investment advice.</strong> For the most current information, always refer to official company communications and regulatory filings.
        </p>
      </div>
    </div>
  </div>
);

export default Business;
