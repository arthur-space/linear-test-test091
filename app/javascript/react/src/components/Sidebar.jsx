import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div
      className="sidebar d-flex flex-column bg-success text-white p-3"
    >
      <h6 className="mb-4">Menu</h6>

      <ul className="nav nav-pills flex-column gap-2">
        <li className="nav-item">
          <Link to="/" className="nav-link text-white">📄 Notes</Link>
        </li>
        <li className="nav-item">
          <Link to="/my_diagrams" className="nav-link text-white">📊 Diagrams</Link>
        </li>
        <li className="nav-item">
          <Link to="/performance_check" className="nav-link text-white">⚙️ Performance Check</Link>
        </li>
        <li className="nav-item">
          <span className="nav-link text-white">⚙️ Settings</span>
        </li>
      </ul>
    </div>
  )
}

export default Sidebar
