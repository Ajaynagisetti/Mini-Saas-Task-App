import './index.css'

import { Component } from 'react'

import Cookies from 'js-cookie'

import {v4 as uuidv4} from 'uuid'

import ListItems from '../ListItems';



class Home extends Component{
    state={
        username:'',
        showError:false,
        errMsg:'',
        task:'',
        taskList:[],
    }

    componentDidMount(){
        this.getTheUserDetails()
    }

    getTheUserDetails=async()=>{
        const token=Cookies.get("jwt_token")
        const options={
            method:"GET",
            headers:{
                "Content-Type":"application/json",
                Authorization:`Bearer ${token}`
            }
        }
        const response =await fetch("http://localhost:4000/",options)
        const data=await response.json()
        if(response.ok){
            this.setState({username:data.username,taskList:data.taskList,task:""})
        }else{
            this.setState({showError:true,errMsg:data.message})
        }
    }

    logOut=()=>{
        Cookies.remove("jwt_token")
        const {history}=this.props
        history.replace("/login")
    }

    setTheTask=(event)=>{
        this.setState({task:event.target.value})
    }

    addTheNewTask= async(event)=>{
        event.preventDefault()
        const {task}=this.state
        if(task.length===0){
            alert("Task must not be empty")
        }else{
            const newTask={
                id:uuidv4(),
                task,
                status:"pending",
            }
            const token=Cookies.get("jwt_token")
            const options={
                method:"POST",
                headers:{
                    "Content-Type":"application/json",
                    Authorization:`Bearer ${token}`
                },
                body:JSON.stringify(newTask)
            }
            const response=await fetch("http://localhost:4000/addTask",options)
            const data=await response.json()
            if(response.ok){
                this.getTheUserDetails()
            }else{
                this.setState({showError:true,errMsg:data.message})
            }
        }
    }

    setStatus= async(id,status)=>{
        const token=Cookies.get('jwt_token')
        const updateData={id,status}
        const options={
            method:"PUT",
            headers:{
                "Content-Type":"application/json",
                Authorization:`Bearer ${token}`
            },
            body:JSON.stringify(updateData),
        }
        const response=await fetch("http://localhost:4000/updateTask",options)
        const data=await response.json()
        if(response.ok){
            this.getTheUserDetails()
        }else{
            this.setState({showError:true,errMsg:data.message})
        }
    }

    deleteItemFromList= async(id)=>{
        const token=Cookies.get('jwt_token')
        const deleteId={id}
        const options={
            method:"DELETE",
            headers:{
                "Content-Type":"application/json",
                Authorization:`Bearer ${token}`,
            },
            body:JSON.stringify(deleteId),
        }
        const response=await fetch("http://localhost:4000/deleteTask",options)
        const data= await response.json()
        if(response.ok){
            this.getTheUserDetails()
        }else{
            this.setState({showError:true,errMsg:data.message})
        }
    }

    render(){
        const {username,errMsg,showError,task,taskList}=this.state
        return (
            <div className='homeCard'>
                <nav className='homeNav'>
                    <h1 className='homeHeading'>Mini-Saas-Task-App</h1>
                    <button type="button" onClick={this.logOut} className='logoutbutton'>Logout</button>
                </nav>
                {showError?(
                    <p className='err3'>{errMsg}</p>
                ):(
                    <h2 className='userHeading'>Welcome, {username}!</h2>
                )}
                <form className='formCard' onSubmit={this.addTheNewTask}>
                    <input type="text" onChange={this.setTheTask} value={task} placeholder='Enter your task to be done' className='taskCard'/>
                    <button type='submit' className='addButton'>Add</button>
                </form>
                <ul className='unList'>
                    {taskList.map(each=> <ListItems data={each} key={each.id} changeStatus={this.setStatus} deleteItem={this.deleteItemFromList}/>)}
                </ul>
            </div>
        )
    }
}

export default Home