import  {useState,createContext,useEffect,useContext} from "react";
import toast from "react-hot-toast";
import axios from "axios";

const TodoContext = createContext();

export const TodoProvider = ({children})=>{
    
    const [todo, setTodo] = useState([]);
      const [task, setTask] = useState("");
      const [flag, setFlag] = useState(false);
    
      async function addTodo() {
        const trimmedTask = task.trim();
    
        if (!trimmedTask) {
          toast.error("Task cannot be empty.");
          setTask("");
          return;
        }
    
        const alreadyExists = todo.some(
          (item) => item.title.trim().toLowerCase() === trimmedTask.toLowerCase()
        );
    
        if (alreadyExists) {
          toast.error("Task already exists.");
          setTask("");
          return;
        }
    
        const data = {
          title: trimmedTask,
        };
    
        try {
          setFlag(false);
          await axios.post("http://localhost:8001/create", data);
          setFlag(true);
          setTask("");
          toast.success("Task added successfully");
        } catch (error) {
          toast.error("Something went wrong.");
          console.error(error);
          setTask("");
        }
      }
    
      async function getAll() {
        const apiCall = await axios.get("http://localhost:8001/getAll");
        setTodo(apiCall.data.data)
      }
    
     async function delTodo(id) {
      const apiCall = await axios.delete(`http://localhost:8001/delete/${id}`);
      toast.success("Todo deleted successfully");
      getAll();
    }
    

     async function updateTodo(id,data) {
        const result = await axios.put(`http://localhost:8001/update/${id}`, data)
        console.log(result);
        toast.success("Todo updated successfully");
        getAll();
    }
    
      useEffect(() => {
        getAll()
      }, [flag])


      return (
        <TodoContext.Provider value={{
          task,
          setTask,
          todo,
          addTodo,
          getAll,
          delTodo,
          updateTodo
        }}>
          {children}
        </TodoContext.Provider>
      )
}


// Custom hook to use the TodoContext
export const useTodo = () => useContext(TodoContext);