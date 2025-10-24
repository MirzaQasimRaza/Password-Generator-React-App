import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'

function App() {

  const [password, setPassword] = useState("");
  const [length, setLength] = useState(8);
  const [isNumberAllowed, setisNumberAllowed] = useState(false);
  const [isCharAllowed, setisCharAllowed] = useState(false);
  const passwordRef = useRef(null);

  const generatePassword = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (isNumberAllowed) {
      str += "0123456789";
    }

    if (isCharAllowed) {
      str += "`~!@#$%^&*()_-+=";
    }

    for (let i = 0; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }

    setPassword(pass)

  }, [length, isNumberAllowed, isCharAllowed, setPassword])

  const copyToClipBoard = useCallback(() => {

    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, password.length);
    window.navigator.clipboard.writeText(password);

  }, [password])

  useEffect(() => {
    generatePassword();
  }, [length, isCharAllowed, isNumberAllowed, generatePassword])

  return (
    <>
      <div className='w-screen h-screen flex justify-center items-center'>
        <div className='flex justify-center items-center flex-col flex-wrap w-full max-w-md mx-auto px-4'>
          <h1 className='text-white font-bold font-sans'>Password Generator</h1>
          <div className='bg-gray-600 rounded-lg w-full py-4 flex flex-col justify-center items-center'>
            <div className='flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 w-full px-2'>
              <input
                type="text"
                className='bg-white rounded-lg p-2 text-orange-400 w-full sm:w-2/3'
                value={password}
                ref={passwordRef}
                readOnly
                placeholder='Password'
              />
              <button
                className='bg-blue-500 text-white font-bold px-4 py-2 rounded-lg w-full sm:w-auto'
                onClick={copyToClipBoard}
              >Copy
              </button>
            </div>
            <div className='flex flex-col sm:flex-row flex-wrap justify-center items-center gap-3 w-full px-3 mt-4'>
              <input
                type="range"
                value={length}
                min={8}
                max={30}
                onChange={(e) => setLength(e.target.value)}
              />
              <label className='font-bold font-mono'>Length: {length}</label>
              <input 
              type="checkbox"
              defaultChecked={isNumberAllowed}
              onChange={()=>{
                setisNumberAllowed((prev)=> !prev);
              }}
              />
              <label className='font-bold font-mono'>Numbers</label>
              <input 
              type="checkbox"
              defaultChecked={isCharAllowed}
              onChange={()=>{
                setisCharAllowed((prev)=> !prev);
              }}
              />
              <label className='font-bold font-mono'>Special Characters</label>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
