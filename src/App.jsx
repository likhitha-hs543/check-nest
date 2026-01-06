import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaTrash, FaCheck, FaEdit, FaRegCircle } from 'react-icons/fa';

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all');

  // Add new todo with animation
  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, {
        id: Date.now(),
        text: input,
        completed: false,
        editing: false
      }]);
      setInput('');
    }
  };

  const playCompleteSound = () => {
    const audio = new Audio('src/assets/message-13716.mp3');
    audio.play();
  };

  // Toggle todo completion
  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
    playCompleteSound();
  };

  // Delete todo with animation
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // Edit todo
  const editTodo = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText, editing: false } : todo
    ));
  };

  // Enable editing mode
  const enableEditing = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, editing: true } : todo
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Galaxy background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large glowing orbs */}
        <motion.div
          initial={{ x: -200, y: -200 }}
          animate={{ x: ['-20%', '80%', '-20%'], y: ['-20%', '100%', '-20%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[500px] h-[500px] bg-gradient-to-r from-purple-800/30 to-pink-800/30 rounded-full blur-3xl shadow-2xl"
        />
        <motion.div
          initial={{ x: 200, y: 200 }}
          animate={{ x: ['120%', '-20%', '120%'], y: ['120%', '-20%', '120%'] }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[600px] h-[600px] bg-gradient-to-r from-blue-800/20 to-cyan-800/20 rounded-full blur-3xl"
        />

        {/* Star animations */}
        {Array.from({ length: 100 }).map((_, index) => (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: Math.random() * 5 + 2,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            className="absolute w-1 h-1 bg-white rounded-full"
          />
        ))}

        {/* Shooting stars */}
        {Array.from({ length: 10 }).map((_, index) => (
          <motion.div
            key={index}
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0,
            }}
            animate={{
              x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth + 200],
              y: [Math.random() * window.innerHeight, Math.random() * window.innerHeight - 200],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 2 + 1,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            className="absolute w-2 h-0.5 bg-gradient-to-r from-white to-transparent rounded-full"
          />
        ))}
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="backdrop-blur-xl bg-white/5 rounded-3xl border border-white/10 shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="p-8 border-b border-white/10">
          <img src="" alt="" />
            <h1 className="text-4xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-lg">
              Check-Nest
            </h1>
            <p className="text-white/70 mt-2 text-lg">Your tasks are here in the galaxy!</p>

            {/* Input Section */}
            <div className="mt-6 flex gap-2">
              <motion.div className="relative flex-1" whileHover={{ scale: 1.02 }}>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                  className="w-full px-6 py-4 bg-gradient-to-br from-gray-900 to-gray-900 rounded-xl border-2 border-gray-700 focus:border-purple-400 hover:border-purple-300 focus:ring-0 text-white placeholder-white/30 shadow-lg transition-all duration-300 pr-16"
                  placeholder="Add a new task ..."
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={addTodo}
                  className="absolute right-2 top-2 px-2 py-2 rounded-lg capitalize border-2 transition-all duration-300 border-white/20 text-white/70 hover:border-purple-400 hover:text-purple-400"
                >
                  <FaPlus className="text-xl" />
                </motion.button>
              </motion.div>
            </div>

            {/* Filter Buttons */}
            <div className="flex gap-2 mt-4">
              {['all', 'active', 'completed'].map((f) => (
                <motion.button
                  key={f}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-lg capitalize border-2 transition-all duration-300 ${
                    filter === f
                      ? 'border-purple-500 text-purple-500 bg-transparent'
                      : 'border-white/20 text-white/70 hover:border-purple-400 hover:text-purple-400'
                  }`}
                >
                  {f}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Todo List */}
          <div className="p-6">
            <AnimatePresence>
              {todos
                .filter(todo =>
                  filter === 'all' ? true :
                    filter === 'active' ? !todo.completed :
                      todo.completed
                )
                .map(todo => (
                  <motion.div
                    key={todo.id}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    transition={{ duration: 0.3 }}
                    className="group mb-3"
                  >
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-800 via-gray-900 to-gray-800 rounded-xl border border-white/10 shadow-md hover:shadow-lg transition-all">
                      <div className="flex items-center gap-3 flex-1">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => toggleTodo(todo.id)}
                          className={`p-2 rounded-lg shadow-md ${todo.completed
                              ? 'bg-gradient-to-br from-green-500 to-cyan-500 shadow-green-500/50'
                              : 'bg-gradient-to-br from-gray-700 to-gray-800 hover:shadow-lg'
                            }`}
                        >
                          {todo.completed ? (
                            <FaCheck className="text-white" />
                          ) : (
                            <FaRegCircle className="text-white/50" />
                          )}
                        </motion.button>

                        <div className="flex items-center gap-3 flex-1">
                          {todo.editing ? (
                            <input
                              type="text"
                              value={todo.text}
                              onChange={(e) => editTodo(todo.id, e.target.value)}
                              onBlur={() => editTodo(todo.id, todo.text)}
                              className="bg-transparent border-b border-white/50 text-white focus:outline-none"
                            />
                          ) : (
                            <span
                              onDoubleClick={() => enableEditing(todo.id)}
                              className={`text-white/90 transition-all ${todo.completed ? 'line-through opacity-50' : ''
                                }`}
                            >
                              {todo.text}
                            </span>
                          )}
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => deleteTodo(todo.id)}
                        className="p-2 text-red-400/70 hover:text-red-400 transition-colors"
                      >
                        <FaTrash />
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}