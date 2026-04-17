import React, { useEffect, useState } from 'react'
import Card from '../components/Card'
import Spacer from '../components/Spacer'
import CreateNoteForm from '../components/CreateNoteForm'
import NoteDetails from '../components/NoteDetails'
import Sidebar from '../components/Sidebar'
import RightSidebar from '../components/RightSidebar'
import { useNotes } from '../hooks/useNotes'
import { fetchNotesDigramData } from "../api/diagrams_data";

const Home = () => {
  const {
    notes,
    searchText,
    setSearchText,
    loadNotes,
    addNote
  } = useNotes()

  const [showModal, setShowModal] = useState(false)
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [selectedNoteId, setSelectedNoteId] = useState(null)

  const [diagramData, setDiagramData] = useState({})

  useEffect(() => {
    fetchNotesDigramData().then(setDiagramData)
  }, [])

  return (
    <>
      <Sidebar />
      <RightSidebar />

      <div className="container" style={{ width: '70%', marginLeft: '80px' }}>
        <CreateNoteForm
          onNoteCreate={addNote}
          showModal={showModal}
          closeModal={() => setShowModal(false)}
        />

        <NoteDetails
          noteId={selectedNoteId}
          showModal={showDetailModal}
          closeModal={() => setShowDetailModal(false)}
        />

        <div className="d-flex align-items-center justify-content-between mt-3">
          <h1>Notes</h1>
          <button
            onClick={() => setShowModal(true)}
            className="btn btn-success m-1"
          >
            Create Note
          </button>
        </div>

        <Spacer />

        <div className="d-flex align-items-center">
          <input
            type="text"
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
            placeholder="Type here to search"
            className="form-control"
          />
          <button
            onClick={() => loadNotes(searchText)}
            className="btn btn-success m-1"
          >
            Search
          </button>
        </div>
        <Spacer></Spacer>
        <div className="row text-center mb-4">
          {Object.entries(diagramData).map(([status, count]) => (
            <div className="col" key={status}>
              <div className="card shadow-sm">
                <div className="card-body">
                  <h6 className="text-uppercase text-muted">{status}</h6>
                  <h2>{count}</h2>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Spacer></Spacer>
        {notes.map(note => (
          <Card
            key={note.id}
            title={note.title}
            shortInfo={note.content}
            status={note.status}
            onClick={() => {
              setSelectedNoteId(note.id)
              setShowDetailModal(true)
            }}
          />
        ))}
      </div>
    </>
  )
}

export default Home
