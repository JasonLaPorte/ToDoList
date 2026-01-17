import axios from 'axios'
import type { Category } from '../types';
const serverURL = import.meta.env.VITE_SERVER_URL;

const categoryActions = {
  get: async (id:string) => {
    const result = await axios.get(serverURL+`/category/${id}`)
    return result.data
  },
  post: async (category:Category) =>{
    const result = await axios.post(serverURL+"/category",category)
    return result.data
  },
  patch: (category:Category) =>{
    console.log(category)
    axios.patch(serverURL+"/category",category).then((res) => {
       console.log(res.data? "Data: " + res.data : "catagory update failed");
    })
    .catch(err => console.error('Error:', err));
  },
  delete: (id:string,none_id:string) =>{
    axios.delete(serverURL+`/category/${id}/${none_id}`).then((res) =>{
      console.log(res.data? "Data: " + res.data : "category deletion failed");
    })
  }
}

export default categoryActions