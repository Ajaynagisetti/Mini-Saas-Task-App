import './index.css'

import { MdDeleteOutline } from "react-icons/md";

const ListItems =(props)=>{
    const {data,changeStatus,deleteItem}=props
    const {task,status,id}=data
    const change=(event)=>{
        changeStatus(id,event.target.value)
    }
    const dele=()=>{
        deleteItem(id)
    }
    return(
        <li className='listItem'>
            <p className='taskPara'>{task}</p>
            <div className='actionCard'>
                <select className='selectCard' value={status} onChange={change}>
                    <option vlaue="pending">Pending</option>
                    <option vlaue="completed">Completed</option>
                </select>
                <button type='button' className='deleButton' onClick={dele}>
                    <MdDeleteOutline size="24"/>
                </button>
            </div>
        </li>
    )
}

export default ListItems