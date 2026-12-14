import { HashRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Books from './pages/Books'
import BookDetail from './pages/BookDetail'
import './App.css'

function App() {
  return (
    <HashRouter>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<Books />}>
            <Route path=":id" element={<BookDetail />} />
          </Route>
        </Routes>
      </div>
    </HashRouter>
  )
}

export default App
