import { useState } from "react"

function Addtodoform(props)
{
    const activityArr = props.activityArr
    const setactivityArr = props.setactivityArr

    const [newactivity,setnewactivity] = useState("")

    function HandleChange(evt)
    {
        setnewactivity(evt.target.value)

    }

    function AddActivity()
    {
        setactivityArr([...activityArr,{id:activityArr.length+1,activity:newactivity}])
        setnewactivity("")

    }

    return(
        <div className="flex flex-col gap-3">
                    <h1 className="text-2xl font-medium">Manage Activities</h1>
                    <div>
                        <input value={newactivity} onChange={HandleChange} type="text" placeholder="Next Activity?" className="border border-black bg-transparent p-1"></input>
                        <button onClick={AddActivity} className="border border-black bg-black text-white p-1">Add</button>
                    </div>
                </div>

    )
}

export default Addtodoform