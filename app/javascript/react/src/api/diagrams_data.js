export const fetchNotesDigramData = () => {
  return fetch(`/diagrams`)
    .then(res => res.json())
}
