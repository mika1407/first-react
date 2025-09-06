//import './App.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Tervehdys from './components/MainContent'
import Header from './components/Header'
import Footer from './components/Footer'
import About from './components/About';
import Contact from './components/Contact';

function App() {
  return (
    <Router>
      <Header />
         <Routes>
        <Route path="/" element={<Tervehdys />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
