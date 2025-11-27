import { useState } from 'react'

function Search({ onSearch }) {

  const [txt, setTxt] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (txt.trim()) {
      onSearch(txt.trim())
      setTxt('')
    }
  }

  return (
    <form className="search-box" onSubmit={handleSubmit}>

      <input
        type="text"
        value={txt}
        onChange={(e) => setTxt(e.target.value)}
        placeholder="enter city name..."
      />

      <button type="submit">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
      </button>

    </form>
  )
}

export default Search
