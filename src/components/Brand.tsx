import { Link } from 'react-router-dom'

export default function Brand() {
  return (
    <Link to="/" className="brand brand-animated" aria-label="ALL IN ORDER - início">
      <span className="brand-symbol">A|O</span>
      <span className="brand-name">ALL IN ORDER</span>
    </Link>
  )
}