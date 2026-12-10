import { Link } from "react-router"
import './Sidebar.css'

function Sidebar() {
  return (
    <aside className="sidebar">
      <nav>
        <Link to="/" end>
          <span>⌂</span> Home
        </Link>

        <Link to="/profile">
          <span>♡</span> Baby Profile
        </Link>

        <Link to="/gallery">
          <span>▧</span> Gallery
        </Link>

        <Link to="/add-memory">
          <span>＋</span> Add Memory
        </Link>

        <Link to="/about">
          <span>ⓘ</span> About
        </Link>
      </nav>
    </aside>
  )
}

export default Sidebar