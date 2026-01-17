import axios from 'axios'
import type { Account } from '../types';
const serverURL = import.meta.env.VITE_SERVER_URL;

const accountActions = {
  get: async (account:{username:string,password:string}) => {
    const res = await axios.post(serverURL+`/account/check`,account)
      return res.data  
  },
  getID: async (id:string) =>{
    const res = await axios.get(serverURL+`/account/${id}`)
    console.log("got response")
    return res.data
  },
  post: async (account:Account) =>{
    const res = await axios.post(serverURL + `/account`, account)
    return res.data
  },
  delete: (id:string) =>{
    axios.delete(serverURL+`/account/${id}`).then((res) =>{
      console.log(res.data? "Data: " + res.data : "account deletion failed");
    })
  },
  patch: (account:Account) =>{
    axios.patch(serverURL + '/account',account).then((res) =>{
      console.log(res.data? "data: " + res.data : "update failed");
    })
  }
}

export default accountActions