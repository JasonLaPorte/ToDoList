import axios from 'axios'
import type { Task } from '../types';
const serverURL = import.meta.env.VITE_SERVER_URL;

const taskActions = {
  get: async (id:string) => {
    const result = await axios.get(serverURL+`/task/${id}`)
    return result.data
  },
  post: (task:Task) =>{
    axios.post(serverURL+"/task",task).then((res) => {
       console.log(res.data? "Data: " + res.data : "task creation failed");
    })
    .catch(err => console.error('Error:', err));
  },
  patch: (task:Task) =>{
    axios.patch(serverURL+"/task",task).then((res) => {
       console.log(res.data? "Data: " + res.data : "task update failed");
    })
    .catch(err => console.error('Error:', err));
  },
  delete: (id:string) =>{
    axios.delete(serverURL+`/task/${id}`).then((res) =>{
      console.log(res.data? "Data: " + res.data : "task deletion failed");
    })
  }
}

export default taskActions