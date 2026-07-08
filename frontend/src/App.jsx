import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import { Toaster } from "react-hot-toast";
import UpdateModal from "./components/UpdateModal";
import { TodoProvider } from "./context/TodoContext";

const App = () => {
  return (
    <>
      <TodoProvider>
        <Toaster />
        <BrowserRouter>
          <Routes>

            <Route path="/" element={<Home />} />
            <Route path="/update/:id" element={<UpdateModal />} />

          </Routes>
        </BrowserRouter>
      </TodoProvider>

    </>
  )

}

export default App