import React, { useState, useEffect} from 'react'
import { Pie, Bar } from 'react-chartjs-2'
import Sidebar from '../components/Sidebar'
import 'chart.js/auto'
import { fetchNotesDigramData } from '../api/diagrams_data'
import Spacer from "./Spacer";

const Diagrams = () => {
  const [diagramData, setDiagramData] = useState({})

  useEffect(() => {
    fetchNotesDigramData().then(setDiagramData)
  }, [])

  const pieData = {
    labels: Object.keys(diagramData),
    datasets: [
      {
        label: 'Notes by Status',
        data: Object.values(diagramData),
        backgroundColor: ['#4caf50', '#ff9800', '#f44336'],
        hoverOffset: 4,
      },
    ],
  }

  const barData = {
    labels: Object.keys(diagramData),
    datasets: [
      {
        label: 'Notes count',
        data: Object.values(diagramData),
        backgroundColor: ['#6a0000', '#0034ff', '#f8ff00'],
      },
    ],
  }

  const total = Object.values(diagramData).reduce((a, b) => a + b, 0)

  return (
    <>
      <Sidebar />

      <div className="container align-content-center">
        <h1 className="mt-3 mb-4 text-center">Statistic info (pie view)</h1>
        <div style={{maxWidth: '500px', margin: '0 auto'}}>
          <Pie data={pieData}/>
        </div>
        <h1 className="mt-3 mb-4 text-center">Statistic info (bar view)</h1>
        <div style={{maxWidth: '500px', margin: '0 auto'}}>
          <Bar data={barData}/>
        </div>
        <Spacer></Spacer>
        {Object.entries(diagramData).map(([status, count]) => (
          <div key={status} className="mb-2">
            <small>{status}</small>
            <div className="progress">
              <div
                className="progress-bar"
                style={{width: `${(count / total) * 100}%`}}
              >
                {count}
              </div>
            </div>
          </div>
        ))}
        <Spacer></Spacer>
      </div>
    </>
  )
}

export default Diagrams
