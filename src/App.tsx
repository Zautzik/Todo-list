import AddTodoForm from "./components/AddTodoForm";
import TodoList from "./components/TodoList";
import TodoSummary from "./components/TodoSummary";
import useTodos from "./hooks/useTodos";
import { useState } from "react";

// Theme configurations
const themes = {
  psychedelic: {
    main: 'bg-black',
    gradient1: 'bg-gradient-to-br from-red-600 via-yellow-400 via-green-500 via-blue-600 via-indigo-600 to-violet-600',
    gradient2: 'bg-gradient-to-tl from-violet-600 via-indigo-600 via-blue-600 via-green-500 via-yellow-400 to-red-600',
    radial: 'radial-gradient(circle at 50% 50%, rgba(255,0,255,0.3) 0%, rgba(0,255,255,0.2) 25%, rgba(255,255,0,0.2) 50%, rgba(0,255,0,0.2) 75%, transparent 100%)',
    container: 'linear-gradient(135deg, rgba(255,0,127,0.3) 0%, rgba(0,255,255,0.2) 25%, rgba(0,200,255,0.2) 50%, rgba(100,200,255,0.2) 75%, rgba(200,100,255,0.3) 100%)',
    title: 'text-white',
    titleShadow: '0 0 20px rgba(255,0,255,0.8), 0 0 40px rgba(0,255,255,0.6)',
    border: 'border-white',
    containerBoxShadow: '0 0 30px rgba(255,0,255,0.5), 0 0 60px rgba(0,255,255,0.3), inset 0 0 20px rgba(255,255,255,0.1)'
  },
  light: {
    main: 'bg-gradient-to-b from-blue-100 to-pink-100',
    gradient1: '',
    gradient2: '',
    radial: 'transparent',
    container: 'rgba(255, 255, 255, 0.95)',
    title: 'text-gray-800',
    titleShadow: 'none',
    border: 'border-gray-300',
    containerBoxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
  },
  dark: {
    main: 'bg-gray-900',
    gradient1: '',
    gradient2: '',
    radial: 'transparent',
    container: 'rgba(40, 40, 40, 0.95)',
    title: 'text-amber-400',
    titleShadow: '0 0 10px rgba(255,191,0,0.5)',
    border: 'border-amber-400',
    containerBoxShadow: '0 0 20px rgba(255,191,0,0.3)'
  }
};

// Main App component
function App() {  
  const [currentTheme, setCurrentTheme] = useState<'psychedelic' | 'light' | 'dark'>('psychedelic');
  const theme = themes[currentTheme];

  const {
    todos,
    setTodoCompleted,
    addTodo,
    deleteTodo,
    deleteAllCompletedTodos
  } = useTodos();
 
  // Render the main UI
  return (
    <main className={`py-10 h-screen space-y-5 overflow-y-auto relative ${theme.main}`}>
      {/* Conditional gradient backgrounds for psychedelic theme */}
      {currentTheme === 'psychedelic' && (
        <>
          <div className="fixed inset-0 opacity-80 animate-pulse" style={{background: 'linear-gradient(135deg, rgb(220,38,38) 0%, rgb(250,204,21) 20%, rgb(34,197,94) 40%, rgb(37,99,235) 60%, rgb(79,70,229) 80%, rgb(139,92,246) 100%)'}}></div>
          <div className="fixed inset-0 opacity-60 animate-pulse" style={{animationDelay: '1s', background: 'linear-gradient(315deg, rgb(139,92,246) 0%, rgb(79,70,229) 20%, rgb(37,99,235) 40%, rgb(34,197,94) 60%, rgb(250,204,21) 80%, rgb(220,38,38) 100%)'}}></div>
          <div className="fixed inset-0 pointer-events-none">
            <div className="absolute inset-0 opacity-40" style={{background: theme.radial}}></div>
          </div>
        </>
      )}

      {/* Content wrapper with relative positioning */}
      <div className="relative z-10">
        {/* Theme toggle button */}
        <button
          onClick={() => {
            const themeOrder: ('psychedelic' | 'light' | 'dark')[] = ['psychedelic', 'light', 'dark'];
            const currentIndex = themeOrder.indexOf(currentTheme);
            setCurrentTheme(themeOrder[(currentIndex + 1) % themeOrder.length]);
          }}
          className="absolute top-5 left-5 px-4 py-2 rounded-lg font-bold text-sm transition-all z-20"
          style={{
            background: currentTheme === 'psychedelic' 
              ? 'linear-gradient(135deg, rgba(255,100,0,0.9) 0%, rgba(200,50,255,0.9) 100%)'
              : currentTheme === 'light'
              ? 'rgba(100,150,255,0.9)'
              : 'rgba(255,191,0,0.9)',
            color: 'white',
            boxShadow: currentTheme === 'psychedelic'
              ? '0 0 15px rgba(255,100,0,0.6)'
              : currentTheme === 'light'
              ? '0 2px 8px rgba(0,0,0,0.1)'
              : '0 0 15px rgba(255,191,0,0.4)',
            border: 'none',
            cursor: 'pointer'
          }}
          title={`Switch theme: ${currentTheme}`}
        >
          {currentTheme === 'psychedelic' ? '🌈' : currentTheme === 'light' ? '☀️' : '🌙'}
        </button>

        {/* App title */}
        <h1 className={`font-black text-5xl text-center drop-shadow-2xl pt-8 ${theme.title}`} style={{textShadow: theme.titleShadow}}> 
          Rochi Todos
        </h1>
        
        {/* Container for the todo app with geometric border */}
        <div className={`mt-10 max-w-md mx-auto p-6 rounded-3xl shadow-2xl space-y-6 border-4 ${theme.border} relative`} style={{
          background: theme.container,
          backdropFilter: currentTheme === 'psychedelic' ? 'blur(10px)' : 'none',
          boxShadow: theme.containerBoxShadow
        }}>
          {/* Decorative corner elements - only for psychedelic */}
          {currentTheme === 'psychedelic' && (
            <>
              <div className="absolute -top-2 -left-2 w-6 h-6 border-2 border-white opacity-70" style={{borderRadius: '2px'}}></div>
              <div className="absolute -top-2 -right-2 w-6 h-6 border-2 border-white opacity-70" style={{borderRadius: '2px'}}></div>
              <div className="absolute -bottom-2 -left-2 w-6 h-6 border-2 border-white opacity-70" style={{borderRadius: '2px'}}></div>
              <div className="absolute -bottom-2 -right-2 w-6 h-6 border-2 border-white opacity-70" style={{borderRadius: '2px'}}></div>
            </>
          )}

          {/* Form to add new todos */}
          <AddTodoForm
            onSubmit={addTodo}
            theme={currentTheme}
          />
          <TodoList
            todos={todos}
            onCompletedChange={setTodoCompleted}
            onDelete={deleteTodo}
            theme={currentTheme}
          />  
          {/* List of todos */}
        </div>    
        <TodoSummary todos={todos} deleteAllCompleted={deleteAllCompletedTodos} theme={currentTheme}
        />
      </div>
    </main>
  );
}

// Export the App component as default
export default App;