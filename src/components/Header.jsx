import { Link } from 'react-router-dom';

export default function Header({ count }) {
  return (
    <header className="site-header">
      <Link to="/" className="logo">
        <span className="logo-dot" />
        Atlas
      </Link>
      <span className="header-meta">
        {count != null ? `${count.toLocaleString()} territories` : 'World Explorer'}
      </span>
    </header>
  );
}
