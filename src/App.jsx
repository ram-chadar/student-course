import { Route, Routes } from 'react-router-dom'
import './App.css'
import Course from './Course'
import Header from './Header'
import Home from './Home'
import PageNotFound from './PageNotFound'
import Student from './Student'

function App() {
  // Height of header: py-2 (0.5rem top + 0.5rem bottom) + px-6 (padding sides) + font size, so about 56px
  return (
    <>
      <Header />
      <div className="pt-16"> {/* Add top padding to avoid content under fixed header */}
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/student' element={<Student />} >Home</Route>
          <Route path='/course' element={<Course />} >Home</Route>
          <Route path='*' element={<PageNotFound />} />
        </Routes>
      </div>
    </>
  );
}

export default App
