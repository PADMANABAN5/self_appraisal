import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard'
import MyForm from './components/Myform'

function App() {

  return (
      <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/form" element={<MyForm />} />
      </Routes>
    </Router>
  );
}

export default App

