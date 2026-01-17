import { useEffect, useState } from "react"
import taskActions from "../composables/useTask"
import type {Task } from "../types";
import TaskList from "./TaskList";

interface Props{
    id:string,
    title:string,
    getTaskInfo: (task:Task,formType:number) => void
}

function CategoryList(props:Props){

    const [Tasks,setTasks] = useState<Task[]>([])

    useEffect(() =>{
        async function getTasks(){
            const results = await taskActions.get(props.id);
            setTasks(results)
        }
        getTasks();
    },[props.id])


    return(
        <div>
            {Tasks.map((task)=>{
                return(
                    <TaskList
                        key={task.task_id}
                        category={props.title}
                        category_id={props.id}
                        title={task.title}
                        description={task.description}
                        due={task.due_date}
                        id={task.task_id}
                        getTaskInfo={props.getTaskInfo}
                    />        
                )
            })}
        </div>
       

    )
}

export default CategoryList