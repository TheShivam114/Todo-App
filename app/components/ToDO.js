import React from 'react'
import { FaPlus } from "react-icons/fa";
const ToDO = () => {
  return (
    <div>
      
        <button className="bg-blue-800 text-white w-full  flex justify-center items-center p-1"> 
          Add new task<FaPlus className='ml-2'/>
        </button>
    </div>
  );
}

export default ToDO