
import Message from './Components/Message'
import Hero from './Pages/Hero'
import Register from './Pages/Register'
import Login from './Pages/login'
import Inbox from "./Components/inbox"
import { Route, Routes } from 'react-router'
import { useContext } from 'react'
import { Mystore } from './Context/MyStore'

const App = () => {
const{user} = useContext(Mystore)
  return (
    <Routes>
      <Route path='/register' element={<Register/>}/>
      <Route path='/' element={<Hero/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/message/:id' element={ <Message currentUserId={user?._id} />}/>
      <Route path='/inbox' element={<Inbox/>}/>

    </Routes>
  )
}

export default App
