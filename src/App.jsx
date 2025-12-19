import { BrowserRouter, Routes, Route } from "react-router-dom";
import CoverPage from "./Pages/CoverPage";
import NewTask from "./Pages/NewTask";
import AllTask from "./Pages/AllTask";
import ErrorPage from "./Pages/ErrorPage";
import Navbar from "./layout/Navbar";
import Task from "./Pages/Task";

function App() {
  return (
    <>
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path="/" element={<CoverPage />} />
        <Route path="/Alltask" element={<AllTask />} />
        <Route path="*" element={<ErrorPage />} />
        <Route path="/task-id/:id" element={<Task />}/>
        <Route path="/New-task" element={<NewTask />} />  
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App
