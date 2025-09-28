import React from 'react';
import Container from './Container';

const ToggleBtns = ({setToggleActiveBtn, toggleActiveBtn}) => {
    const btns = ['All', 'Pending', 'Submitted', 'Reviewed']
    return (
        <div>
            <Container>
                <div className='text-center'>
                    {
                        btns.map((btn, ind) => {
                            return(
                                <button 
                                    key={ind}
                                    className={`${ind === btns.length-4 && 'rounded-l-md'} 
                                    ${ind === btns.length-1 && 'rounded-r-md'}
                                    toggle-btn 
                                        ${toggleActiveBtn === btn && '!bg-purple-500 !text-white'}
                                        `}
                                        onClick={() => setToggleActiveBtn(btn)}
                                    >
                                    {btn}
                                </button>
                            ) 
                        })
                    }
                </div>

                {/* <div className='text-center'>
                    <button onClick={() => setToggleActiveBtn('All')} className={`toggle-btn rounded-l ${toggleActiveBtn === 'All' && '!bg-purple-500 !text-white'}`}>All</button>

                    <button onClick={() => setToggleActiveBtn('Pending')} className={`toggle-btn  ${toggleActiveBtn === 'Pending' && '!bg-purple-500 !text-white'}`}>Pending</button>

                    <button onClick={() => setToggleActiveBtn('Submitted')} className={`toggle-btn ${toggleActiveBtn === 'Submitted' && '!bg-purple-500 !text-white'}`}>Submitted</button>

                    <button onClick={() => setToggleActiveBtn('Reviewed')} className={`toggle-btn rounded-r ${toggleActiveBtn === 'Reviewed' && '!bg-purple-500 !text-white'}`} >Reviewed</button>
                </div> */}


            </Container>
        </div>
    );
};

export default ToggleBtns;