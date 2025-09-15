import {Routes,Route,BrowserRouter} from 'react-router-dom'

import Home from './pages/Home'

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route exact path="/" element={<Home/>}/>
    </Routes>
  </BrowserRouter>
)

export default App  