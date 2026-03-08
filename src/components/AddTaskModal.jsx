import { useState, useEffect, useRef } from 'react';
import { detectPriority, detectCategory, detectDueDate } from '../utils/aiEngine';

const CATEGORIES = ['work', 'personal', 'shopping', 'learning', 'finance', 'health'];

export default function AddTaskModal({ task, onSave, onClose, aiEnabled }) {
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [dueDate, setDueDate] = useState(task?.dueDate || '');
  const [priority, setPriority] = useState(task?.priority || 'medium');
  const [category, setCategory] = useState(task?.category || 'personal');
  const [tags, setTags] = useState(task?.tags || []);
  const [tagInput, setTagInput] = useState('');
  const [aiDetected, setAiDetected] = useState({ priority: null, category: null, dueDate: null });

  const titleRef = useRef(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  // AI auto-detect as user types
  useEffect(() => {
    if (!aiEnabled || !title.trim()) return;
    const timer = setTimeout(() => {
      const combined = title + ' ' + description;
      if (!task) {
        const detectedPriority = detectPriority(combined);
        const detectedCategory = detectCategory(combined);
        const detectedDueDate = detectDueDate(combined);
        setPriority(detectedPriority);
        setCategory(detectedCategory);
        if (detectedDueDate && !dueDate) setDueDate(detectedDueDate);
        setAiDetected({
          priority: detectedPriority !== 'medium' ? detectedPriority : null,
          category: detectedCategory !== 'personal' ? detectedCategory : null,
          dueDate: detectedDueDate || null,
        });
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [title, description, aiEnabled, task]);

  const handleAddTag = (e) => {
    if ((e.key === 'Enter' || e.key === ',') && tagInput.trim()) {
      e.preventDefault();
      const newTag = tagInput.trim().replace(/^#/, '');
      if (newTag && !tags.includes(newTag)) {
        setTags(prev => [...prev, newTag]);
      }
      setTagInput('');
    }
  };

  const removeTag = (tag) => setTags(prev => prev.filter(t => t !== tag));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({ title: title.trim(), description: description.trim(), dueDate, priority, category, tags });
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-handle" />
        <h2 className="modal-title">{task ? '✏️ Edit Task' : '✨ New Task'}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Task Title *</label>
            <input
              ref={titleRef}
              type="text"
              placeholder="What needs to be done? (AI will detect priority & category)"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />
            {aiEnabled && (aiDetected.priority || aiDetected.category) && (
              <div className="ai-detected">
                ✨ AI detected: {aiDetected.priority && `Priority → ${aiDetected.priority}`}
                {aiDetected.priority && aiDetected.category && ' · '}
                {aiDetected.category && `Category → ${aiDetected.category}`}
                {aiDetected.dueDate && ` · Due → ${aiDetected.dueDate}`}
              </div>
            )}
          </div>

          <div className="form-group">
            <label>Description (optional)</label>
            <textarea
              placeholder="Add details, context or notes..."
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Priority</label>
            <div className="priority-select-group">
              {['high', 'medium', 'low'].map(p => (
                <button
                  key={p}
                  type="button"
                  className={`priority-option ${p} ${priority === p ? 'selected' : ''}`}
                  onClick={() => setPriority(p)}
                >
                  {p === 'high' ? '🔴' : p === 'medium' ? '🟡' : '🟢'} {p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select value={category} onChange={e => setCategory(e.target.value)}>
                {CATEGORIES.map(c => (
                  <option key={c} value={c}>{getCategoryEmoji(c)} {c.charAt(0).toUpperCase() + c.slice(1)}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Tags (press Enter to add)</label>
            <div className="tags-input-area">
              {tags.map(tag => (
                <div key={tag} className="tag-chip">
                  #{tag}
                  <button type="button" onClick={() => removeTag(tag)}>×</button>
                </div>
              ))}
              <input
                className="tags-input"
                type="text"
                placeholder={tags.length === 0 ? "Add tags..." : ""}
                value={tagInput}
                onChange={e => setTagInput(e.target.value)}
                onKeyDown={handleAddTag}
              />
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={!title.trim()}>
              {task ? '💾 Save Changes' : '✨ Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function getCategoryEmoji(cat) {
  const map = { work: '💼', personal: '👤', shopping: '🛒', learning: '📚', finance: '💰', health: '❤️' };
  return map[cat] || '📋';
}
