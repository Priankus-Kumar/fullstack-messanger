
import Message from './Components/Message'
import Hero from './Pages/Hero'
import Register from './Pages/Register'
import Login from './Pages/login'
import Inbox from "./Components/inbox"
import ProtectRoute from './Hooks/ProtectRoute'
import { Route, Routes } from 'react-router'
import { useContext } from 'react'
import { Mystore } from './Context/MyStore'

const App = () => {
  const { user } = useContext(Mystore)
  return (
    <Routes>
      <Route path='/register' element={<Register/>}/>
      <Route path='/' element={<Hero/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route
        path='/message/:id'
        element={
          <ProtectRoute>
            <Message currentUserId={user?._id || user?.id} />
          </ProtectRoute>
        }
      />
      <Route
        path='/inbox'
        element={
          <ProtectRoute>
            <Inbox/>
          </ProtectRoute>
        }
      />

    </Routes>
  )
}

export default App
