import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import About from './pages/About';
import AddTask from './pages/AddTask';
import Home from './pages/Home';
import TaskList from './pages/TaskList';
import type { Task } from './types/task';

function App() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: 'Complete Week 1 routing',
      description: 'Set up Home, Tasks, Add Task, and About routes.',
      priority: 'high',
      dueDate: '2026-06-20',
      completed: true,
    },
    {
      id: 2,
      title: 'Build task form',
      description: 'Create a form with client-side validation.',
      priority: 'medium',
      dueDate: '2026-06-22',
      completed: false,
    },
  ]);

  const handleAddTask = (task: Task) => {
    setTasks((currentTasks) => [...currentTasks, task]);
  };

  const handleToggleComplete = (taskId: number) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (taskId: number) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId)
    );
  };

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />

        <Route
          path="tasks"
          element={
            <TaskList
              tasks={tasks}
              onToggleComplete={handleToggleComplete}
              onDeleteTask={handleDeleteTask}
            />
          }
        />

        <Route
          path="tasks/new"
          element={<AddTask onAddTask={handleAddTask} />}
        />

        <Route path="about" element={<About />} />
      </Route>
    </Routes>
  );
}

export default App;