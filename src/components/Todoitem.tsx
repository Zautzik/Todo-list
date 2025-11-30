// Import the Todo type definition
import { Trash2 } from "lucide-react";
import type { Todo } from "../types/todo";

// Define the props for the TodoItem component
interface TodoItemProps {   
    todo: Todo; // The todo item to display
    onCompletedChange: (id: number, completed: boolean) => void; // Handler for checkbox change
    onDelete: (id: number) => void; // Handler for delete button
}

// TodoItem component displays a single todo with a checkbox
export default function TodoItem({ todo, onCompletedChange, onDelete }: TodoItemProps) {
    return ( 
            <div className="grid grid-cols-[1fr_auto] gap-2 items-center w-full">
            {/* Label wraps the checkbox and the todo title */}
            <label className="flex items-center gap-2 border rounded-md p-2 border-gray-400 bg-white hover:bg-slate-50 px-4 py-2">     
                {/* Checkbox for marking todo as completed */}
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={(e) => onCompletedChange(todo.id, e.target.checked)}
                    className={`scale-125 ${todo.completed ? "accent-gray-400" : "accent-blue-500"}`}
                />
                {/* Todo title, scratched if completed */}
                <span 
                    className={`ml-2 text-lg transition-colors duration-200 ${todo.completed ? "line-through text-gray-400" : "text-black"}`}
                >
                    {todo.title}
                </span>
            </label>
                {/* Delete button with trash icon */}
                <button 
                    onClick={() => onDelete(todo.id)}
                    className="p-2 ml-2 hover:bg-red-100 rounded transition-colors"
                    aria-label="Delete todo"
                >    
                    <Trash2 size={20} className="hover:text-red-500" />    
                </button>
        </div>
    )
}
