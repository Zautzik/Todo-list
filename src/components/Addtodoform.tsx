import { useState } from "react";

interface AddTodoFormProps {
    onSubmit: (title: string) => void;
}



export default function AddTodoForm({onSubmit}: AddTodoFormProps) {
    const [input, setInput] = useState("");

        function handleSubmit(e: React.FormEvent<HTMLFormElement>) {

        e.preventDefault();
        
        if (input.trim() === "") return;
        onSubmit(input.trim());

        // Here you would typically handle adding the new todo
        console.log("New todo added:", input);
        setInput("");
    }   
     
    return (
        <form className="flex gap-3" onSubmit={handleSubmit}>
            <input
                value={input}
                onChange={(e) => setInput(e.target.value)}  
                type="text"
                placeholder="Add new todo"
                className="flex-1 border-4 border-white rounded-lg p-3 placeholder-white focus:outline-none focus:ring-4 focus:ring-cyan-300 font-semibold text-lg transition-all"
                style={{
                    background: 'linear-gradient(135deg, rgba(255,100,200,0.3) 0%, rgba(100,150,255,0.3) 100%)',
                    color: 'white',
                    backdropFilter: 'blur(5px)',
                    boxShadow: '0 0 15px rgba(255,0,255,0.4), inset 0 0 10px rgba(255,255,255,0.1)'
                }}
            />
            <button
                type="submit"
                className="flex-1 border-4 border-white text-white rounded-lg p-3 hover:scale-105 transition-transform font-black text-lg"
                style={{
                    background: 'linear-gradient(135deg, rgba(255,100,0,0.7) 0%, rgba(200,50,255,0.7) 50%, rgba(50,200,255,0.7) 100%)',
                    boxShadow: '0 0 20px rgba(255,100,0,0.6), 0 0 10px rgba(200,50,255,0.5)'
                }}
            >
                ✨ Add
            </button>
        </form>
    )
}