import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import TaskList from './pages/TaskList';
import AddTask from './pages/AddTask';
import About from './pages/About';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="tasks" element={<TaskList />} />
        <Route path="tasks/new" element={<AddTask />} />
        <Route path="about" element={<About />} />
      </Route>
    </Routes>
  );
}

export default App;