import React, { useState } from 'react'
import './Login.css'
import logo from '../../assets/logo.png'
import {login,signup} from '../../firebase'
function Login() {
  const [signstate, setsignstate] = useState("Sign In")

  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  const userauth = async(e)=>{
    e.preventDefault()
    if(signstate==="Sign In"){
      await login(email,password);
    }
    else{
      await signup(name,email,password);
    }
  }
  return (
    <div className='login'>
      <img src={logo} className='login-logo' alt="" />

      <div className="login-form">
        <h1>{signstate}</h1>

        <form action="">

          {signstate==="Sign Up"?<input type="text" value={name} onChange={(e)=>setname(e.target.value)} placeholder='Your name'/>:<></>}
       

          <input type="email"  value={email} onChange={(e)=>setemail(e.target.value)} placeholder='Your email'/>
          <input type="password"  value={password} onChange={(e)=>setpassword(e.target.value)} placeholder='Your Password'/>

          <button onClick={userauth}>{signstate}</button>

          <div className="formhelp">
            <div className="remeber">
              <input type="checkbox"/>
              <label htmlFor="">Remeber me</label>
            </div>
            <p>Need Help?</p>
          </div>
        </form>

        <div className="formchange">
          {signstate==="Sign In"?   <p>New To Netflix? <span onClick={()=>setsignstate("Sign Up")}>Sign up Now</span></p>:<p>Already have account? <span onClick={()=>setsignstate("Sign In")}>Login Now</span></p>}
        
          
        </div>
      </div>
    </div>
  )
}

export default Login
