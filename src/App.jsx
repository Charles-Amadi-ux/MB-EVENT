
import './App.css'
import SignIn from './Pages/SignIn'
import { Route, Router, Routes } from 'react-router-dom'
import SignUp from './Pages/SignUp'
import ForgotPassword from './Pages/ForgotPassword'
import ForgotPassword2 from './Pages/ForgotPassword2'


function App() {

  return (
    <>
    <Routes>
      <Route path='/signin' element={<SignIn/>}/>
      <Route path='signup' element={<SignUp/>}/>
      <Route path='/forgot' element={<ForgotPassword/>}/>
      <Route path='/forgot2' element={<ForgotPassword2/>}/>
    </Routes>
    </>
  )
}

export default App
