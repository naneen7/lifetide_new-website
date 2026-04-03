import { useEffect, useState } from 'react'

export default function ContactsAdmin() {
  const [data, setData] = useState([])
  const [headers, setHeaders] = useState([])

  useEffect(() => {
    fetch('/api/contacts.csv')
      .then(r => r.text())
      .then(text => {
        if (!text || text === 'Not found') return
        const lines = text.trim().split('\n')
        if (lines.length > 0) {
          setHeaders(lines[0].split(','))
          
          const parsed = lines.slice(1).map(line => {
            const values = []
            let inQuote = false
            let str = ''
            for(let i=0; i<line.length; i++) {
              if (line[i] === '"') inQuote = !inQuote
              else if (line[i] === ',' && !inQuote) { values.push(str); str='' }
              else str += line[i]
            }
            values.push(str)
            return values
          })
          setData(parsed)
        }
      })
      .catch(console.error)
  }, [])

  return (
    <div style={{ padding: '8rem 4vw', minHeight: '100vh', background: 'var(--bg-alt)' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <button 
          onClick={() => window.location.href = '/'}
          onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--ink)'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
          style={{ 
            marginBottom: '3rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.6rem 1.25rem',
            border: '1px solid var(--border)',
            borderRadius: '100px',
            background: 'var(--bg)',
            color: 'var(--ink)',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '0.85rem',
            fontWeight: 500,
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
        >
          ← Back to Site
        </button>

        <h1 style={{ 
          fontFamily: 'Cormorant Garamond', 
          fontSize: '3rem', 
          marginBottom: '2rem', 
          color: 'var(--ink)',
          fontStyle: 'normal'
        }}>
          Contact Entries
        </h1>
        
        <div style={{ 
          background: 'var(--white)', 
          borderRadius: '12px', 
          boxShadow: 'var(--shadow-md)', 
          overflowX: 'auto', 
          padding: '1.5rem',
          border: '1px solid var(--border)' 
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '900px' }}>
            <thead>
              <tr>
                {headers.map((h, i) => (
                  <th key={i} style={{ 
                    padding: '1.25rem 1rem', 
                    borderBottom: '2px solid var(--border)', 
                    background: 'rgba(1, 50, 83, 0.03)', 
                    color: 'var(--ink)', 
                    fontSize: '0.8rem', 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.08em',
                    fontWeight: 600
                  }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.length === 0 ? (
                <tr>
                  <td colSpan={headers.length || 1} style={{ padding: '3rem', textAlign: 'center', color: 'var(--ink-light)' }}>
                    No entries found in contacts.csv yet.
                  </td>
                </tr>
              ) : data.map((row, i) => (
                <tr key={i} 
                    style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.2s', cursor: 'default' }} 
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-alt)'} 
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  {row.map((cell, j) => (
                    <td key={j} 
                        style={{ padding: '1.25rem 1rem', fontSize: '0.95rem', color: 'var(--ink-mid)', maxWidth: '280px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} 
                        title={cell}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
