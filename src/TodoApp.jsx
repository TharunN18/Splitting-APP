import React, { useState, useEffect } from 'react';
import './TodoApp.css';

const TodoApp = () => {
    const [todos, setTodos] = useState([]);
    const [task, setTask] = useState('');
    const [category, setCategory] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [search, setSearch] = useState('');

    useEffect(() => {
        const savedTodos = JSON.parse(localStorage.getItem('todos')) || [];
        setTodos(savedTodos);
    }, []);

    const addTodo = () => {
        const newTodo = { task, category, dueDate, id: Date.now() };
        const updatedTodos = [...todos, newTodo];
        setTodos(updatedTodos);
        localStorage.setItem('todos', JSON.stringify(updatedTodos));
        setTask('');
        setCategory('');
        setDueDate('');
    };

    const deleteTodo = (id) => {
        const updatedTodos = todos.filter(todo => todo.id !== id);
        setTodos(updatedTodos);
        localStorage.setItem('todos', JSON.stringify(updatedTodos));
    };

    const importTodos = (importedTodos) => {
        setTodos(importedTodos);
        localStorage.setItem('todos', JSON.stringify(importedTodos));
    };

    const exportTodos = () => {
        const blob = new Blob([JSON.stringify(todos)], { type: 'application/json' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'todos.json';
        link.click();
    };

    return (
        <div className="todo-app">
            <h1>Todo List</h1>
            <input 
                type='text' 
                placeholder='Task' 
                value={task} 
                onChange={(e) => setTask(e.target.value)}
            />
            <input 
                type='text' 
                placeholder='Category' 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
            />
            <input 
                type='date' 
                value={dueDate} 
                onChange={(e) => setDueDate(e.target.value)}
            />
            <button onClick={addTodo}>Add Todo</button>
            <button onClick={exportTodos}>Export Todos</button>
            <input 
                type='text' 
                placeholder='Search...' 
                value={search} 
                onChange={(e) => setSearch(e.target.value)}
            />
            <ul>
                {todos.filter(todo => todo.task.includes(search)).map(todo => (
                    <li key={todo.id}>
                        <span>{todo.task} ({todo.category}) - Due: {todo.dueDate}</span>
                        <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                    </li>
                ))}</ul>
        </div>
    );
};

export default TodoApp;