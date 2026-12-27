
import Message from './Components/Message'
import Hero from './Pages/Hero'
import Register from './Pages/Register'
import Login from './Pages/login'
import Inbox from "./Components/inbox"
import { Route, Routes } from 'react-router'

const App = () => {
  return (
    <Routes>
      <Route path='/register' element={<Register/>}/>
      <Route path='/' element={<Hero/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/message' element={<Message/>}/>
      <Route path='/inbox' element={<Inbox/>}/>

    </Routes>
  )
}

export default App
