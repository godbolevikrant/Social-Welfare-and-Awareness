import { Link } from 'react-router-dom';

export default function NotFound() {
  return <section className="container narrow section"><h1>Page not found</h1><p><Link className="btn btn-primary" to="/">Go home</Link></p></section>;
}
