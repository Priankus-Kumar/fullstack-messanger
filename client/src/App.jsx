
import Hero from './Pages/Hero'
import Register from './Pages/Register'
import Login from './Pages/login'
import { Route, Routes } from 'react-router'

const App = () => {
  return (
    <Routes>
      <Route path='/register' element={<Register/>}/>
      <Route path='/' element={<Hero/>}/>

      <Route path='/login' element={<Login/>}/>
    </Routes>
  )
}

export default App
