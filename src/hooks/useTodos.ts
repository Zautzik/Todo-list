import { useEffect, useState } from "react";
import { dummyData } from "../data/todos";
import type { Todo } from "../types/todo";

export default function useTodos() { 

 // State for the list of todos, initialized with dummy data
  const [todos, setTodos] = useState<Todo[]>(() => {
    const savedTodos: Todo[] = JSON.parse(localStorage.getItem("todos") || "[]");
    return savedTodos.length > 0 ? savedTodos : dummyData;
  });

  useEffect(() => {  
    localStorage.setItem("todos", JSON.stringify(todos)); 
    }, [todos] )
  // Function to update the completed status of a todo
  function setTodoCompleted(id: number, completed: boolean) {  
    setTodos((prevTodos) =>
      // Map through todos and update the one with the matching id
      prevTodos.map((todo) =>
        (todo.id === id ? { ...todo, completed } : todo))
    );
  }
  function addTodo(title: string) {
    setTodos((prevTodos) => [
     {
      id: Date.now(), 
      title,
      completed: false,
      },  
      ...prevTodos
    ]);
  }

  function deleteTodo(id: number) {
    setTodos((prevTodos) => 
      prevTodos.filter((todo) => todo.id !== id)
    );
  }

  function deleteAllCompletedTodos() {
    setTodos((prevTodos) => prevTodos.filter(todo => !todo.completed));
  }
  return {
    todos,
    setTodoCompleted,
    addTodo,
    deleteTodo,
    deleteAllCompletedTodos
  };
}
