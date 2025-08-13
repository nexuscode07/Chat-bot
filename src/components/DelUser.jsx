import React, { useState } from "react";
import { MdDelete } from "react-icons/md";


function DelUser() {

    const[isOpen,setIsOpen]=useState(false)


    const handlePopup = () => {
        setIsOpen(!isOpen)
    }

    const handleDelete = () => {
    console.log('Hello')
    }

  return (
    <>
      <MdDelete onClick={handlePopup} className="cursor-pointer text-4xl"/>
      {isOpen && (
      <div className='w-full  h-screen bg-black/60 absolute top-0 left-0 z-10  flex justify-center items-center'>
        <div className='bg-white w-1/3 p-4 rounded-md flex flex-col gap-6'>
          <h1 className='text-xl text-black text-center font-bold'>Are You Sure You Want to Delete...</h1>
          <div className='flex justify-end gap-3'>
              <button onClick={ handleDelete} className='bg-red-600 text-white px-5 py-2 rounded-md cursor-pointer'>Delete</button>
      <button onClick={handlePopup} className='bg-gray-600 text-white px-5 py-2 rounded-md cursor-pointer'>Cancel</button>

          </div>
      </div>
      </div>
     )}
    </>
  );
}

export default DelUser;
