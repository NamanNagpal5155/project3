import React from 'react'
import { useRef, forwardRef } from 'react'

const Custominput = forwardRef(({ label, placeholder, classname }, ref) => {
  return (
    <div className="mb-5">
      <label className="block mb-2 text-sm font-semibold text-gray-700">
        {label}
      </label>
      <input
        ref={ref}
        type="text"
        placeholder={placeholder}
        className={`w-full px-4 py-2 border border-gray-300 rounded-xl
        text-gray-800 text-base font-medium
        placeholder:text-gray-400 placeholder:text-sm
        focus:outline-none focus:ring-2 focus:ring-blue-500
        focus:border-blue-500
        transition duration-200 shadow-sm ${classname}`}
      />
    </div>
  )
})


Custominput.displayName = 'Custom input'

function ResProps() {
  const inputref = useRef(null);
  const seconduseref = useRef(null);

  const focusinput = () => {
    inputref.current?.focus();
  }

  const secondinput = () => {
    seconduseref.current?.focus();
  }

  const getinputvalue = () => {
    if (inputref.current) {
      alert(`Input value : ${inputref.current.value}`);
    }
  }
  const getinputvalue2 = () => {
    if (seconduseref.current) {
      alert(`Input value : ${seconduseref.current.value}`);
    }
  }

  const clearinput = () => {
    inputref.current.value = '';
    inputref.current.focus();
  }
  const clearinput2 = () => {
    seconduseref.current.value = '';
    seconduseref.current.focus();
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 px-4">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-4">
          ResProps
        </h1>

        <p className="text-gray-600 text-sm text-center mb-8">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit.
          Voluptates officiis architecto ex laborum voluptatem sint?
        </p>

        <div>
          <Custominput
            ref={inputref}
            label='Enter Name:'
            input='text'
            placeholder='Fill the required field........'
          />

          <Custominput
            ref={seconduseref}
            label='Enter Email:'
            input='text'
            placeholder='Fill the required field...............'
          />
        </div>

        <div className="mt-6 space-y-3">
          <button
            onClick={focusinput}
            className="w-full bg-blue-500 hover:bg-blue-600 active:scale-95 
            text-black py-2.5 rounded-xl font-medium 
            transition duration-200 shadow-md"
          >
            First Input
          </button>

          <button
            onClick={secondinput}
            className="w-full bg-indigo-500 hover:bg-indigo-600 active:scale-95 
            text-black py-2.5 rounded-xl font-medium 
            transition duration-200 shadow-md"
          >
            Second Input
          </button>

          <button
            onClick={getinputvalue}
            className="w-full bg-green-500 hover:bg-green-600 active:scale-95 
            text-black py-2.5 rounded-xl font-medium 
            transition duration-200 shadow-md"
          >
            Get Input Value
          </button>
           <button
            onClick={getinputvalue2}
            className="w-full bg-green-500 hover:bg-green-600 active:scale-95 
            text-black py-2.5 rounded-xl font-medium 
            transition duration-200 shadow-md"
          >
            Get Input Value 2
          </button>

          <button
            onClick={clearinput}
            className="w-full bg-red-500 hover:bg-red-600 active:scale-95 
            text-white py-2.5 rounded-xl font-medium 
            transition duration-200 shadow-md"
          >
            Clear Input
          </button>
          <button
            onClick={clearinput2}
            className="w-full bg-red-500 hover:bg-red-600 active:scale-95 
            text-white py-2.5 rounded-xl font-medium 
            transition duration-200 shadow-md"
          >
            Clear Input second
          </button>
        </div>
      </div>
    </div>
  )
}

export default ResProps
