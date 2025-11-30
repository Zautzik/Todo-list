import AddTodoForm from "./components/AddTodoForm";
import TodoList from "./components/TodoList";
import TodoSummary from "./components/TodoSummary";
import useTodos from "./hooks/useTodos";

// Main App component
function App() {  
  const {
    todos,
    setTodoCompleted,
    addTodo,
    deleteTodo,
    deleteAllCompletedTodos
  } = useTodos();
 
  // Render the main UI
  return (
    <main className="py-10 h-screen space-y-5 overflow-y-auto relative bg-black">
      {/* Animated rainbow gradient background with radial pattern */}
      <div className="fixed inset-0 bg-gradient-to-br from-red-600 via-yellow-400 via-green-500 via-blue-600 via-indigo-600 to-violet-600 opacity-80 animate-pulse"></div>
      <div className="fixed inset-0 bg-gradient-to-tl from-violet-600 via-indigo-600 via-blue-600 via-green-500 via-yellow-400 to-red-600 opacity-60 animate-pulse" style={{animationDelay: '1s'}}></div>
      
      {/* Geometric overlay with radial gradient */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-radial-gradient opacity-40" style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(255,0,255,0.3) 0%, rgba(0,255,255,0.2) 25%, rgba(255,255,0,0.2) 50%, rgba(0,255,0,0.2) 75%, transparent 100%)'
        }}></div>
      </div>

      {/* Content wrapper with relative positioning */}
      <div className="relative z-10">
        {/* App title */}
        <h1 className="font-bold text-5xl text-center text-white drop-shadow-2xl font-black" style={{textShadow: '0 0 20px rgba(255,0,255,0.8), 0 0 40px rgba(0,255,255,0.6)'}}> 
          Rochi Todos
        </h1>
        
        {/* Container for the todo app with geometric border */}
        <div className="mt-10 max-w-md mx-auto p-6 rounded-3xl shadow-2xl space-y-6 border-4 border-white relative" style={{
          background: 'linear-gradient(135deg, rgba(255,0,127,0.3) 0%, rgba(0,255,255,0.2) 25%, rgba(0,200,255,0.2) 50%, rgba(100,200,255,0.2) 75%, rgba(200,100,255,0.3) 100%)',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 0 30px rgba(255,0,255,0.5), 0 0 60px rgba(0,255,255,0.3), inset 0 0 20px rgba(255,255,255,0.1)'
        }}>
          {/* Decorative corner elements */}
          <div className="absolute -top-2 -left-2 w-6 h-6 border-2 border-white opacity-70" style={{borderRadius: '2px'}}></div>
          <div className="absolute -top-2 -right-2 w-6 h-6 border-2 border-white opacity-70" style={{borderRadius: '2px'}}></div>
          <div className="absolute -bottom-2 -left-2 w-6 h-6 border-2 border-white opacity-70" style={{borderRadius: '2px'}}></div>
          <div className="absolute -bottom-2 -right-2 w-6 h-6 border-2 border-white opacity-70" style={{borderRadius: '2px'}}></div>

          {/* Form to add new todos */}
          <AddTodoForm
            onSubmit={addTodo}
          />
          <TodoList
            todos={todos}
            onCompletedChange={setTodoCompleted}
            onDelete={deleteTodo}
          />  
          {/* List of todos */}
        </div>    
        <TodoSummary todos={todos} deleteAllCompleted={deleteAllCompletedTodos}
        />
      </div>
    </main>
  );
}

// Export the App component as default
export default App;