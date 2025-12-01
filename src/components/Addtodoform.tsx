import { useState } from "react";

interface AddTodoFormProps {
    onSubmit: (title: string) => void;
    theme?: 'psychedelic' | 'light' | 'dark';
}

export default function AddTodoForm({onSubmit, theme = 'psychedelic'}: AddTodoFormProps) {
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
                className="flex-1 rounded-lg p-3 font-semibold text-lg transition-all focus:outline-none"
                style={theme === 'psychedelic' ? {
                    border: '4px solid white',
                    background: 'linear-gradient(135deg, rgba(255,100,200,0.3) 0%, rgba(100,150,255,0.3) 100%)',
                    color: 'white',
                    backdropFilter: 'blur(5px)',
                    boxShadow: '0 0 15px rgba(255,0,255,0.4), inset 0 0 10px rgba(255,255,255,0.1)'
                } as any : theme === 'light' ? {
                    border: '2px solid rgb(200, 200, 200)',
                    background: 'rgba(255, 255, 255, 0.8)',
                    color: 'rgb(80, 80, 80)',
                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                } : {
                    border: '2px solid rgb(255, 191, 0)',
                    background: 'rgba(50, 50, 50, 0.9)',
                    color: 'rgb(255, 191, 0)',
                    boxShadow: '0 0 10px rgba(255, 191, 0, 0.3)'
                }}
            />
            <button
                type="submit"
                className="flex-1 rounded-lg p-3 hover:scale-105 transition-transform font-black text-lg"
                style={theme === 'psychedelic' ? {
                    border: '4px solid white',
                    background: 'linear-gradient(135deg, rgba(255,100,0,0.7) 0%, rgba(200,50,255,0.7) 50%, rgba(50,200,255,0.7) 100%)',
                    color: 'white',
                    boxShadow: '0 0 20px rgba(255,100,0,0.6), 0 0 10px rgba(200,50,255,0.5)',
                    cursor: 'pointer'
                } : theme === 'light' ? {
                    border: '2px solid rgb(100, 150, 255)',
                    background: 'rgba(100, 150, 255, 0.8)',
                    color: 'white',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                    cursor: 'pointer'
                } : {
                    border: '2px solid rgb(255, 191, 0)',
                    background: 'rgba(255, 191, 0, 0.8)',
                    color: 'rgb(40, 40, 40)',
                    boxShadow: '0 0 15px rgba(255, 191, 0, 0.4)',
                    cursor: 'pointer'
                }}
            >
                ✨ Add
            </button>
        </form>
    )
}