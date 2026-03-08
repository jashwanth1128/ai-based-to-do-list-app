// AI Engine - Smart task analysis (rule-based, no API needed - 100% FREE)

const PRIORITY_KEYWORDS = {
  high: ['urgent', 'asap', 'critical', 'immediately', 'emergency', 'deadline', 'important', 'must', 'crucial', 'vital', 'priority'],
  medium: ['soon', 'moderate', 'normal', 'regular', 'schedule', 'plan', 'consider', 'should'],
  low: ['someday', 'maybe', 'optional', 'whenever', 'eventually', 'nice to have', 'low', 'minor']
};

const CATEGORY_KEYWORDS = {
  work: ['work', 'meeting', 'project', 'report', 'email', 'presentation', 'client', 'office', 'boss', 'colleague', 'deadline', 'review', 'interview', 'budget', 'proposal'],
  personal: ['personal', 'myself', 'self', 'home', 'family', 'friend', 'birthday', 'wedding', 'doctor', 'gym', 'workout', 'health', 'hobby'],
  shopping: ['buy', 'purchase', 'shop', 'store', 'grocery', 'order', 'amazon', 'mall', 'market', 'get', 'pick up', 'food', 'milk', 'bread'],
  learning: ['learn', 'study', 'read', 'course', 'tutorial', 'practice', 'watch', 'book', 'research', 'understand', 'train'],
  finance: ['pay', 'bill', 'bank', 'money', 'invoice', 'tax', 'insurance', 'rent', 'salary', 'budget', 'expense', 'finance'],
  health: ['doctor', 'medicine', 'exercise', 'diet', 'sleep', 'health', 'hospital', 'appointment', 'fitness', 'yoga', 'run', 'walk'],
};

const DUE_DATE_PATTERNS = [
  { pattern: /\btoday\b/i, getDays: () => 0 },
  { pattern: /\btomorrow\b/i, getDays: () => 1 },
  { pattern: /\bnext week\b/i, getDays: () => 7 },
  { pattern: /\bin (\d+) days?\b/i, getDays: (m) => parseInt(m[1]) },
  { pattern: /\bin (\d+) weeks?\b/i, getDays: (m) => parseInt(m[1]) * 7 },
  { pattern: /\bmonday\b/i, getDays: () => daysUntilWeekday(1) },
  { pattern: /\btuesday\b/i, getDays: () => daysUntilWeekday(2) },
  { pattern: /\bwednesday\b/i, getDays: () => daysUntilWeekday(3) },
  { pattern: /\bthursday\b/i, getDays: () => daysUntilWeekday(4) },
  { pattern: /\bfriday\b/i, getDays: () => daysUntilWeekday(5) },
  { pattern: /\bsaturday\b/i, getDays: () => daysUntilWeekday(6) },
  { pattern: /\bsunday\b/i, getDays: () => daysUntilWeekday(0) },
];

function daysUntilWeekday(targetDay) {
  const today = new Date().getDay();
  let diff = targetDay - today;
  if (diff <= 0) diff += 7;
  return diff;
}

export function detectPriority(text) {
  const lower = text.toLowerCase();
  for (const [priority, keywords] of Object.entries(PRIORITY_KEYWORDS)) {
    if (keywords.some(k => lower.includes(k))) return priority;
  }
  return 'medium';
}

export function detectCategory(text) {
  const lower = text.toLowerCase();
  let bestMatch = { category: 'personal', count: 0 };
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    const count = keywords.filter(k => lower.includes(k)).length;
    if (count > bestMatch.count) bestMatch = { category, count };
  }
  return bestMatch.category;
}

export function detectDueDate(text) {
  for (const { pattern, getDays } of DUE_DATE_PATTERNS) {
    const match = text.match(pattern);
    if (match) {
      const days = getDays(match);
      const date = new Date();
      date.setDate(date.getDate() + days);
      return date.toISOString().split('T')[0];
    }
  }
  return '';
}

export function generateSmartSuggestions(tasks) {
  const suggestions = [];
  const now = new Date();

  // Overdue tasks
  const overdueTasks = tasks.filter(t => !t.completed && t.dueDate && new Date(t.dueDate) < now);
  if (overdueTasks.length > 0) {
    suggestions.push(`⚠️ You have ${overdueTasks.length} overdue task${overdueTasks.length > 1 ? 's' : ''}. Consider rescheduling or completing them.`);
  }

  // High priority uncompleted
  const highPriority = tasks.filter(t => !t.completed && t.priority === 'high');
  if (highPriority.length > 2) {
    suggestions.push(`🔥 You have ${highPriority.length} high-priority tasks. Focus on these first!`);
  }

  // Productivity tip
  const completedToday = tasks.filter(t => {
    if (!t.completedAt) return false;
    const completedDate = new Date(t.completedAt).toDateString();
    return completedDate === now.toDateString();
  });
  if (completedToday.length >= 3) {
    suggestions.push(`🎉 Great job! You've completed ${completedToday.length} tasks today. Keep it up!`);
  }

  // Too many tasks
  const pending = tasks.filter(t => !t.completed);
  if (pending.length > 10) {
    suggestions.push(`📋 You have ${pending.length} pending tasks. Consider breaking them into smaller goals.`);
  }

  // Morning motivation
  const hour = now.getHours();
  if (hour >= 6 && hour < 12 && pending.length > 0) {
    suggestions.push(`☀️ Good morning! You have ${pending.length} tasks waiting. Start with the most important one!`);
  }

  return suggestions.slice(0, 2);
}

export function getProductivityScore(tasks) {
  if (tasks.length === 0) return 0;
  const completed = tasks.filter(t => t.completed).length;
  return Math.round((completed / tasks.length) * 100);
}

export function getAIInsight(tasks) {
  const score = getProductivityScore(tasks);
  if (score === 100) return { text: 'Perfect! All tasks done! 🏆', color: '#10b981' };
  if (score >= 75) return { text: 'Excellent productivity! 🌟', color: '#10b981' };
  if (score >= 50) return { text: 'Good progress, keep going! 💪', color: '#f59e0b' };
  if (score >= 25) return { text: 'Getting started, stay focused! 🎯', color: '#f59e0b' };
  return { text: 'Let\'s tackle these tasks! 🚀', color: '#ef4444' };
}
