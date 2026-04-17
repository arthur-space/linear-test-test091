import React, { useState, useEffect } from 'react';
import { fetchNoteById } from '../api/notes'

const NoteDetails = ({ noteId, showModal, closeModal }) => {
  const [note, setNote] = useState(null);

  useEffect(() => {
    if (!noteId || !showModal) return

    fetchNoteById(noteId)
      .then(setNote)
      .catch((error) =>
        console.error('Error fetching note details:', error)
      )
  }, [noteId, showModal])

  if (!note) return null

  return (
    <>
      <div className={`modal fade ${showModal ? 'show' : ''} mt-5`} tabIndex="-1"
           style={{display: showModal ? 'block' : 'none'}} aria-labelledby="createNoteModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="createNoteModalLabel">{note.title}</h5>
            </div>
            <div className="modal-body">
            <h6>Short Info:</h6>
              <p>{note.short_info}</p>
              <h6>Content:</h6>
              <p>{note.content}</p>
              <h6>Status:</h6>
              <p>{note.status}</p>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={closeModal}>
                Close
              </button>
            </div>
          </div>
        </div>
      </div>

      {showModal && <div className="modal-backdrop fade show"></div>}
    </>
  );
};

export default NoteDetails;
