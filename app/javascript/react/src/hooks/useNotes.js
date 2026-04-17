import { useEffect, useState } from 'react'
import { fetchNotes, createNote } from '../api/notes'

export const useNotes = () => {
  const [notes, setNotes] = useState([])
  const [searchText, setSearchText] = useState('')

  useEffect(() => {
    loadNotes()
  }, [])

  const loadNotes = (search = '') => {
    fetchNotes(search).then(setNotes)
  }

  const addNote = async (note) => {
    const newNote = await createNote(note)
    setNotes(prev => [...prev, newNote])
  }

  return {
    notes,
    searchText,
    setSearchText,
    loadNotes,
    addNote,
  }
}
