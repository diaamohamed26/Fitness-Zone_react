import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="not-found">
      <span>404</span>
      <h1>PAGE NOT FOUND</h1>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn btn-primary">Back to Home</Link>
    </section>
  );
}
