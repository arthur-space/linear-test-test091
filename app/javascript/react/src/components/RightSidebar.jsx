import React, { useEffect, useState } from 'react'
import { fetchUsefulLinks, createUsefulLink } from '../api/useful_links'

const RightSidebar = () => {
  const [links, setLinks] = useState([])
  const [hovered, setHovered] = useState(false)
  const [newLink, setNewLink] = useState({ title: '', url: '' })
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    fetchUsefulLinks().then(setLinks)
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setNewLink(prev => ({ ...prev, [name]: value }))
  }

  const handleAddLink = async (e) => {
    e.preventDefault()
    if (!newLink.title || !newLink.url) return

    setIsSaving(true)
    try {
      const saved = await createUsefulLink(newLink)
      setLinks(prev => [...prev, saved])
      setNewLink({ title: '', url: '' })
    } catch (err) {
      console.error(err)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div
      className={`position-fixed top-0 end-0 vh-100 bg-light border-start p-3 d-flex flex-column justify-content-start`}
      style={{
        width: hovered ? '280px' : '40px',
        transition: 'width 0.3s',
        overflowX: 'hidden',
        zIndex: 1050,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{ display: hovered ? 'block' : 'none', marginBottom: '10px' }}>
        <h6>🔖 Useful Links</h6>
      </div>

      <ul style={{ listStyle: 'none', padding: 0, flexGrow: 1 }}>
        {links.map(link => (
          <li key={link.id} style={{ marginBottom: '8px' }}>
            {hovered ? (
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-decoration-none"
              >
                🔗 {link.title}
              </a>
            ) : (
              '🔖'
            )}
          </li>
        ))}
      </ul>

      {hovered && (
        <form onSubmit={handleAddLink} className="mt-auto">
          <input
            type="text"
            name="title"
            placeholder="Title"
            value={newLink.title}
            onChange={handleChange}
            className="form-control mb-1"
            required
          />
          <input
            type="url"
            name="url"
            placeholder="URL"
            value={newLink.url}
            onChange={handleChange}
            className="form-control mb-1"
            required
          />
          <button
            type="submit"
            className="btn btn-success btn-sm w-100"
            disabled={isSaving}
          >
            {isSaving ? 'Saving...' : 'Add Link'}
          </button>
        </form>
      )}
    </div>
  )
}

export default RightSidebar
