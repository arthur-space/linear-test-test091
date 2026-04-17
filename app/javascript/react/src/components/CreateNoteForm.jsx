import * as React from 'react'
import { useState } from 'react'
import { summarizeContent } from '../api/notes'

const CreateNoteForm = ({ onNoteCreate, showModal, closeModal }) => {
  const [title, setTitle] = useState('')
  const [shortInfo, setShortInfo] = useState('')
  const [content, setContent] = useState('')
  const [status, setStatus] = useState('draft')
  const [isLoading, setIsLoading] = useState(false)

  const handleTitleChange = (e) => setTitle(e.target.value)
  const handleContentChange = (e) => setContent(e.target.value)
  const handleStatusChange = (e) => setStatus(e.target.value)

  const handleSummarizeClick = async () => {
    try {
      setIsLoading(true)
      const data = await summarizeContent(content)
      setShortInfo(data.short_info)
    } catch (error) {
      console.error('Error summarizing content:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newNote = {
      title,
      short_info: shortInfo,
      content,
      status,
    }
    onNoteCreate(newNote)
    resetForm()
    closeModal()
  }

  const resetForm = () => {
    setTitle('')
    setShortInfo('')
    setContent('')
    setStatus('draft')
  }

  return (
    <>
      {/* Modal */}
      <div className={`modal fade ${showModal ? 'show' : ''}`} tabIndex="-1" style={{ display: showModal ? 'block' : 'none' }} aria-labelledby="createNoteModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="createNoteModalLabel">Create Note</h5>
              <button type="button" className="btn-close" onClick={closeModal} aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="title" className="form-label">
                    Title
                  </label>
                  <input
                    type="text"
                    id="title"
                    className="form-control"
                    value={title}
                    onChange={handleTitleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="noteShortInfo">Short Info</label>
                  <textarea
                    className="form-control"
                    id="noteShortInfo"
                    rows="3"
                    value={shortInfo}
                    onChange={(e) => setShortInfo(e.target.value)}
                    required
                  ></textarea>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary mt-2 mb-2"
                  onClick={handleSummarizeClick}
                  disabled={isLoading}
                >
                  {isLoading ? 'Summarizing...' : 'Summarize'}
                </button>
                <div className="mb-3">
                  <label htmlFor="content" className="form-label">
                    Content
                  </label>
                  <textarea
                    id="content"
                    className="form-control"
                    rows="5"
                    value={content}
                    onChange={handleContentChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="status" className="form-label">
                    Status
                  </label>
                  <select
                    id="status"
                    className="form-control"
                    value={status}
                    onChange={handleStatusChange}
                  >
                    <option value="draft">Draft</option>
                    <option value="actual">Actual</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
                <button type="submit" className="btn btn-primary">
                  Create Note
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {showModal && <div className="modal-backdrop fade show"></div>}
    </>
  )
}

export default CreateNoteForm
