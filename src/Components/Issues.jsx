import { use, useState } from 'react';
import Container from './Container';
import Card from './Card';
import ToggleBtns from './ToggleBtns';
import Box from './Box'



const Issues = ({ fetchPromise }) => {

    const [toggleActiveBtn, setToggleActiveBtn] = useState('All')
    const Fetches = use(fetchPromise)
    const [data, setData] = useState(Fetches)
    // console.log(data)

    const filteredData = toggleActiveBtn === 'All' ? data : data.filter(element => element.status === toggleActiveBtn)
    // console.log(toggleActiveBtn, filteredData)

    return (
        <div>
            <Container>
                <Box data={data}></Box>

                <ToggleBtns setToggleActiveBtn={setToggleActiveBtn} toggleActiveBtn={toggleActiveBtn}></ToggleBtns>

                <div className='grid grid-cols-3 gap-5 mb-5'>
                    {filteredData.length === 0 ? (
                        <h2 className="font-bold text-[35px] text-center mb-9 text-purple-500 text-shadow-2xs">
                            No Data
                        </h2>
                    ) : (filteredData.map((issue, index) => {
                            return (
                                <Card key={index} issue={issue} data={data} setData={setData}></Card>
                            )
                        }))
                    }
                </div>


            </Container>
        </div>

    );
};

export default Issues;