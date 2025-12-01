import type { Todo } from "../types/todo"

interface TodoSummaryProps {
    todos: Todo [];
    deleteAllCompleted: () => void;
    theme?: 'psychedelic' | 'light' | 'dark';
}

export default function TodoSummary( {
    todos,
    deleteAllCompleted,
    theme = 'psychedelic'
}: TodoSummaryProps) {
    const total = todos.length;
    const completedTodos = todos.filter(todo => todo.completed);

    const textColor = theme === 'psychedelic' ? 'text-white' : theme === 'light' ? 'text-gray-800' : 'text-amber-400';
    const buttonStyle = theme === 'psychedelic' 
        ? {background: 'linear-gradient(135deg, rgba(255,100,0,0.7) 0%, rgba(200,50,255,0.7) 100%)', boxShadow: '0 0 15px rgba(255,100,0,0.5)'}
        : theme === 'light'
        ? {background: 'rgba(239, 68, 68, 0.8)', boxShadow: '0 2px 6px rgba(0,0,0,0.1)'}
        : {background: 'rgba(255, 191, 0, 0.8)', boxShadow: '0 0 10px rgba(255,191,0,0.4)'};

    return (
        <div className={`text-center ${textColor}`}>
            <p className="text-sm font-medium">
                {completedTodos.length}/{todos.length} todos completed
                </p>
                {completedTodos.length > 0 && (
                    <button
                        className="mt-2 px-4 py-2 text-white rounded hover:opacity-80 transition-opacity disabled:opacity-50"
                        style={buttonStyle}
                        onClick={deleteAllCompleted}
                        disabled={completedTodos.length === 0}
                    >
                        Delete All Completed
                    </button>
                )}
        </div>

    );
}

