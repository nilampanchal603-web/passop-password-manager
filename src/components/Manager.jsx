import React, { useEffect, useState } from 'react'
import eye from '../assets/image/eye.png'
import view from '../assets/image/view.png'
import edit from '../assets/image/edit.png'
import { useRef } from 'react'
import { toast, ToastContainer, Bounce } from 'react-toastify'
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setpasswordArray] = useState([])

    const getpasswords = async () => {
        let req = await fetch("http://localhost:3000/")
        let passwords = await req.json()
        console.log(passwords)
        setpasswordArray(passwords)


    }
    useEffect(() => {
        getpasswords()

    }, [])
    const copyText = (text) => {
        toast('Copied to clipboard!');
        navigator.clipboard.writeText(text)
    }
    const showPassword = () => {
        passwordRef.current.type = "text"
        if (ref.current.src.includes(view)) {
            ref.current.src = eye
            passwordRef.current.type = "text"
        }
        else {
            ref.current.src = view
            passwordRef.current.type = "password"
        }
    }
    const savePassword = async () => {
        if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
            //If any such id exits in the db,delete it
            if (form.id) {
                await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: form.id }) })

            }



            setpasswordArray([...passwordArray, { ...form, id: uuidv4() }])
            await fetch("http://localhost:3000/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, id: uuidv4() }) })

            // localStorage.setItem("password", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
            // console.log([...passwordArray, form])
            setform({ site: "", username: "", password: "" })
            toast('Password Saved!')
        }
        else {
            toast.error("password not save")
        }

    }
    const deletePassword = async (id) => {
        let c = confirm("Do you really want to delet this password ?")
        if (c) {
            setpasswordArray(passwordArray.filter(item => item.id !== id))
            let res = await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) })
            // localStorage.setItem("password", JSON.stringify(passwordArray.filter(item => item.id !== id)))
            toast('Password Deleted!');
        }

    }
    const editPassword = (id) => {

        setform({ ...passwordArray.filter(i => i.id === id)[0], id: id })
        setpasswordArray(passwordArray.filter(i => i.id === id))

    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
                transition={Bounce}
            />
            <div className="absolute inset-0 -z-10 h-full w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]"></div>
            <div className="p-3 md:px-40 md:py-16 md:mx-auto min-h-[85vh]">
                <h1 className='text-4xl font-bold text-center'><span className='text-purple-700'>&lt;</span>Pass<span className='text-purple-500'>OP/ &gt;</span></h1>
                <p className='text-purple-900 text-lg text-center'>Your own Password Manager</p>
                <div className='text-black flex flex-col p-4 gap-8 items-center'>
                    <input type='text' value={form.site} onChange={handleChange} autoComplete="off" placeholder="Enter Website URL" className="rounded-full border border-purple-500 w-full p-4 py-1" name='site' id='site' />
                    <div className='flex  flex-col md:flex-row w-full justify-between gap-8'>
                        <input type='text' value={form.username} onChange={handleChange} autoComplete="off" placeholder="Enter Username" className="rounded-full border border-purple-500 w-full p-4 py-1" name='username' id='username' />
                        <div className="relative ">
                            <input type='password' ref={passwordRef} value={form.password} onChange={handleChange} autoComplete="new-password" placeholder="Enter Password" className="rounded-full border border-purple-500 w-full p-4 py-1 pr-10" name='password' id='password' /><span className='absolute right-1 top-1  cursor-pointer' onClick={showPassword}><img ref={ref} src={eye} width={26} className="p-1" /></span>
                        </div>
                    </div>
                    <button onClick={savePassword} className='flex justify-center items-center bg-purple-400 rounded-full px-8 py-2 w-fit hover:bg-purple-300 gap-2  border border-purple-900'><lord-icon src="https://cdn.lordicon.com/efxgwrkc.json" trigger="hover"></lord-icon>Save</button>
                </div>
                <div className="passwords">
                    <h2 className='font-bold text-2xl py-4'>Your Passwords</h2>
                    {passwordArray.length === 0 && <div>No password to show</div>}
                    {passwordArray.length != 0 &&
                        <table className="table-auto w-full rounded-md overflow-hidden md-10 ">
                            <thead className=' bg-purple-800 text-white'>
                                <tr>
                                    <th className='py-2'>Site</th>
                                    <th className='py-2'>Username</th>
                                    <th className='py-2'>Password</th>
                                    <th className='py-2'>Actions</th>
                                </tr>
                            </thead >
                            <tbody className='bg-purple-100'>
                                {passwordArray.map((item, index) => {
                                    return <tr key={index}>
                                        <td className='py-2 border border-white text-center gap-2'>
                                            <div className='flex items-center justify-center'>
                                                <a href={item.site} target='_blank'>{item.site}</a>
                                                <div className=' lordiconcopy size-7 cursor-pointer ' onClick={() => { copyText(item.site) }}>
                                                    <lord-icon src="https://cdn.lordicon.com/xuoapdes.json" trigger="hover" style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}></lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className=' py-2 border border-white text-center gap-2 '>
                                            <div className='flex items-center justify-center'>
                                                <span>{item.username}</span>
                                                <div className=' lordiconcopy size-7 cursor-pointer ' onClick={() => { copyText(item.username) }}>
                                                    <lord-icon src="https://cdn.lordicon.com/xuoapdes.json" trigger="hover" style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}></lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className=' py-2 border border-white text-center gap-2 '>
                                            <div className=' flex items-center justify-center'>
                                                {/* <span> {item.password}</span> */}
                                                <span> {"*".repeat(item.password.length)}</span>
                                                <div className=' lordiconcopy size-7 cursor-pointer ' onClick={() => { copyText(item.password) }}>
                                                    <lord-icon src="https://cdn.lordicon.com/xuoapdes.json" trigger="hover" style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}></lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className=' flex items-center justify-center gap-2 py-2 border border-white text-center '>
                                            <span className='cursor-pointer mx-1' onClick={() => { editPassword(item.id) }}><img src={edit} alt='edit' className='w-6 h-6' /></span>
                                            <span className='cursor-pointer mx-1' onClick={() => { deletePassword(item.id) }}><lord-icon src="https://cdn.lordicon.com/xyfswyxf.json" trigger="hover" ></lord-icon></span>
                                        </td>
                                    </tr>
                                })}


                            </tbody>
                        </table>}
                </div>
            </div>

        </>
    )
}

export default Manager
