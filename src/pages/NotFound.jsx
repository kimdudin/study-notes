import { Link } from 'react-router-dom'
import { EmptyState } from '../components/Status'
export default function NotFound() {
  return <EmptyState message="없는 주소예요"><Link to="/">홈으로</Link></EmptyState>
}
