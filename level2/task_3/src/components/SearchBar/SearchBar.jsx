import { useState } from 'react'
export default function SearchBar({ onSearch }) {
    const [location, setLocation] = useState('')
  
    const handleSubmit = (e) => {
      e.preventDefault()
      if (location.trim()) {
        onSearch(location)
        setLocation('')
      }
    }
  
    return (
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Enter city"
          className="search-input"
        />
        <button type="submit" className="search-btn">
          Search
        </button>
      </form>
    )
  }