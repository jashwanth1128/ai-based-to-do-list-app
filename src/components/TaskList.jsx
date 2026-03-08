import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import TaskCard from './TaskCard';

export default function TaskList({ tasks, onToggle, onEdit, onDelete, onReorder, allTasks }) {
  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const sourceIndex = result.source.index;
    const destIndex = result.destination.index;
    if (sourceIndex === destIndex) return;

    // Reorder within filtered list, then update order in full list
    const newFiltered = Array.from(tasks);
    const [moved] = newFiltered.splice(sourceIndex, 1);
    newFiltered.splice(destIndex, 0, moved);

    // Rebuild allTasks with new order for the moved items
    const updatedAll = allTasks.map(task => {
      const idx = newFiltered.findIndex(t => t.id === task.id);
      if (idx !== -1) return { ...task, order: newFiltered.length - idx };
      return task;
    });

    onReorder(updatedAll);
  };

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">✨</div>
        <h3>No tasks found</h3>
        <p>Tap the + button to add your first task!</p>
      </div>
    );
  }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="task-list">
        {(provided) => (
          <div
            className="task-list"
            {...provided.droppableProps}
            ref={provided.innerRef}
          >
            {tasks.map((task, index) => (
              <Draggable key={task.id} draggableId={task.id} index={index}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    style={{
                      ...provided.draggableProps.style,
                      opacity: snapshot.isDragging ? 0.85 : 1,
                    }}
                  >
                    <TaskCard
                      task={task}
                      onToggle={onToggle}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      dragHandleProps={provided.dragHandleProps}
                    />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}
