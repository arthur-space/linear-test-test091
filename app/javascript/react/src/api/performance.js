export const executeRailsCode = (code) => {
  return fetch('/performance/execute', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ code }),
  }).then(res => res.json())
}