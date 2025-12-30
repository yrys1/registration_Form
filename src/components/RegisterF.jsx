import { useState,useEffect,useRef } from "react";

const RegisterF=()=>{
    const[email,setEmail]=useState(()=>{
    const emailSave = localStorage.getItem("key");
    return emailSave ? JSON.parse(emailSave) : "";
    })
    const[pass,setPass]=useState("")
    const[confirm,setConfirm]=useState("")
    const[error,setError]=useState("")

    const emailRef=useRef(null)
    const passwordRef=useRef(null)
    const confirmRef=useRef(null)

    const submitForm=(e)=>{
        e.preventDefault();

        if(!email){
            setError("Input Email")
            emailRef.current.focus();
            return;
        }

        if(!pass){
            setError("Inpit pass")
            passwordRef.current.focus();
            return;
        }

        if(pass.length<6){
            setError("Password must be at least 6 characters")
            passwordRef.current.focus();
            return;
        }

        if(confirm !== pass){
            setError("Passwords do not match")

            confirmRef.current.focus()
            return;
        }


        setError("")
        console.log("Registration successful")
        setEmail("")
        setPass("")
        setConfirm("")
    }


    useEffect(()=>{
        localStorage.setItem("key",JSON.stringify(email))
    },[email])

    return(
        <form onSubmit={submitForm}>

            
            <input 
            ref={emailRef}
            value={email}
            type="email"
            onChange={(e)=>setEmail(e.target.value)}
            placeholder="Email" />

           <p> <input 
            ref={passwordRef}
            value={pass}
            type="password"
            onChange={(e)=>setPass(e.target.value)}
            placeholder="Password" /></p>


           <p> <input 
            ref={confirmRef}
            value={confirm}
            type="password"
            onChange={(e)=>setConfirm(e.target.value)}
            placeholder="Confirm" /></p>

            {error && <p  style={{color:"red"}}>{error}</p>}
           <p> <button type="submit">Sing up</button></p>

        </form>
    )
}

export default RegisterF;