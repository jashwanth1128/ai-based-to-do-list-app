export default function Header({ darkMode, aiEnabled, onToggleDark, onToggleAI, searchQuery, onSearch }) {
  return (
    <header className="header">
      <div className="header-top">
        <div className="header-logo">
          <div className="logo-icon">🤖</div>
          <h1>AI Todo</h1>
        </div>
        <div className="header-actions">
          <button className={`icon-btn ${aiEnabled ? 'active' : ''}`} onClick={onToggleAI} title="Toggle AI suggestions">
            ✨
          </button>
          <button className="icon-btn" onClick={onToggleDark} title="Toggle dark/light mode">
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
      <div className="search-bar">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search tasks, tags..."
          value={searchQuery}
          onChange={e => onSearch(e.target.value)}
        />
      </div>
    </header>
  );
}
