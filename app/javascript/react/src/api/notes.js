export const fetchNotes = (searchText = '') => {
  return fetch(`/notes?search_by=${searchText}`)
    .then(res => res.json())
}

export const createNote = (note) => {
  return fetch(`/notes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(note),
  }).then(res => res.json())
}

export const summarizeContent = async (content) => {
  const response = await fetch(
    `/summarize?content=${encodeURIComponent(content)}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    }
  )

  if (!response.ok) {
    throw new Error('Failed to summarize content')
  }

  return response.json()
}

export const fetchNoteById = async (noteId) => {
  const response = await fetch(`/notes/${noteId}`)

  if (!response.ok) {
    throw new Error('Failed to fetch note')
  }

  return response.json()
}

