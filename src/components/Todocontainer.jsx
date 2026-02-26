import { useState } from "react"
import Addtodolist from "./Addtodolist"
import Addtodoform from "./Addtodoform"
function Todocontainer() 
{
    const [activityArr,setactivityArr] = useState([
        {
            id:1,
            activity:"Go for a Walk"
        },
        {
            id:2,
            activity:"Have Breakfast"
        },
        {
            id:3,
            activity:"Take a Shower"
        }
    ])
    return (
        <div>
            <div className="flex gap-5 flex-wrap">
                <Addtodoform activityArr={activityArr} setactivityArr={setactivityArr}/>
                <Addtodolist activityArr={activityArr} setactivityArr={setactivityArr}/>
            </div>
        </div>
    )
}

export default Todocontainer