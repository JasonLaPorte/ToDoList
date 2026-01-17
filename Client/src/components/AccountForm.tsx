import { useState, type ChangeEvent, type MouseEvent} from "react"
import { useNavigate } from 'react-router-dom';

interface Props {
    onLogin:(account_info:{username:string,password:string},type:boolean) => Promise<boolean>
    create:boolean
}

function AccountForm(props:Props){
    const navigate = useNavigate();
    const [account_info,setAccountInfo] = useState<{username:string,password:string}>({username:"",password:""})

    const [pwdCheck,setPwdCheck] = useState<string>("")



    function handleChange(event: ChangeEvent<HTMLInputElement>){
        const {name,value} = event.target;
        setAccountInfo((prevInfo) =>{
            return{
                ...prevInfo,
                [name]:value
            }
        })
    }
    async function handleSubmit(event:MouseEvent<HTMLButtonElement>){
        event.preventDefault();
        const result = await props.onLogin(account_info,props.create);
        if(result){
            navigate('/ListView');
        }
    }

    function updatePWDCheck(event:ChangeEvent<HTMLInputElement>){
        const {value} = event.target
        setPwdCheck(value);
    }

    function disableChecks(){
        if(account_info.password == "" ||  account_info.username == ""){
            return true
        }
        if(props.create && pwdCheck != account_info.password){
            return true;
        }
    }

    return(
        <div>
            <div>
                <form className= "flex flex-col items-center">
                    <h2 className="m-3 mt-6 text-2xl">Email</h2>
                    <input className="rounded-md m-3 mx-10 py-1 text-center text-2xl bg-[rgba(100,100,100,0.87)]" type="text" name="username" placeholder="Email" value={account_info.username} onChange={handleChange}></input>
                    <h2 className="m-3 text-2xl">Password</h2>
                    <input className="rounded-md py-1 m-3 text-2xl text-center bg-[rgba(100,100,100,0.87)]" type="text" name="password" placeholder="password"value={account_info.password} onChange={handleChange}></input>
                    {props.create?
                    <div>
                        <h2 className="text-center m-3 text-2xl">Confirm Password</h2>
                        <input onChange={updatePWDCheck} className="rounded-md py-1 m-3 text-2xl text-center bg-[rgba(100,100,100,0.87)]" type="text" name="password" placeholder="password"value={pwdCheck}></input>
                    </div>:
                    <div/>}
                    <button disabled={disableChecks()} className="bg-[rgba(34,34,34,0.87)] disabled:bg-[rgba(131,130,130,0.87)] disabled:hover:cursor-default hover:cursor-pointer rounded-md px-3 py-1 mt-3 mb-6 text-2xl" onClick={handleSubmit}>{props.create? "Create Account" : "Log in"}</button>
                </form>      
            </div>
        </div>
    )
}

export default AccountForm