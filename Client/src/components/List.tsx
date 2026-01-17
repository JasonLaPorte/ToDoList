import { TrashIcon,PencilSquareIcon, EyeIcon } from "@heroicons/react/24/outline" 
import Tooltip from "@mui/material/Tooltip";

interface Props{
    title:string,
    numItems:number,
    id:string,
    action:(id:string, type:number, title:string)=> void
    view:(id:string, name:string) => void
}


function ListDisplay(props:Props){
    return(
        <div className="grid grid-cols-3 gap-4 place-items-center py-2 bg-[#464444] rounded-b-md">
            <h3>{props.title}</h3>
            <h3>items: {props.numItems}</h3>
            <div className="flex gap-8">
                <button  onClick={() =>props.view(props.id,props.title)}>
                    <Tooltip title="View List">
                        <EyeIcon className="size-6 hover:cursor-pointer"/>
                    </Tooltip>
                </button>   
                <button onClick={() =>{ props.action(props.id,1,props.title)}}>
                    <Tooltip title="Edit">
                        <PencilSquareIcon  className="size-6 hover:cursor-pointer"/>
                    </Tooltip>
                </button>
                <button onClick={() => props.action(props.id,2,props.title)}> 
                    <Tooltip title="Delete">
                        <TrashIcon className="size-6 hover:cursor-pointer" />
                    </Tooltip>
                </button>
                
            </div>
            
        </div>
    )
}

export default ListDisplay;