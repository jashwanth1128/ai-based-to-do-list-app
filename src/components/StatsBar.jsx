export default function StatsBar({ tasks, score, insight }) {
  const pending = tasks.filter(t => !t.completed).length;
  const completed = tasks.filter(t => t.completed).length;
  const overdue = tasks.filter(t => !t.completed && t.dueDate && new Date(t.dueDate) < new Date()).length;

  return (
    <div className="stats-bar">
      <div className="stat-card">
        <span className="stat-num">{pending}</span>
        <span className="stat-label">Pending</span>
      </div>
      <div className="stat-card">
        <span className="stat-num" style={{ color: '#10b981' }}>{completed}</span>
        <span className="stat-label">Done</span>
      </div>
      <div className="stat-card">
        <span className="stat-num" style={{ color: overdue > 0 ? '#ef4444' : '#64748b' }}>{overdue}</span>
        <span className="stat-label">Overdue</span>
      </div>
      <div className="ai-score-chip">
        <span className="score-label">🤖 AI Score: {score}% — {insight.text}</span>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${score}%` }} />
        </div>
      </div>
    </div>
  );
}
