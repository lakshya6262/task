import React, {useContext } from 'react';
import { ApiContext } from './AppProvider'

const Displaydata = () => {
    const { currentdata,shownext } = useContext(ApiContext);

    return(
        <>
        <div className='text-5xl pt-16 pl-16 grid grid-cols-3 gap-4'>
        {currentdata.map((value,key) => (
            <>
            <div className='border-white-2 bg-white w-sm h-5xl rounded-md  '>
             <h1 id={key}>{value.userId}</h1>
             <h1 >{value.id}</h1>
             <p className='text-2xl p-2'>{value.title}</p>
             </div>
            </>
        ))}
        </div>
        <button onClick={shownext} className='ml-16 m-5 text-3xl border-white-2 bg-white w-sm h-5xl rounded-md item-center '>
            Next
        </button>
        </>
    )
}
export default Displaydata;