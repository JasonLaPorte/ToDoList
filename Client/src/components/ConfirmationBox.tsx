import { useEffect, useState, type ChangeEvent } from "react"

interface Props{
    type:number
    title?:string
    id?:string
    cancleFunction: () => void
    actionFunction: (id:string,type:number,title?:string) => void
}

function ConfirmationBox(props:Props){
    const [title,setTitle] = useState<string>("")

    useEffect(() =>{
        function defaultTitle(){
            if(props.title){
                setTitle(props.title);
            }
        }
        defaultTitle();
    },[props.title])

    function handleChange(event: ChangeEvent<HTMLInputElement>){
        const {value} = event.target;
        setTitle(value);
    }

    return(
        <div className="w-1/4 bg-[#4d4d4d] rounded-md ">
            <form className="flex flex-col gap-5 py-4" >
                <h1 className="text-center text-lg">{props.type == 2? "Delete List?" :" Enter a Name"}</h1>
                <input type="text" placeholder="List Name" disabled={props.type==2} value={title} className=" mx-3 text-center bg-[rgba(100,100,100,0.87)]" onChange={handleChange}></input>
                <div className="flex justify-center gap-8">
                    <button className="bg-gray-500 rounded-md p-1 hover:outline-1 hover:outline-white" onClick={props.cancleFunction}>Cancel</button>
                    {props.type == 2? 
                        <button onClick={()=>props.actionFunction(props.id? props.id:"",2)} className="bg-red-600 rounded-md p-1 hover:outline-1 hover:outline-white"> Delete </button> : 
                        <button onClick={() =>{
                        if(props.type == 0){props.actionFunction(title,props.type)}
                        else{props.actionFunction(props.id? props.id:"",props.type,title)}}} disabled={title==""} className="bg-green-700 disabled:bg-gray-500 rounded-md p-1 hover:outline-1 hover:outline-white"> Confirm </button>}
                </div>      
            </form>
        </div>
    )
}

export default ConfirmationBox