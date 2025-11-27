import './App.css'
import axios from 'axios'

const serverURL = import.meta.env.VITE_SERVER_URL;

console.log(serverURL);

const apiCall = () => {
  axios.get(serverURL+"/account").then((data) =>{
    console.log(data.data)
  })
}

function App() {

  return (
      <div className="card">
        <button onClick={apiCall}> make call</button>
      </div>
  )
}

export default App
