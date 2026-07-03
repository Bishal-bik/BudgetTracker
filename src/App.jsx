// import Form from "./components/Form";
// import Header from "./components/Header";
// import Footer from "./components/Footer";
// import PublicLayout from "./layouts/PublicLayout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/Dashboard";
import TaskPage from "./pages/TaskPage";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  

  return (
    <>  
    {/* <Login/> */}
    {/* <Register/> */}
    {/* <AdminLayout/> */}
    {/* <Dashboard/> */}
    {/* <TaskPage/> */}
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route index element={<Dashboard />} />
        <Route path="tasks" element={<TaskPage />} />
        <Route path="/admin" element={<AdminLayout/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
      </Routes>
    </BrowserRouter>
   </>
  )
}

export default App;

