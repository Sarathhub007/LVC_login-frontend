import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from './components/Login';
import HomePage from './components/Home';
import Register from './components/Register';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route  path="/register" element={<Register/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;