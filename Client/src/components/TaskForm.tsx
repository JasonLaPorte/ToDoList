import { useEffect, useState, type ChangeEvent } from "react"
import type { Category, Task } from "../types"

interface Props{
    type:number,
    task?:Task,
    catagories:Category[],
    create_function: (task:Task,categoryName:string,type:number) => void
    delete_function: () => void
    cancel_function: () => void
}

function TaskForm(props:Props){
    const [task,setTask] = useState<Task>({
        task_id: "",
        category_id: "",
        title: "",
        description: "",
        due_date: undefined,
        list_id:""
    })
    const [categoryName,setCategory] = useState<string>("")
    useEffect(()=>{
        function getTaskInfo(){
                if(props.task){
                const prevCatName = props.catagories.find((category:Category) => category.category_id == props.task?.category_id);
                setTask(props.task);
                setCategory(prevCatName? prevCatName.title:"")
            }
        }
        getTaskInfo();
    },[props.task,props.catagories])
    function handleChange(event:ChangeEvent<HTMLTextAreaElement | HTMLInputElement>){
        const {name,value} = event.target;
        console.log(name,value)
        if(name!= "category_name"){
            setTask( (prevTask) =>{
                return {
                    ...prevTask,
                    [name]:value
                }
            })
        }else{
            setCategory(value)
        }
        
    }

    return(
        <div className="w-1/2 bg-[#4d4d4d] rounded-md ">
            <form className="flex flex-col gap-5 py-4" >
                <h1 className="text-center text-lg">{props.type == 2? "Delete List?" : "Enter Task Info"}</h1>
                <div className="grid grid-cols-3">   
                    <h1 className="text-center text-lg">Category</h1>
                    <h1 className="text-center text-lg">Name</h1>
                    <h1 className="text-center text-lg">Due Date</h1>
                    <input list="category-list" autoComplete="off" name="category_name" onChange={handleChange} type="text" placeholder="Category" disabled={props.type==2} value={categoryName} className=" mx-3 text-center bg-[rgba(100,100,100,0.87)]"/>
                    <datalist id="category-list">
                        <option data-value={-1} label="New Category"></option>
                         {props.catagories.map((category) =>{
                            return (
                                <option key={category.category_id} label={category.title}>{category.title}</option>
                            )
                         })}
                    </datalist>
                    <input name="title" onChange={handleChange} type="text" placeholder="List Name" disabled={props.type==2} value={task.title} className=" mx-3 text-center bg-[rgba(100,100,100,0.87)]"/>
                    <input type="Date" name="due_date" onChange={handleChange} placeholder="List Name" disabled={props.type==2} value={task.due_date?.split('T')[0]} className=" mx-3 text-center bg-[rgba(100,100,100,0.87)]"/>
                </div>  
                <h1 className="text-center text-lg">Description</h1>
                <textarea placeholder="Your description here..." disabled={props.type==2} onChange={handleChange} name="description" value={task.description} className=" mx-3 bg-[rgba(100,100,100,0.87)]"/>          
                <div className="flex justify-evenly gap-8">
                    <button onClick={props.cancel_function} className="bg-gray-500 rounded-md p-1 hover:outline-1 hover:outline-white">Cancel</button>
                    {props.type == 2? 
                        <button onClick={()=> {props.delete_function()}} className="bg-red-600 rounded-md p-1 hover:outline-1 hover:outline-white"> Delete </button> : 
                        <button disabled={task.title =="" || categoryName == ""} onClick={(event) => {event.preventDefault(); props.create_function(task,categoryName,props.type)}} className="bg-green-700 disabled:bg-gray-500 rounded-md p-1 hover:outline-1 hover:outline-white"> Confirm </button>}
                </div>      
            </form>
        </div>
    )
}

export default TaskForm