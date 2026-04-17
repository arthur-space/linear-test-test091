import React, { useState } from 'react'
import Sidebar from './Sidebar'
import { executeRailsCode } from '../api/performance'

const Performance = () => {
  const [code, setCode] = useState(
    `Note.where(status: 'actual').count`
  )
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const runCode = () => {
    setLoading(true)
    executeRailsCode(code)
      .then(setResult)
      .finally(() => setLoading(false))
  }

  return (
    <>
      <Sidebar />

      <div className="container" style={{ marginLeft: '80px' }}>
        <h1 className="mt-3">Rails Code Benchmark</h1>

        <textarea
          className="form-control mb-3"
          rows="6"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <button
          className="btn btn-danger mb-3"
          onClick={runCode}
          disabled={loading}
        >
          {loading ? 'Executing...' : 'Run Rails Code'}
        </button>

        {result && (
          <div className="card">
            <div className="card-body">
              {result.error ? (
                <p className="text-danger">{result.error}</p>
              ) : (
                <>
                  <p><strong>Result:</strong></p>
                  <pre>{JSON.stringify(result.result, null, 2)}</pre>
                  <p><strong>Execution time:</strong> {result.execution_time_ms} ms</p>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default Performance
