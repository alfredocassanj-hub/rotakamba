import { useEffect, useState } from 'react'

export default function PlaceInput({ label, value, onChange, onPick, placeholder }) {
  const [list, setList] = useState([])
  const [typing, setTyping] = useState(false)

  useEffect(() => {
    if (!typing || value.trim().length < 3) return setList([])
    const controller = new AbortController()
    const timer = setTimeout(async () => {
      try {
        const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(value)}&limit=5&lat=-8.839&lon=13.289&bbox=13.0,-9.3,13.8,-8.6`
        const data = await (await fetch(url, { signal: controller.signal })).json()
        setList(data.features.map((f) => ({
          name: [f.properties.name, f.properties.street, f.properties.district].filter(Boolean).join(', '),
          position: [f.geometry.coordinates[1], f.geometry.coordinates[0]]
        })))
      } catch { /* sem rede */ }
    }, 400)
    return () => { clearTimeout(timer); controller.abort() }
  }, [value, typing])

  return (
    <label>
      {label}
      <input value={value} placeholder={placeholder} autoComplete="off"
        onChange={(e) => { setTyping(true); onChange(e.target.value) }} />
      {list.map((item, i) => (
        <button type="button" key={i}
          style={{ display: 'block', width: '100%', textAlign: 'left', padding: 10, background: '#fff', border: '1px solid #e1e9f3', cursor: 'pointer' }}
          onClick={(e) => { e.preventDefault(); setTyping(false); setList([]); onPick(item) }}>
          {item.name}
        </button>
      ))}
    </label>
  )
}
