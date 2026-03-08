import { format, isPast, isToday, isTomorrow, differenceInDays } from 'date-fns';

export default function TaskCard({ task, onToggle, onEdit, onDelete, dragHandleProps }) {
  const dueDateInfo = getDueDateInfo(task.dueDate);

  return (
    <div className={`task-card priority-${task.priority} ${task.completed ? 'completed' : ''}`}>
      <div className="task-card-top">
        {/* Drag handle */}
        <span className="drag-handle" {...dragHandleProps} title="Drag to reorder">⠿</span>

        {/* Checkbox */}
        <div
          className={`task-checkbox ${task.completed ? 'checked' : ''}`}
          onClick={() => onToggle(task.id)}
          role="checkbox"
          aria-checked={task.completed}
          tabIndex={0}
          onKeyDown={e => e.key === 'Enter' && onToggle(task.id)}
        >
          {task.completed && '✓'}
        </div>

        {/* Content */}
        <div className="task-content">
          <div className="task-title">{task.title}</div>
          {task.description && (
            <div className="task-description">{task.description}</div>
          )}
          <div className="task-meta">
            <span className="task-badge badge-category">
              {getCategoryEmoji(task.category)} {task.category}
            </span>
            <span className={`task-badge badge-priority-${task.priority}`}>
              {getPriorityEmoji(task.priority)} {task.priority}
            </span>
            {task.dueDate && (
              <span className={`task-badge badge-due ${dueDateInfo.className}`}>
                📅 {dueDateInfo.text}
              </span>
            )}
          </div>
          {task.tags && task.tags.length > 0 && (
            <div className="task-tags">
              {task.tags.map((tag, i) => (
                <span key={i} className="task-tag">#{tag}</span>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="task-actions">
          <button className="task-action-btn" onClick={() => onEdit(task)} title="Edit task">✏️</button>
          <button className="task-action-btn delete" onClick={() => onDelete(task.id)} title="Delete task">🗑️</button>
        </div>
      </div>
    </div>
  );
}

function getDueDateInfo(dueDate) {
  if (!dueDate) return { text: '', className: '' };
  const date = new Date(dueDate + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (isToday(date)) return { text: 'Today', className: 'due-soon' };
  if (isTomorrow(date)) return { text: 'Tomorrow', className: 'due-soon' };
  if (isPast(date)) return { text: `Overdue (${format(date, 'MMM d')})`, className: 'overdue' };

  const days = differenceInDays(date, today);
  if (days <= 3) return { text: `In ${days} days`, className: 'due-soon' };
  return { text: format(date, 'MMM d'), className: '' };
}

function getCategoryEmoji(cat) {
  const map = { work: '💼', personal: '👤', shopping: '🛒', learning: '📚', finance: '💰', health: '❤️' };
  return map[cat] || '📋';
}

function getPriorityEmoji(p) {
  const map = { high: '🔴', medium: '🟡', low: '🟢' };
  return map[p] || '⚡';
}
