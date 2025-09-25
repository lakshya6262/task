import React, {useContext, useState} from 'react';
import { ApiContext } from './AppProvider'
import Displaydata from './Displaydata'
import './App.css';

function App() {

  // const {data,loading} = useContext(ApiContext);


  // if(loading) return <h1>Please wait</h1>;

  return (
    // <>
    //     <div className='text-5xl pt-16 pl-16 grid grid-cols-3 gap-4'>
    //   {data.map((value,key) => (
    //       <div className='border-white-2 bg-white w-sm h-5xl rounded-md  '>
    //         <h1>{value.userId}</h1>
    //         <h1>{value.id}</h1>
    //         <p>{value.title}</p>
    //         </div>
    //     ))}
    //   </div>
    // </>
 <div>
  <Displaydata/>
 </div>
  )
}

export default App
