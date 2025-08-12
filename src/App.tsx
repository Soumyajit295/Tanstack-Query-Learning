import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import SingleTodo from './components/SingleTodo'
import { Todos } from './components/Todos'

function App() {
  return (
    <>
      <h1 className='text-slate-900 text-xl mb-5'>Todo With React Query</h1>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Todos/>}/>
          <Route path='/todo/:id' element={<SingleTodo/>}/>
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
