import '../Resgister/index.css'

import { Component } from 'react'

import {Redirect} from 'react-router-dom'

import Cookies from 'js-cookie'

import Header from '../Header'

import './index.css'


class Login extends Component{
    state={
        username:'',
        password:'',
        showError:false,
        errMsg:''
    }

    setValues=(event)=>{
        const {type,value}=event.target
        if(type==="text"){
            this.setState({username:value})
        }else{
            this.setState({password:value})
        }
    }

    storeToken=(token)=>{
        const {history}=this.props
        Cookies.set("jwt_token",token,{expires:1})
        history.replace("/")
    }

    userSubmitted=async (event)=>{
        event.preventDefault()
        const {username,password}=this.state
        const API_URL = process.env.REACT_APP_API_URL || "http://localhost:4000"
        const options={
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({username,password})
        }
        const response=await fetch(`${API_URL}/login`,options)
        const data=await response.json()
        if(response.ok){
            this.storeToken(data.jwt_token)
        }else{
            this.setState({showError:true,errMsg:data.message})
        }
    }

    render(){
        const {username,password,showError,errMsg}=this.state
        const token=Cookies.get("jwt_token")
        if (token!==undefined){
            return <Redirect to="/" />
        }
        return(<>
        <Header/>
        <div className='backCard'>
            <form className='form' onSubmit={this.userSubmitted}>
                <div className='inputCard'>
                    <label>USERNAME</label>
                    <input onChange={this.setValues} value={username} type='text' placeholder='Enter Username'/>
                </div>
                <div className='inputCard'>
                    <label htmlFor='pass'>PASSWORD</label>
                    <input onChange={this.setValues} value={password} type='password' placeholder='Enter Password'/>
                </div>
                <button type='submit' className='loginbutton'>Login</button>
                {showError &&<p className='err2'>{errMsg}</p>}
            </form>
        </div>
        </>)
    }
}

export default Login