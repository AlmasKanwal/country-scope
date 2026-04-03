import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Header from '../components/Header';

function fmt(n) {
  if (n == null) return '—';
  return n.toLocaleString();
}

function getLanguages(langs) {
  if (!langs) return '—';
  return Object.values(langs).join(', ');
}

function getCurrencies(curr) {
  if (!curr) return '—';
  return Object.values(curr).map(c => `${c.name}${c.symbol ? ` (${c.symbol})` : ''}`).join(', ');
}

function getNativeName(name) {
  if (!name?.nativeName) return null;
  const first = Object.values(name.nativeName)[0];
  return first?.common || first?.official || null;
}

export default function CountryDetailPage() {
  const { name }    = useParams();
  const navigate    = useNavigate();
  const [country, setCountry]       = useState(null);
  const [borders, setBorders]       = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchDetail() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(
          `https://restcountries.com/v3.1/name/${encodeURIComponent(name)}?fullText=true`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error('Country not found');
        const data = await res.json();
        const c = data[0];
        setCountry(c);

        // Fetch border names
        if (c.borders?.length) {
          const borderRes = await fetch(
            `https://restcountries.com/v3.1/alpha?codes=${c.borders.join(',')}&fields=name,cca3`,
            { signal: controller.signal }
          );
          if (borderRes.ok) {
            const bd = await borderRes.json();
            setBorders(bd);
          }
        }
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchDetail();
    return () => controller.abort();
  }, [name]);

  return (
    <>
      <Header />

      <main className="main-wrap">
        {loading && (
          <div className="loading-state" role="status">
            <div className="loader-globe" />
            <p>Fetching details…</p>
          </div>
        )}

        {error && (
          <div className="error-state" role="alert">
            <h2>Not Found</h2>
            <p>{error}</p>
            <button className="btn-retry" onClick={() => navigate('/')}>
              Back to Home
            </button>
          </div>
        )}

        {!loading && !error && country && (
          <div className="detail-page">
            <button className="detail-back" onClick={() => navigate(-1)}>
              ← Back
            </button>

            <div className="detail-hero">
              {/* Flag Column */}
              <div className="detail-flag-col">
                <img
                  className="detail-flag"
                  src={country.flags?.svg || country.flags?.png}
                  alt={country.flags?.alt || `Flag of ${country.name.common}`}
                />
                <div className="detail-flag-decoration" aria-hidden="true" />
              </div>

              {/* Info Column */}
              <div className="detail-info">
                <p className="detail-region-tag">
                  {country.region}{country.subregion ? ` · ${country.subregion}` : ''}
                </p>

                <h1 className="detail-country-name">{country.name.common}</h1>

                {getNativeName(country.name) && (
                  <p className="detail-native-name">
                    Native: {getNativeName(country.name)}
                  </p>
                )}

                {/* Stat pills */}
                <div className="detail-stats">
                  <div className="stat-pill">
                    <span className="val">{fmt(country.population)}</span>
                    <span className="lbl">Population</span>
                  </div>
                  {country.area != null && (
                    <div className="stat-pill">
                      <span className="val">
                        {country.area >= 1_000_000
                          ? (country.area / 1_000_000).toFixed(1) + 'M'
                          : fmt(Math.round(country.area))}
                      </span>
                      <span className="lbl">km²</span>
                    </div>
                  )}
                  {country.gini && (
                    <div className="stat-pill">
                      <span className="val">{Object.values(country.gini)[0]}</span>
                      <span className="lbl">Gini</span>
                    </div>
                  )}
                </div>

                {/* Details grid */}
                <div className="detail-grid">
                  <div className="detail-row">
                    <span className="label">Official Name</span>
                    <span className="value">{country.name.official}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Capital</span>
                    <span className="value">{country.capital?.join(', ') || '—'}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Languages</span>
                    <span className="value">{getLanguages(country.languages)}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Currencies</span>
                    <span className="value">{getCurrencies(country.currencies)}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Calling Code</span>
                    <span className="value">
                      {country.idd?.root
                        ? country.idd.root + (country.idd.suffixes?.[0] || '')
                        : '—'}
                    </span>
                  </div>
                  <div className="detail-row">
                    <span className="label">TLD</span>
                    <span className="value">{country.tld?.join(', ') || '—'}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Driving Side</span>
                    <span className="value" style={{ textTransform: 'capitalize' }}>
                      {country.car?.side || '—'}
                    </span>
                  </div>
                  <div className="detail-row">
                    <span className="label">UN Member</span>
                    <span className="value">{country.unMember ? 'Yes' : 'No'}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Independent</span>
                    <span className="value">{country.independent ? 'Yes' : 'No'}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Timezones</span>
                    <span className="value">{country.timezones?.slice(0,2).join(', ') || '—'}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Continents</span>
                    <span className="value">{country.continents?.join(', ') || '—'}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Start of Week</span>
                    <span className="value" style={{ textTransform: 'capitalize' }}>
                      {country.startOfWeek || '—'}
                    </span>
                  </div>
                </div>

                {/* Border countries */}
                {borders.length > 0 && (
                  <div className="borders-section">
                    <p className="borders-title">Border Countries</p>
                    <div className="border-tags">
                      {borders.map(b => (
                        <Link
                          key={b.cca3}
                          to={`/country/${encodeURIComponent(b.name.common)}`}
                          className="border-tag"
                        >
                          {b.name.common}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Maps link */}
                {country.maps?.googleMaps && (
                  <div style={{ marginTop: '1.5rem' }}>
                    <a
                      href={country.maps.googleMaps}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-home"
                    >
                      View on Maps ↗
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Extra fact cards */}
            <div className="detail-cards">
              {country.coatOfArms?.svg && (
                <div className="detail-fact-card">
                  <p className="fact-label">Coat of Arms</p>
                  <img src={country.coatOfArms.svg} alt="Coat of Arms" style={{ width: 60, height: 60, objectFit: 'contain', marginTop: 4 }} />
                </div>
              )}
              {country.fifa && (
                <div className="detail-fact-card">
                  <p className="fact-label">FIFA Code</p>
                  <p className="fact-value">{country.fifa}</p>
                </div>
              )}
              {country.cca2 && (
                <div className="detail-fact-card">
                  <p className="fact-label">ISO 3166-1 Alpha-2</p>
                  <p className="fact-value">{country.cca2}</p>
                </div>
              )}
              {country.ccn3 && (
                <div className="detail-fact-card">
                  <p className="fact-label">ISO Numeric</p>
                  <p className="fact-value">{country.ccn3}</p>
                </div>
              )}
              {country.landlocked != null && (
                <div className="detail-fact-card">
                  <p className="fact-label">Landlocked</p>
                  <p className="fact-value">{country.landlocked ? 'Yes' : 'No'}</p>
                </div>
              )}
              {country.population != null && (
                <div className="detail-fact-card">
                  <p className="fact-label">Population Density</p>
                  <p className="fact-value">
                    {country.area ? (country.population / country.area).toFixed(1) + ' /km²' : '—'}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      <footer className="site-footer">
        Atlas · Data from REST Countries API · {new Date().getFullYear()}
      </footer>
    </>
  );
}
