import { useEffect, useState } from 'react'
import categoryActions from '../composables/useCategory.ts'
import type { Category, Task } from '../types.ts'
import { ArrowLeftIcon, Bars3Icon } from '@heroicons/react/24/outline'
import { PlusIcon } from '@heroicons/react/24/outline'
import Cookies from 'js-cookie'
import { useNavigate } from 'react-router-dom'
import CategoryList from '../components/CategoryList.tsx'
import taskActions from '../composables/useTask.ts'
import TaskForm from '../components/TaskForm.tsx'
import CategoryBox from '../components/CategoryBox.tsx'



function TaskSelect() {

    const [Categories,setCategories] = useState<Category[]>([])
    const [showTaskForm, setShowTaskform] = useState<{show:boolean,type:number}>({show:false,type:0});
    const [formTask, setFormTask] = useState<Task | undefined>()
    const [showCatList,setShowCatList] = useState<boolean>();
    const list = Cookies.get('list')
    const list_id = list?.split(' ')[0]
    const list_name = list?.split(' ')[1]
    const navigate = useNavigate();
    useEffect(()=>{
        async function getTasks(){
            if(list_id){
                const results = await categoryActions.get(list_id.toString());
                setCategories(results)
            }    
        }
        getTasks()
    },[list_id,showTaskForm])

    async function createTask(task:Task,categoryName:string,type:number){
        let taskCategory = Categories.find((category) => category.title === categoryName)
        if(!taskCategory){
            await categoryActions.post({
                list_id:list_id? list_id: "",
                title:categoryName,
                category_id: ""
            })
            if(list_id){
                const updatedCategories = await categoryActions.get(list_id?.toString())
                setCategories(updatedCategories)
                taskCategory = updatedCategories.find((category:Category) => category.title === categoryName)
                
            }

        }
        task.category_id = taskCategory? taskCategory.category_id : ""
        task.list_id= list_id? list_id : ""
        console.log(task,taskCategory)
        if(type == 0){
            taskActions.post(task);
        }else{
            taskActions.patch(task)
        }
        setShowTaskform({show:false,type:0})
        navigate(0)
    }
    function displayForm(){
        setShowTaskform({show:true,type:0});
    }
    function prepTaskInfo(task:Task,formType:number){
        setFormTask(task)
        setShowTaskform({show:true,type:formType})
    }
    async function deleteTask(){
        await taskActions.delete(formTask? formTask.task_id: "")
    }
    function cancelForm(){
        setShowTaskform({show:false,type:0})
    }
    function toggleCatList(){
        setShowCatList((prevVal) => { if(prevVal){navigate(0)} return(!prevVal)})            
    }
    return (
        <div>        
            <div className='sticky top-0 bg-[#242424] mb-0'>
                <h1 className='mb-20 text-center mt-5 text-4xl'>{list_name}</h1>
                <div className='grid grid-cols-3 place-items-center m-10'>
                    <div className='mb-20'>
                        <button onClick={toggleCatList} className='flex gap-1 bg-blue-700 rounded-md p-2 hover:cursor-pointer'>
                            <Bars3Icon className='size-6'/> <p> Categories </p>
                        </button>
                    </div>
                    <div className='mb-20'>
                        <button onClick={displayForm} className='flex bg-green-700 rounded-md p-2 hover:cursor-pointer'>
                            <PlusIcon className='size-6'/>  <p> New Item</p>
                        </button>
                    </div>
                    <div className='mb-20'>
                        <button className='flex gap-1 bg-gray-500 rounded-md p-2 hover:outline-1 hover:outline-white hover:cursor-pointer' onClick={() =>{navigate('../ListView')}}>
                            <ArrowLeftIcon className='size-6'/> <p>Back</p>
                        </button>
                    </div> 
                </div>
                <div className='grid grid-cols-7 place-items-center bg-[#5e5c5c] mx-10 p-2 rounded-t-md'>
                    <h2>Category</h2>   
                    <h2>Name</h2>
                    <h2 className='col-span-3'>Description</h2>
                    <h2>Due Date</h2>
                    <h2>Actions</h2>
                </div>
            </div>
                
            <div className='mx-10'>
                {Categories.length ==0?(<div>add items</div>) : 
                (<div className='bg-[#464444] mt-0 rounded-b-md h-1/2 mb-10'>
                    {Categories.map((category) =>{
                        return(
                            <CategoryList
                                key={category.category_id + "list"}
                                id={category.category_id}
                                title={category.title}
                                getTaskInfo={prepTaskInfo}
                            /> 
                        )
                    })}
                    
                </div>)}
                {showTaskForm.show == true? 
                    <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center">
                        <TaskForm 
                            type={showTaskForm.type}
                            catagories={Categories}
                            task={formTask}
                            create_function={createTask}
                            cancel_function={cancelForm}
                            delete_function={deleteTask}
                        />
                    </div>:
                    <div/>}
                    {showCatList == true?
                        <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center">
                            <CategoryBox
                                categories={Categories}
                                closeFunction={toggleCatList}
                            />
                        </div>
                        : <div/>
                    }
                
            </div>
            
            
        </div>
    )
}

export default TaskSelect
