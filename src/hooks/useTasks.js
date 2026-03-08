import { useState, useEffect, useCallback } from 'react';
import { loadTasks, saveTasks } from '../utils/storage';
import { detectPriority, detectCategory, detectDueDate } from '../utils/aiEngine';
import { v4 as uuidv4 } from 'uuid';

export function useTasks() {
  const [tasks, setTasks] = useState(() => loadTasks());

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = useCallback((taskData) => {
    const { title, description = '', dueDate, priority, category, tags = [] } = taskData;

    // AI-powered auto-detection if not specified
    const aiPriority = priority || detectPriority(title + ' ' + description);
    const aiCategory = category || detectCategory(title + ' ' + description);
    const aiDueDate = dueDate || detectDueDate(title + ' ' + description);

    const newTask = {
      id: uuidv4(),
      title,
      description,
      dueDate: aiDueDate,
      priority: aiPriority,
      category: aiCategory,
      tags,
      completed: false,
      createdAt: new Date().toISOString(),
      completedAt: null,
      order: Date.now(),
    };
    setTasks(prev => [newTask, ...prev]);
    return newTask;
  }, []);

  const updateTask = useCallback((id, updates) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  const toggleTask = useCallback((id) => {
    setTasks(prev => prev.map(t =>
      t.id === id
        ? { ...t, completed: !t.completed, completedAt: !t.completed ? new Date().toISOString() : null }
        : t
    ));
  }, []);

  const reorderTasks = useCallback((newTasks) => {
    setTasks(newTasks);
  }, []);

  const clearCompleted = useCallback(() => {
    setTasks(prev => prev.filter(t => !t.completed));
  }, []);

  return { tasks, addTask, updateTask, deleteTask, toggleTask, reorderTasks, clearCompleted };
}
