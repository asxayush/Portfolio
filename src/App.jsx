import Home from './pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Nav from './components/Nav'
import Projects from './components/Projects'
import Footer from './components/Footer'

function App() {

return (
// App.jsx
<BrowserRouter>
  <Nav />
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/projects" element={<Projects />} />
  </Routes>
  <Footer />
</BrowserRouter>
)
}

export default App
