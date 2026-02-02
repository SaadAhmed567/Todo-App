import React from 'react';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden p-8">
          <header className="mb-10 text-center">
            <h1 className="text-4xl font-extrabold text-blue-900 mb-2">My Tasks</h1>
            <p className="text-gray-500 font-medium">Manage your daily goals efficiently</p>
          </header>

          <main>
            <TodoInput />
            <div className="mt-8">
              <h2 className="text-xl font-bold text-gray-700 mb-4 pb-2 border-b border-gray-100">Tasks to do</h2>
              <TodoList />
            </div>
          </main>

          <footer className="mt-12 pt-6 border-t border-gray-100 text-center text-gray-400 text-sm">
            Built with React & Redux Toolkit
          </footer>
        </div>
      </div>
    </div>
  );
}

export default App;
