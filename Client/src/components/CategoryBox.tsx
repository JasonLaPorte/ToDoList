import { XMarkIcon } from "@heroicons/react/24/outline"
import type { Category } from "../types"
import CategoryItem from "./CategoryItem"
import Tooltip from "@mui/material/Tooltip"

interface Props{
    categories:Category[]
    closeFunction: () => void
}

function CategoryBox(props:Props){
    const none_id = props.categories.find((cateogry) => cateogry.title == 'none')?.category_id
    console.log(none_id);
    return(
        <div className="w-1/4 bg-[#4d4d4d] rounded-md py-3 ">
            <div className="flex justify-center gap-3">
                <button onClick={props.closeFunction}>
                    <Tooltip title="close">
                        <XMarkIcon className="size-6"/>
                    </Tooltip>
                </button>
                <h1>Categoires</h1>
            </div>
            {props.categories.map((category)=>{
                return(
                    <CategoryItem 
                        key={category.category_id}
                        none_id={none_id? none_id: ""}
                        category={category}
                        closeFunction={props.closeFunction}
                    />
                )
            })}
            
        </div>
    )
}

export default CategoryBox