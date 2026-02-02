import React from 'react';
import { useSelector } from 'react-redux';
import TodoItem from './TodoItem';

const TodoList = () => {
    const todos = useSelector((state) => state.todos.todos);

    if (todos.length === 0) {
        return (
            <div className="text-center py-10 text-gray-500">
                <p className="text-xl">No tasks yet. Add one above!</p>
            </div>
        );
    }

    return (
        <ul className="list-none p-0">
            {todos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} />
            ))}
        </ul>
    );
};

export default TodoList;
