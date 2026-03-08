import { useState, useEffect, useMemo } from 'react';
import { useTasks } from './hooks/useTasks';
import { loadSettings, saveSettings } from './utils/storage';
import { generateSmartSuggestions, getProductivityScore, getAIInsight } from './utils/aiEngine';
import Header from './components/Header';
import AddTaskModal from './components/AddTaskModal';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';
import AIInsightPanel from './components/AIInsightPanel';
import StatsBar from './components/StatsBar';
import './index.css';

const CATEGORIES = ['all', 'work', 'personal', 'shopping', 'learning', 'finance', 'health'];
const PRIORITIES = ['all', 'high', 'medium', 'low'];

export default function App() {
  const { tasks, addTask, updateTask, deleteTask, toggleTask, reorderTasks, clearCompleted } = useTasks();
  const [settings, setSettings] = useState(() => loadSettings());
  const [showAddModal, setShowAddModal] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all'); // all, active, completed
  const [sortBy, setSortBy] = useState('order'); // order, dueDate, priority, created
  const [activeTab, setActiveTab] = useState('tasks'); // tasks, insights

  useEffect(() => {
    saveSettings(settings);
    document.body.classList.toggle('light-mode', !settings.darkMode);
  }, [settings]);

  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(t =>
        t.title.toLowerCase().includes(q) ||
        t.description?.toLowerCase().includes(q) ||
        t.tags?.some(tag => tag.toLowerCase().includes(q))
      );
    }

    // Category filter
    if (filterCategory !== 'all') {
      result = result.filter(t => t.category === filterCategory);
    }

    // Priority filter
    if (filterPriority !== 'all') {
      result = result.filter(t => t.priority === filterPriority);
    }

    // Status filter
    if (filterStatus === 'active') result = result.filter(t => !t.completed);
    if (filterStatus === 'completed') result = result.filter(t => t.completed);

    // Sort
    result.sort((a, b) => {
      if (sortBy === 'dueDate') {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      }
      if (sortBy === 'priority') {
        const p = { high: 0, medium: 1, low: 2 };
        return p[a.priority] - p[b.priority];
      }
      if (sortBy === 'created') return new Date(b.createdAt) - new Date(a.createdAt);
      return b.order - a.order;
    });

    return result;
  }, [tasks, searchQuery, filterCategory, filterPriority, filterStatus, sortBy]);

  const suggestions = useMemo(() => generateSmartSuggestions(tasks), [tasks]);
  const score = useMemo(() => getProductivityScore(tasks), [tasks]);
  const insight = useMemo(() => getAIInsight(tasks), [tasks]);

  const handleSaveTask = (taskData) => {
    if (editTask) {
      updateTask(editTask.id, taskData);
      setEditTask(null);
    } else {
      addTask(taskData);
    }
    setShowAddModal(false);
  };

  const handleEditTask = (task) => {
    setEditTask(task);
    setShowAddModal(true);
  };

  const handleCloseModal = () => {
    setShowAddModal(false);
    setEditTask(null);
  };

  const toggleDarkMode = () => setSettings(s => ({ ...s, darkMode: !s.darkMode }));
  const toggleAI = () => setSettings(s => ({ ...s, aiSuggestions: !s.aiSuggestions }));

  return (
    <div className="app">
      <Header
        darkMode={settings.darkMode}
        aiEnabled={settings.aiSuggestions}
        onToggleDark={toggleDarkMode}
        onToggleAI={toggleAI}
        searchQuery={searchQuery}
        onSearch={setSearchQuery}
      />

      <main className="main-content">
        <StatsBar tasks={tasks} score={score} insight={insight} />

        {settings.aiSuggestions && suggestions.length > 0 && (
          <AIInsightPanel suggestions={suggestions} />
        )}

        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === 'tasks' ? 'active' : ''}`}
            onClick={() => setActiveTab('tasks')}
          >
            📋 Tasks ({filteredTasks.length})
          </button>
          <button
            className={`tab-btn ${activeTab === 'insights' ? 'active' : ''}`}
            onClick={() => setActiveTab('insights')}
          >
            🤖 AI Insights
          </button>
        </div>

        {activeTab === 'tasks' && (
          <>
            <FilterBar
              categories={CATEGORIES}
              priorities={PRIORITIES}
              filterCategory={filterCategory}
              filterPriority={filterPriority}
              filterStatus={filterStatus}
              sortBy={sortBy}
              onCategoryChange={setFilterCategory}
              onPriorityChange={setFilterPriority}
              onStatusChange={setFilterStatus}
              onSortChange={setSortBy}
              onClearCompleted={clearCompleted}
              completedCount={tasks.filter(t => t.completed).length}
            />

            <TaskList
              tasks={filteredTasks}
              onToggle={toggleTask}
              onEdit={handleEditTask}
              onDelete={deleteTask}
              onReorder={reorderTasks}
              allTasks={tasks}
            />
          </>
        )}

        {activeTab === 'insights' && (
          <InsightsTab tasks={tasks} score={score} insight={insight} />
        )}
      </main>

      <button className="fab" onClick={() => setShowAddModal(true)} aria-label="Add Task">
        <span>+</span>
      </button>

      {showAddModal && (
        <AddTaskModal
          task={editTask}
          onSave={handleSaveTask}
          onClose={handleCloseModal}
          aiEnabled={settings.aiSuggestions}
        />
      )}
    </div>
  );
}

function InsightsTab({ tasks, score, insight }) {
  const categoryStats = tasks.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + 1;
    return acc;
  }, {});

  const priorityStats = tasks.reduce((acc, t) => {
    acc[t.priority] = (acc[t.priority] || 0) + 1;
    return acc;
  }, {});

  const completedByDay = {};
  tasks.filter(t => t.completedAt).forEach(t => {
    const day = new Date(t.completedAt).toLocaleDateString('en-US', { weekday: 'short' });
    completedByDay[day] = (completedByDay[day] || 0) + 1;
  });

  return (
    <div className="insights-tab">
      <div className="insight-card">
        <h3>📊 Productivity Score</h3>
        <div className="score-circle">
          <div className="score-ring">
            <svg viewBox="0 0 36 36">
              <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#334155" strokeWidth="3"/>
              <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#6366f1" strokeWidth="3" strokeDasharray={`${score}, 100`} strokeLinecap="round"/>
            </svg>
            <div className="score-text">{score}%</div>
          </div>
        </div>
        <p style={{ color: insight.color }}>{insight.text}</p>
      </div>

      <div className="insight-card">
        <h3>📂 Tasks by Category</h3>
        <div className="stat-bars">
          {Object.entries(categoryStats).map(([cat, count]) => (
            <div key={cat} className="stat-bar-item">
              <span>{cat}</span>
              <div className="stat-bar">
                <div className="stat-bar-fill" style={{ width: `${(count / tasks.length) * 100}%` }} />
              </div>
              <span>{count}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="insight-card">
        <h3>🎯 Tasks by Priority</h3>
        <div className="priority-stats">
          {['high', 'medium', 'low'].map(p => (
            <div key={p} className={`priority-stat priority-${p}`}>
              <div className="priority-stat-count">{priorityStats[p] || 0}</div>
              <div className="priority-stat-label">{p.charAt(0).toUpperCase() + p.slice(1)}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="insight-card">
        <h3>✅ Completion Summary</h3>
        <div className="completion-stats">
          <div className="comp-stat">
            <span className="comp-num">{tasks.filter(t => t.completed).length}</span>
            <span className="comp-label">Completed</span>
          </div>
          <div className="comp-stat">
            <span className="comp-num">{tasks.filter(t => !t.completed).length}</span>
            <span className="comp-label">Pending</span>
          </div>
          <div className="comp-stat">
            <span className="comp-num">{tasks.filter(t => !t.completed && t.dueDate && new Date(t.dueDate) < new Date()).length}</span>
            <span className="comp-label">Overdue</span>
          </div>
        </div>
      </div>
    </div>
  );
}
