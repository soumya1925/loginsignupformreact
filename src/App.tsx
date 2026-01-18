import { Route,Routes } from 'react-router-dom';
import Signup from './components/SignUp';
import Login from './components/Login';
import Home from './components/Home';
import './App.css'

function App() {


  return (
    <>
      <Routes>
        <Route path='/' element={<Signup/>}/>
        <Route path='/login' element={<Login/>} />
        <Route path='/home' element={<Home/>} />
      </Routes>
    </>
  )
}

export default App
