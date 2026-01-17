import accountActions from '../composables/useAccount.ts'
import AccountForm from '../components/AccountForm.tsx'
import Cookies from 'js-cookie'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';


function Login(){
    const navigate = useNavigate();
    async function onLogin(account:{username:string,password:string},type:boolean){
    if(!type){
        const foundAccount = await accountActions.get(account);
        if(foundAccount){
            Cookies.set('account', foundAccount.account_id, {expires:3})
            navigate("/ListView");

        }
        else{
            setLoginError({show:true,type:false})
        }
    }
    else{
       const createAccount = await accountActions.post({
            ...account,
            account_id:""                  
        })
        if(createAccount){
            onLogin(account,false)
        }
        else{
            setLoginError({show:true,type:true})
        }
    }
    
    return false
}

    const [createAccount,setCreateAccount] = useState<boolean>(false);
    const [loginError,setLoginError] = useState<{type:boolean,show:boolean}>({type:false,show:false})


    return (
            <div className='w-full h-full flex justify-center items-center flex-col'>
                <h1 className='text-7xl'>Welcome</h1>
                <h2 className='text-2xl pb-3'>Please Sign in</h2> 
                <div className='bg-[rgba(88,88,88,0.5)] rounded-md align-middle pb-3'> 
                {loginError.show? 
                    <div className='text-center mt-3 text-red-600'>
                        {!loginError.type? <h1>Invalid Credentials, try again</h1> : <h1>Account Creation Failed</h1> }
                    </div> : <div/>}        
                <AccountForm
                    onLogin={onLogin}
                    create={createAccount}
                />
                {!createAccount?
                <h2 className='text-center'>Dont have an account? <button onClick={()=>{setCreateAccount((prevState) =>!prevState)}} className="text-blue-400 underline hover:cursor-pointer">Create One</button></h2>:
                <h2 className='text-center'>Already have an account? <button onClick={()=>{setCreateAccount((prevState) =>!prevState);setLoginError({show:false,type:false})}} className="text-blue-400 underline hover:cursor-pointer">Log in</button></h2>}
                </div>
            </div>
            
    )
}

export default Login
