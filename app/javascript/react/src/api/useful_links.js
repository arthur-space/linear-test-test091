export const fetchUsefulLinks = () =>
  fetch('/useful_links').then(res => res.json())

export const createUsefulLink = (link) =>
  fetch('/useful_links', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ useful_link: link }),
  }).then(res => res.json())

export const deleteUsefulLink = (id) =>
  fetch(`/useful_links/${id}`, { method: 'DELETE' })
