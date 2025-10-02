import React, { useState } from 'react'
import axios from "axios"
import UserenqueryList from './UserenqueryList';
import { useEffect } from 'react';

const UserEnqueryForm = () => {
  let [userenquery, setUserenquery] = useState({
    _id: "",
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  let [userenquerylist, setUserenquerylist] = useState([])

  let submitHandler = (e) => {
    e.preventDefault();
    //console.log(userenquery);
    if (userenquery._id) {
      axios.put(`http://localhost:5000/userenquirey/updateuser/${userenquery._id}`, userenquery)
        .then((res) => {
          //console.log(res.data)
          setUserenquery({
            name: "",
            email: "",
            phone: "",
            message: ""
          })
          getUserenquerylist();
        }).catch((err) => {
          console.log(err)
        })

    }
    else {
      axios.post("http://localhost:5000/userenquirey/create", userenquery)
        .then((res) => {
          setUserenquery({
            name: "",
            email: "",
            phone: "",
            message: ""
          })
          getUserenquerylist();
        }).catch((err) => {
          console.log(err)
        })
    }
  }

  let changeHandler = (e) => {
    setUserenquery({ ...userenquery, [e.target.name]: e.target.value });
  }

  let getUserenquerylist = (e) => {

    axios.get("http://localhost:5000/userenquirey/userlist")
      .then((res) => {
        setUserenquerylist(res.data);
        //console.log(res.data)

      }).catch((err) => {
        console.log(err);
      })

  }

  useEffect(() => {
    getUserenquerylist();
  }, [])


  return (
    <>
      <div className='bg-white h-screen w-full flex flex-row justify-center gap-6 mx-[0px] items-center'>
        <div className='h-[500px] w-[500px] shadow-2xl flex flex-col  bg-gray-900 border p-5 rounded-lg shadow-lg'>
          <p className='text-orange-500 text-4xl  text-shadow-lg text-center '>User Enquery</p>
          <form onSubmit={submitHandler} >
            <div className='flex flex-col m-[15px] p-[15px] '>
              <input type="text" name='name' placeholder='name' onChange={changeHandler} value={userenquery.name} 
              className='h-[50px] m-[10px] p-[10px]  bg-white rounded-2xl shadow-lg'  />
              <input type="email" name='email' placeholder='email' onChange={changeHandler} value={userenquery.email} 
              className='h-[50px] m-[10px] p-[10px]  bg-white rounded-2xl shadow-lg'  />
              <input type="tel" name='phone' placeholder='phone' onChange={changeHandler} value={userenquery.phone} 
              className='h-[50px] m-[10px] p-[10px]  bg-white rounded-2xl shadow-lg'  />
              <textarea name="message" placeholder="message" onChange={changeHandler} value={userenquery.message}
              className='h-[80px] m-[10px] p-[10px]  bg-white rounded-2xl shadow-lg' ></textarea>
              <input type="submit" value="save" 
              className='h-[50px] m-[10px] hover:bg-orange-400 border-none  bg-orange-500 rounded-2xl shadow-2xl  text-3xl ' />
            </div>
          </form>
        </div>
        <div className='border p-5 rounded-lg shadow-2xl'>

          <UserenqueryList getdata={getUserenquerylist} userenquerylist={userenquerylist} setUserenquery={setUserenquery} />
        </div>
      </div>
    </>
  )

}

export default UserEnqueryForm
