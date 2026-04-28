import './index.css'

import { withRouter } from 'react-router-dom'

const Header =(props)=>{
    const {history}=props
    const sign=()=>{
        history.replace("/register")
    }
    const log=()=>{
        history.replace("/login")
    }
    return(
        <nav className='headerCard'>
            <h1 className='navHeading'>Mini-Saas-Task-App</h1>
            <div>
                <button type='button' onClick={log} className='button'>Login</button>
                <button type='button' onClick={sign} className='button'>Sign Up</button>
            </div>
        </nav>
    )
}

export default withRouter(Header)