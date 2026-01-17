import {Routes,Route} from 'react-router-dom';
import TaskSelect from './pages/TaskSelect.tsx'
import Login from './pages/Login.tsx';
import ListSelect from './pages/ListSelect.tsx';
import Cookies from 'js-cookie'
import { useNavigate, useLocation} from 'react-router-dom';
import { useEffect } from 'react';
function App() {
  const navigate = useNavigate();
  const location = useLocation();
  function viewListId(id:string, name:string){
    Cookies.set('list', (id + " " + name));
    navigate(`/TaskView`);
  }

  function signOut(){
    Cookies.remove('account');
    navigate('/')
  }
    useEffect(()=>{
      if(!Cookies.get('account') && location.pathname != '/')
      navigate('/');
    })

  return (
    <div className='w-screen h-screen'>
      <Routes>
        <Route path='/TaskView' element={<TaskSelect/>}/>
        <Route path='/' element={<Login/>}/>
        <Route path='ListView' element={<ListSelect getListId={viewListId} signOut={signOut}/>}/>
      </Routes>      
    </div>
  )
}

export default App
