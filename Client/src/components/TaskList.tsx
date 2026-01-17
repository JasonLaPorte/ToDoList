
import { TrashIcon,PencilSquareIcon } from "@heroicons/react/24/outline"
import Tooltip from "@mui/material/Tooltip"
import type { Task } from "../types"

interface Props{
    category:string,
    title:string,
    description:string,
    due?:string,
    id:string
    category_id:string
    getTaskInfo: (task:Task,formType:number) => void
}

function TaskList(props:Props) {
    const taskInfo:Task={
        category_id:props.category_id,
        task_id:props.id,
        title: props.title,
        description: props.description,
        due_date: props.due? props.due : "",
        list_id:""
    }
    return (
        <div>
             <div className='grid grid-cols-7 place-items-center py-2'>
                <h2>{props.category}</h2>
                <h2>{props.title}</h2>
                <p className="col-span-3">{props.description}</p>
                <h2>{props.due? props.due.split('T')[0]: 'N/A'}</h2>
                <div className="flex gap-3">  
                    <button onClick={() => {props.getTaskInfo(taskInfo,1)}}>
                        <Tooltip title="Edit">
                            <PencilSquareIcon  className="size-6 hover:cursor-pointer"/>
                        </Tooltip>
                    </button>    
                    <button onClick={() => {props.getTaskInfo(taskInfo,2)}}> 
                        <Tooltip title="Delete">
                            <TrashIcon className="size-6 hover:cursor-pointer" />
                        </Tooltip>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default TaskList