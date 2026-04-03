import { useNavigate } from 'react-router-dom';

function formatPop(n) {
  if (n >= 1_000_000_000) return (n / 1_000_000_000).toFixed(1) + 'B';
  if (n >= 1_000_000)     return (n / 1_000_000).toFixed(1) + 'M';
  if (n >= 1_000)         return (n / 1_000).toFixed(0) + 'K';
  return n?.toLocaleString() ?? '—';
}

export default function CountryCard({ country }) {
  const navigate = useNavigate();
  const capital = country.capital?.[0] ?? '—';

  return (
    <div
      className="country-card"
      onClick={() => navigate(`/country/${encodeURIComponent(country.name.common)}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/country/${encodeURIComponent(country.name.common)}`)}
      aria-label={`View details for ${country.name.common}`}
    >
      <div className="card-flag-wrap">
        <img
          src={country.flags?.svg || country.flags?.png}
          alt={country.flags?.alt || `Flag of ${country.name.common}`}
          loading="lazy"
        />
        {country.region && (
          <span className="card-region-badge">{country.region}</span>
        )}
      </div>

      <div className="card-body">
        <h2 className="card-name">{country.name.common}</h2>
        <div className="card-meta">
          <span>⊙ {capital}</span>
          <span>⊕ {formatPop(country.population)}</span>
        </div>
        <div className="card-arrow">
          <span>Explore</span>
          <span>→</span>
        </div>
      </div>
    </div>
  );
}
