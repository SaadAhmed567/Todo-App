import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleTodo, deleteTodo } from '../features/todos/todoSlice';

const TodoItem = ({ todo }) => {
    const dispatch = useDispatch();

    return (
        <li className="flex items-center justify-between p-4 bg-gray-50 rounded-lg shadow-sm mb-3 border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3">
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => dispatch(toggleTodo(todo.id))}
                    className="w-5 h-5 cursor-pointer accent-blue-600"
                />
                <span className={`${todo.completed ? 'line-through text-gray-400' : 'text-gray-800'} text-lg`}>
                    {todo.text}
                </span>
            </div>
            <button
                onClick={() => dispatch(deleteTodo(todo.id))}
                className="px-3 py-1 text-red-600 hover:bg-red-50 rounded-md transition-colors font-medium border border-transparent hover:border-red-100"
            >
                Delete
            </button>
        </li>
    );
};

export default TodoItem;
