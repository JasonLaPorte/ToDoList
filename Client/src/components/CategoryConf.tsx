import {type Category} from "../types.ts"

interface Props{
    category:Category
    deleteFunction:(id:string)=>void,
    cancleFunction:()=>void
}


function CategoryConf(props:Props){
    return(
        <div className="w-1/4 bg-[#4d4d4d] rounded-md py-3 ">
            <h1 className="text-center">Delete {props.category.title}?</h1>
            <h2 className="text-center">All {props.category.title} items will be put in the "none" category</h2>
            <div className="flex justify-center gap-8">
                <button className="bg-gray-500 rounded-md p-1 hover:outline-1 hover:outline-white" onClick={props.cancleFunction}>Cancel</button> 
                <button onClick={()=>props.deleteFunction(props.category.category_id)} className="bg-red-600 rounded-md p-1 hover:outline-1 hover:outline-white"> Delete </button> 
            </div>    
        </div>
    )
}

export default CategoryConf