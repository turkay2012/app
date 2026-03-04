import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home/Home"
import UserDetail from "./pages/UserDetail/UserDetail"


function App() {
  return <div className='wrapper'>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/user/:id" element={<UserDetail />}></Route>
      </Routes>
    </BrowserRouter>
  </div>;
}

export default App
