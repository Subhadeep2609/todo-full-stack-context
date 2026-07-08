
import Header from "../components/Header";
import Footer from "../components/Footer";
import MainSection from "../components/MainSection";
import { useTodo } from "../context/TodoContext";



const Home = () => {
  
  const {task,setTask,todo,addTodo} = useTodo();

  return (
    <>

      <Header />
      <div className="flex justify-center items-center mb-8 mt-20">
        <input className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 me-4" type="text" value={task} placeholder="Enter task" onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              addTodo()
            }
          }}
        />
        <button className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500" onClick={addTodo}>Add</button>

      </div>

      <MainSection todo={todo} />

      <Footer />

    </>
  )
}

export default Home