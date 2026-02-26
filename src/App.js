// import Header from "./components/Header";
// import Card from "./components/Card";
// import Todocontainer from "./components/Todocontainer";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import SignUp from "./pages/signup";
import Landing from "./pages/landing";
import { useState } from "react";

function App()
{
  const [users, setusers] = useState(
        [
            {
                username: "aravinth",
                password: "123"
            }

        ]
    )

  
  return(
    <div>
    <BrowserRouter>
    <Routes>
    <Route path="/" element={<Login users={users} setusers={setusers}/>}></Route>
    <Route path="/signup" element={<SignUp users={users} setusers={setusers}/>}></Route>
    <Route path="/landing" element={<Landing/>}></Route>
    </Routes>
    </BrowserRouter>
  </div>

  )
}


export default App;
