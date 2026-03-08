export default function FilterBar({
  categories, priorities,
  filterCategory, filterPriority, filterStatus, sortBy,
  onCategoryChange, onPriorityChange, onStatusChange, onSortChange,
  onClearCompleted, completedCount
}) {
  return (
    <div className="filter-bar">
      {/* Category Filter */}
      <div className="filter-row">
        {categories.map(cat => (
          <button
            key={cat}
            className={`filter-chip ${filterCategory === cat ? 'active' : ''}`}
            onClick={() => onCategoryChange(cat)}
          >
            {getCategoryEmoji(cat)} {cat}
          </button>
        ))}
      </div>

      {/* Priority Filter */}
      <div className="filter-row">
        {priorities.map(p => (
          <button
            key={p}
            className={`filter-chip ${p !== 'all' ? `priority-${p}` : ''} ${filterPriority === p ? 'active' : ''}`}
            onClick={() => onPriorityChange(p)}
          >
            {getPriorityEmoji(p)} {p}
          </button>
        ))}
        {['all', 'active', 'completed'].map(s => (
          <button
            key={s}
            className={`filter-chip ${filterStatus === s ? 'active' : ''}`}
            onClick={() => onStatusChange(s)}
          >
            {getStatusEmoji(s)} {s}
          </button>
        ))}
      </div>

      {/* Sort + Clear */}
      <div className="filter-actions">
        <select className="sort-select" value={sortBy} onChange={e => onSortChange(e.target.value)}>
          <option value="order">📌 Manual Order</option>
          <option value="dueDate">📅 Due Date</option>
          <option value="priority">🎯 Priority</option>
          <option value="created">🕒 Created</option>
        </select>
        {completedCount > 0 && (
          <button className="clear-btn" onClick={onClearCompleted}>
            🗑️ Clear Done ({completedCount})
          </button>
        )}
      </div>
    </div>
  );
}

function getCategoryEmoji(cat) {
  const map = { all: '📋', work: '💼', personal: '👤', shopping: '🛒', learning: '📚', finance: '💰', health: '❤️' };
  return map[cat] || '📋';
}

function getPriorityEmoji(p) {
  const map = { all: '⚡', high: '🔴', medium: '🟡', low: '🟢' };
  return map[p] || '';
}

function getStatusEmoji(s) {
  const map = { all: '📋', active: '⏳', completed: '✅' };
  return map[s] || '';
}
