import { CheckIcon, PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline"
import type { Category } from "../types"
import Tooltip from "@mui/material/Tooltip"
import { useEffect, useState, type ChangeEvent } from "react"
import categoryActions from "../composables/useCategory"
import CategoryConf from "./CategoryConf"

interface Props{
    category:Category
    none_id:string
    closeFunction: ()=>void
}





function CategoryItem(props:Props){
    const [editCat,setEditCat] = useState<boolean>(false)
    const [catName,setCatName] = useState<string>("")
    const [delConf,setDelConf] = useState<boolean>(false)


    useEffect(()=>{
        function getName(){
            setCatName(props.category.title)
        }
        getName()
    },[props.category.title])

    function handleChange(event:ChangeEvent<HTMLInputElement>){
        const {value} = event.target;
        setCatName(value);
    }
    async function deleteCategory(id:string){
        await categoryActions.delete(id,props.none_id);
        toggleConf();
        props.closeFunction();
    }
    function toggleConf(){
        setDelConf((prevState) => !prevState)
    }
    return (
        <div className="grid grid-cols-2 mx-8 my-3 ">
            <input onChange={handleChange} disabled={!editCat} className="bg-[rgba(100,100,100,0.87)] disabled:bg-[#4d4d4d]" name="catName"  value={catName}/>
            <div className="flex gap-6">
                {editCat?
                <button onClick={()=>{setEditCat(false);categoryActions.patch({
                    category_id:props.category.category_id,
                    list_id:props.category.list_id,
                    title:catName
                    })
                    }}>
                    <Tooltip title="Confirm">
                        <CheckIcon className="size-6"/>
                    </Tooltip>
                </button>:
                props.category.title != "none"?
                <div className="flex gap-4">
                    <button onClick={()=>{setEditCat(true);}}>
                        <Tooltip title="edit">
                            <PencilSquareIcon className="size-6"/>
                        </Tooltip>
                    </button>
                    <button onClick={toggleConf}>
                        <Tooltip title="Delete">
                            <TrashIcon className="size-6"/>
                        </Tooltip>
                    </button>
                </div>:<div/>
                }
               {delConf?
                    <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center">
                        <CategoryConf
                            category={props.category}
                            deleteFunction={deleteCategory}
                            cancleFunction={toggleConf}
                        />
                    </div>: <div/>}                
            </div>
        </div>
    )
}

export default CategoryItem