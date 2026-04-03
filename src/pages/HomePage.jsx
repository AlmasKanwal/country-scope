import { useState, useMemo, useEffect } from 'react';
import Header from '../components/Header';
import CountryCard from '../components/CountryCard';
import Pagination from '../components/Pagination';
import { useCountries } from '../hooks/useCountries';

const PER_PAGE = 20;

export default function HomePage() {
  const { countries, loading, error } = useCountries();
  const [query, setQuery]     = useState('');
  const [page, setPage]       = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return countries;
    return countries.filter(c =>
      c.name.common.toLowerCase().includes(q) ||
      c.name.official?.toLowerCase().includes(q) ||
      c.region?.toLowerCase().includes(q) ||
      c.subregion?.toLowerCase().includes(q)
    );
  }, [countries, query]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const pageItems  = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  // Reset to page 1 when query changes
  useEffect(() => { setPage(1); }, [query]);

  return (
    <>
      <Header count={countries.length} />

      <main className="main-wrap">
        {/* Hero */}
        <section className="hero">
          <p className="hero-eyebrow">World Atlas</p>
          <h1 className="hero-title">
            Explore Every<br /><em>Nation</em> on Earth
          </h1>
          <p className="hero-subtitle">
            Discover flags, capitals, populations and rich cultural detail
            for all {countries.length || 250}+ countries and territories.
          </p>

          {/* Search */}
          <div className="search-wrap">
            <input
              className="search-input"
              type="search"
              placeholder="Search by name, region, subregion…"
              value={query}
              onChange={e => setQuery(e.target.value)}
              aria-label="Search countries"
            />
            <span className="search-icon">⊕</span>
            {query && (
              <p className="search-count">
                {filtered.length} result{filtered.length !== 1 ? 's' : ''} for "{query}"
              </p>
            )}
          </div>
        </section>

        {/* States */}
        {loading && (
          <div className="loading-state" role="status" aria-live="polite">
            <div className="loader-globe" aria-hidden="true" />
            <p>Loading the world…</p>
          </div>
        )}

        {error && (
          <div className="error-state" role="alert">
            <h2>Something went wrong</h2>
            <p>{error}</p>
            <button className="btn-retry" onClick={() => window.location.reload()}>
              Try again
            </button>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="empty-state">
            <h3>No countries found</h3>
            <p>Try a different search term.</p>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <>
            <div className="countries-grid" role="list">
              {pageItems.map(country => (
                <div key={country.cca3 || country.name.common} role="listitem">
                  <CountryCard country={country} />
                </div>
              ))}
            </div>

            <Pagination
              current={page}
              total={totalPages}
              onChange={p => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            />
          </>
        )}
      </main>

      <footer className="site-footer">
        Atlas · Data from REST Countries API · {new Date().getFullYear()}
      </footer>
    </>
  );
}
