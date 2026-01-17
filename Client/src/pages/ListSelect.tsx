import {useState, useEffect } from 'react'
import listActions from '../composables/useList.ts'
import Cookies from 'js-cookie'
import type { List } from '../types.ts'
import taskActions from '../composables/useTask.ts'
import ListDisplay from '../components/List.tsx'
import { ArrowLeftStartOnRectangleIcon, PlusIcon } from '@heroicons/react/24/outline'
import ConfirmationBox from '../components/ConfirmationBox.tsx'



interface Props{
    getListId: (id:string,title:string) => void
    signOut:() => void
}

function ListSelect(props:Props){
    const [lists, setLists] = useState<{list_info:List,count:number}[]>([])
    const [confBox,setConfBox] = useState<{show:boolean,type:number,list_id?:string,list_title?:string, action:(title:string, type:number) => void}>({show:false,type:0,action:createNewList});
    function prepNewList(){
        setConfBox({show:true, type:0,action:createNewList});
    }

    function cancleListChange(){
        setConfBox({show:false,type:0,action:createNewList})
    }

    function createNewList(title:string){
        if(account){
            listActions.post({title:title, account_id:account});
        }
    }
    function changeList(id:string,type:number,title?:string){
        if(type == 2){
            listActions.delete(id)
        }else if(title){
            console.log("patching list",id,title)
            listActions.patch({
                account_id: account? account:"",
                list_id:id,
                title:title
            })
        }
        
    }
    function prepListChange(id:string,type:number,title:string){
        setConfBox({
            show:true,
            type:type,
            list_id:id,
            list_title:title,
            action:changeList
        })
    }
    const account = Cookies.get('account');  
    useEffect(() =>{
        async function getLists(){
            if(account){
                const results =  await listActions.get(account)
                const list_data = await Promise.all(
                    results.map(async (result:{list_id:string,account_id:string,title:string})=>{
                        const actions = await taskActions.get(result.list_id)
                        return{
                            list_info:{
                                list_id:result.list_id,
                                account_id: result.account_id,
                                title: result.title
                            },
                            count:actions.length
                        }
                    })
                )
                setLists(list_data)
            }
        }
        getLists();
    },[account])
    return(
        <div className='m-10'> 
            <div className='grid grid-cols-3 place-items-center m-10 sticky top-3'>
                <div className='mb-20'>
                    <button className='flex bg-blue-700 rounded-md p-2 hover:cursor-pointer hover:outline-1 hover:outline-white' onClick={props.signOut}>
                        <ArrowLeftStartOnRectangleIcon className='size-7'/>  <p> New List</p>
                    </button>
                </div>
                <h1 className='mb-20 text-3xl'>Your Lists</h1>
                <div className='mb-20'>
                    <button className='flex bg-green-700 rounded-md p-2 hover:cursor-pointer hover:outline-1 hover:outline-white' onClick={prepNewList}>
                        <PlusIcon className='size-6'/>  <p> New List</p>
                    </button>
                </div>
            </div>
            <div className='grid grid-cols-3 place-items-center bg-[#5e5c5c] rounded-t-md py-2'>
                <h1>List Name</h1>
                <h1>Item Count</h1>
                <h1>Actions</h1>
            </div>
            {lists.length == 0?
                <div/>: 
                (<div className='bg-[#464444] rounded-b-md'>
                    {lists.map((list)=>{
                        return(
                            <ListDisplay
                                key={list.list_info.list_id}
                                id={list.list_info.list_id}
                                title={list.list_info.title}
                                numItems={list.count}  
                                action={prepListChange}
                                view={props.getListId}
                            />
                        )
                    })}
                </div>)
            }
              
            {confBox.show? 
                <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center">
                    <ConfirmationBox
                        type={confBox.type}
                        id={confBox.list_id}
                        title={confBox.list_title}
                        cancleFunction={cancleListChange}
                        actionFunction={confBox.action}
                    />
                </div>:null
            }
            
                   
        </div>
    )
}

export default ListSelect