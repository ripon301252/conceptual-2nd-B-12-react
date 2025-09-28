import React from 'react';
import Container from './Container';

const Box = ({ data }) => {
    // console.log(data)
    const pendingData = data.filter((element) => element.status == "Pending");
    const submittedData = data.filter((element) => element.status == "Submitted");
    const reviewedData = data.filter((element) => element.status == "Reviewed");
    // console.log({pendingData, submittedData, reviewedData})
    return (
        <div>
            <Container>
                <div className='grid md:grid-cols-3  grid-cols-1 gap-5 '>
                    <div className='bg-amber-200 p-20 flex items-center flex-col text-black font-bold text-2xl rounded-md'>
                        <h1>Pending</h1>
                        <p>{pendingData.length}</p>
                    </div>
                    <div className='bg-cyan-200 p-20 flex items-center flex-col text-black font-bold text-2xl rounded-md'>
                        <h1>Submitted</h1>
                        <p>{submittedData.length}</p>
                    </div>
                    <div className='bg-red-200 p-20 flex items-center flex-col text-black font-bold text-2xl rounded-md'>
                        <h1>Reviewed</h1>
                        <p>{reviewedData.length}</p>
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default Box;