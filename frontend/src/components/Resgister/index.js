import './index.css'

import { Component } from 'react'
import Header from '../Header'

class Register extends Component{
    state={
        username:'',
        email:'',
        password:'',
        age:'',
        gender:'Male',
        showError:false,
        errorMsg:"",
    }

    onUserSubmit=async (event)=>{
        event.preventDefault()
        const {username,email,password,gender,age}=this.state
        const userData={username,email,password,age,gender}
        const API_URL = process.env.REACT_APP_API_URL || "http://localhost:4000"
        const options={
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(userData)
        }
        const response=await fetch(`${API_URL}/register`,options)
        const data= await response.json()
        if(response.ok){
            alert(data.message)
            this.setState({username:'',email:'',password:'',gender:"Male",age:'',showError:false,errorMsg:''})
        }else{
            this.setState({showError:true,errorMsg:data.message})
        }
    }

    onSetValues=(event)=>{
        const {type,value}=event.target
        if(type==="text"){
            this.setState({username:value})
        }else if(type==="radio"){
            this.setState({gender:value})
        }else if(type==="number"){
            this.setState({age:value})
        }
        else{
            this.setState({[type]:value})
        }
    }

    render(){
        const {username,email,password,age,gender,showError,errorMsg}=this.state
        return(
            <>
            <Header/>
            <div className='backCard'>
                <form className='form' onSubmit={this.onUserSubmit}>
                    <div className='inputCard'>
                        <label htmlFor='name'>USERNAME</label>
                        <input type='text' id='name' placeholder='Enter username' value={username} onChange={this.onSetValues}/>
                    </div>
                    <div className='inputCard'>
                        <label htmlFor='email'>Email</label>
                        <input type='email' id='email' placeholder='Enter email' value={email} onChange={this.onSetValues}/>
                    </div>
                    <div className='inputCard'>
                        <label htmlFor='password'>PASSWORD</label>
                        <input type='password' id='password' placeholder='Enter password' value={password} onChange={this.onSetValues}/>
                    </div>
                    <div className='inputCard'>
                        <label htmlFor='age'>AGE</label>
                        <input type='number' id='age' placeholder='Enter age' value={age} onChange={this.onSetValues}/>
                    </div>
                    <label>GENDER</label>
                    <div className='inputCard2'>
                        <input className='radio' type='radio' id='male' name="gender" value="Male" checked={gender==="Male"} onChange={this.onSetValues}/>
                        <label htmlFor='male'>male</label>
                        <input className='radio' type='radio' id='female' name="gender" value="Female" onChange={this.onSetValues} checked={gender==="Female"}/>
                        <label htmlFor='female'>female</label>
                    </div>
                    <button type='submit' className='submitbutton'>Submit</button>
                    {showError&&<p className='err1'>{errorMsg}</p>}
                </form>
            </div>
            </>
        )
    }
}

export default Register