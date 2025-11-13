import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import { CategoryPage } from './Screen/CategoryPage'
import { ItemPage } from './Screen/ItemPage'
import { SupplierPage } from './Screen/SupplierPage'
import {BrowserRouter,Routes,Route,Link} from 'react-router-dom'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <nav>
        <Link to='/categories'></Link>
        <Link to='/suppliers'></Link>
        <Link to='/items'></Link>
      </nav>
      <Routes>
        <Route path='/categories' element={<CategoryPage/>}/>
        <Route path='/suppliers' element={<SupplierPage/>}/>
        <Route path='/items' element={<ItemPage/>}/>

        
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
