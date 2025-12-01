import type { Todo } from "../types/todo";
import TodoItem from "./Todoitem";

interface TodoListProps {
    todos: Todo[];
    onCompletedChange: (id: number, completed: boolean) => void;
    onDelete: (id: number) => void;
    theme?: 'psychedelic' | 'light' | 'dark';
}    
export default function TodoList({ 
  todos,
  onCompletedChange,
  onDelete,
  theme = 'psychedelic'
}: TodoListProps) {
  // Sort todos: incomplete first, then by id descending (without mutating original array)
  const todosSorted = [...todos].sort((a, b) => {
    if (a.completed === b.completed) {
      return b.id - a.id;
    }
    return a.completed ? 1 : -1;
  });
  return (
    <>
      <div className="space-y-2">
        {todosSorted.map((todo) => (
          // Render each todo item
          <TodoItem
            key={todo.id}
            todo={todo}
            onCompletedChange={onCompletedChange}
            onDelete={onDelete}
          />
        ))}
      </div>
      {todos.length === 0 && (
        <p className="text-center text-gray-500">No Todo's available. Add a new todo!</p>
      )}
    </>
  );
}