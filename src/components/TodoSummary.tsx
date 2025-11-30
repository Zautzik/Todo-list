import type { Todo } from "../types/todo"

interface TodoSummaryProps {
    todos: Todo [];
    deleteAllCompleted: () => void;
}

export default function TodoSummary( {
    todos,
    deleteAllCompleted
}: TodoSummaryProps) {
    const total = todos.length;
    const completedTodos = todos.filter(todo => todo.completed);


    return (
        <div className="text-center text-gray-600">
            <p className="text-sm font-medium">
                {completedTodos.length}/{todos.length} todos completed
                </p>
                {completedTodos.length > 0 && (
                    <button
                        className="mt-2 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 disabled:bg-gray-300"
                        onClick={deleteAllCompleted}
                        disabled={completedTodos.length === 0}
                    >
                        Delete All Completed
                    </button>
                )}
        </div>

    );
}

