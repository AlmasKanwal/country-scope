import { Link } from 'react-router-dom';
import Header from '../components/Header';

export default function NotFoundPage() {
  return (
    <>
      <Header />
      <div className="notfound-page">
        <div className="notfound-number" aria-hidden="true">404</div>
        <h2>Territory Not Found</h2>
        <p>This route doesn't exist on our map. Let's get you back.</p>
        <Link to="/" className="btn-home">
          ← Back to Atlas
        </Link>
      </div>
    </>
  );
}
