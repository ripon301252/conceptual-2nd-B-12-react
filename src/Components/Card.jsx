import React from 'react';

const Card = ({issue , data, setData}) => {
    // console.log(issue.ticketId)

    const handleClick = ()=> {
        // console.log('button clicked')

        const currentData = data.find((element) => {
            return(
                element.ticketId === issue.ticketId
            )
        })
        // currentData.status = 'Dummy'

        if(currentData.status ==  "Pending"){
            currentData.status = "Submitted"
        }else if(currentData.status == "Submitted"){
            currentData.status = "Reviewed";
        }

        const restData = data.filter((element) => element.ticketId !== issue.ticketId)
        // console.log(currentData, restData)
        setData([currentData, ...restData])

    }

    return (
        <div>
            <div onClick={handleClick}  className='shadow-md rounded-md cursor-pointer bg-slate-100 p-5'>
                <div><img className='w-16 rounded-full' src={issue.userImg} title={issue.requestedBy} alt={issue.requestedBy} /></div>
                <h2 className='text-black'> {issue.requestedBy}</h2>
                <div className='flex justify-between'>
                    <h2 className='text-black font-bold'>{issue.subject}</h2>
                    <div>
                        <span className={`text-black font-bold py-1 px-2 shadow rounded-md mr-2 ${issue.priority === 'High' ? 'text-red-500 bg-red-200' : issue.priority === 'Medium' ? 'text-yellow-500 bg-yellow-200' : 'text-green-500 bg-green-200'}`}>{issue.priority}</span>

                        <span className={`text-black font-bold py-1 px-2 shadow rounded-md ${issue.status === 'Pending' ? 'text-red-500 bg-red-200' : issue.status === 'Submitted' ? 'text-yellow-500 bg-yellow-200' : 'text-green-500 bg-green-200'}`}>{issue.status}</span>
                    </div>
                </div>

                <p className='text-black'>{issue.description.slice(0, 50)}...</p>
            </div>
        </div>
    );
};

export default Card;