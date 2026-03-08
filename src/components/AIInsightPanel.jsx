export default function AIInsightPanel({ suggestions }) {
  return (
    <div className="ai-panel">
      <div className="ai-panel-title">
        <span>✨</span>
        <span>AI Insights</span>
      </div>
      {suggestions.map((s, i) => (
        <div key={i} className="ai-suggestion">{s}</div>
      ))}
    </div>
  );
}
