
import { Form } from 'lucide-react';
import React,{useState} from 'react'

const Forms = () => {

    const [userName, setUserName] = useState('');
    const submitHandler = (e)=>{
        e.preventDefault();
        console.log(userName);
        setUserName("");
    }
  return (
    <div>
        <form onSubmit={(e)=>{
            submitHandler(e)
        }}>
            <input value={userName} type="text"
            className='border-2 border-blue-500 p-2 rounded-lg'
            placeholder="Enter your Name"
            onChange={(e)=>setUserName(e.target.value)}
             />
             <button className='bg-blue-500 text-white px-4 py-2 rounded-lg ml-2'>Submit</button>

        </form>

    </div>
  )
}

export default Forms