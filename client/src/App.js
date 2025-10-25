import './App.css';
import { useEffect, useState } from 'react';
import Axios from 'axios';

function App() {

  const [password, setPassword] = useState('');
  const [title, setTitle] = useState('');
  const [passwordList, setPasswordList] = useState([]);

  useEffect(()=>{
    Axios.get('showpassword').then((response)=>{
      setPasswordList(response.data);
    });
  }, []);
  const addPassword = () =>{
    try {
      Axios.post('addpassword', {password: password, title: title});
    } catch (error) {
      console.error(error);
    } 
  }

  const decryptPassword = (encryption) =>{
    Axios.post("decryptpassword", {password: encryption.password, iv: encryption.iv}).then((response)=>{
      console.log(response.data);
      setPasswordList(passwordList.map((val)=> {
        return val.id === encryption.id ? {id: val.id, password: val.password, title: response.data, iv: val.iv} : val;
      }))
    })
  }



  return (
    <div className="App">
      <div className='AddingPassword'>
        <input type="text" placeholder='password123' onChange={(event)=>{
          setPassword(event.target.value);
        }} />
        <input type="text" placeholder='Facebook' onChange={(event)=>{
          setTitle(event.target.value);
        }} />
        <button onClick={addPassword}>Add Password</button>
      </div>

      <div className='passwords' >
        {passwordList.map((val, key)=>{
          return <div className='password' onClick={()=>{decryptPassword({password: val.password, iv: val.iv, id: val.id})}} key={key}>
            <h3> {val.title} </h3>
            </div>
        })}
      </div>  

    </div>
  );
}

export default App;
