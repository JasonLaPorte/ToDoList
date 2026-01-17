import axios from 'axios'
import type { List } from '../types';
const serverURL = import.meta.env.VITE_SERVER_URL;

const listActions = {
  get: async (id:string) => {
    const result = await axios.get(serverURL+`/list/${id}`)
    return result.data;
  },
  post: (list:{title:string,account_id:string}) =>{
    axios.post(serverURL+'/list',list).then((res) => {
       console.log(res.data? "Data: " + res.data : "list creation failed");
    }).catch(err => console.error('Error:', err));
  },
  delete: (id:string) =>{
    axios.delete(serverURL+`/list/${id}`).then((res) =>{
      console.log(res.data? "Data: " + res.data : "list deletion failed");
    })
  },
  patch: (list:List) =>{
    axios.patch(serverURL+'/list',list).then((res) => {
       console.log(res.data? "Data: " + res.data : "list update failed");
    }).catch(err => console.error('Error:', err));
  }
}

export default listActions