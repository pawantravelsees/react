import React, { useState, useEffect } from 'react'

function AddMoreCityPopup({updateCityList}) {
    const [addMoreCity, setAddMoreCity] = useState('');
    const [addMoreCitySuggestion, setAddMoreCitySuggestion] = useState([]);

    const suggestionAddMoreCity = async (addMoreCity) => {
        let response = await fetch('http://127.0.0.1/reactCabs/backend/search.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                query: addMoreCity
            })
        });
        let data = await response.json()
        setAddMoreCitySuggestion(data.data);
    }
    useEffect(() => {

    }, [addMoreCity]);

    return (
        <>
            <h2 className='px-0 py-1 text-xl mb-1'>Add More City</h2>
            <div>

                <input type="text" name="addmoreCity" autoComplete='off' value={addMoreCity} onChange={(e) => {
                    let value = e.target.value;
                    setAddMoreCity(value)
                    if (value == '') {
                        suggestionAddMoreCity('')
                    } else {
                        suggestionAddMoreCity(value)
                    }
                }} id="addMore" placeholder='Add More City' className="border p-2 py-2 w-full rounded focus:outline-none focus:ring-0 " />
                {addMoreCitySuggestion.length > 0 && (
                    <div className="border mt-1 bg-white p-2 rounded-md z-20 absolute max-h-[150px] w-full overflow-y-scroll">
                        <ul>
                            {addMoreCitySuggestion.map((item, index) => (
                                <li
                                    key={index}
                                    className="px-2 py-1 cursor-pointer hover:bg-gray-100 rounded"
                                    onClick={() => {
                                        setAddMoreCity(item.cityName);
                                        setAddMoreCitySuggestion([]);
                                    }}
                                >
                                    <span className="font-medium">{item.cityName}</span>
                                    <span className="text-sm text-gray-500">
                                        {" "}
                                        ({item.state})
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
            <button onClick={(e)=>{
                e.preventDefault()
                updateCityList(addMoreCity)
            }
            } className="bg-blue-500 text-white py-2 px-4 rounded block w-full mt-2">Submit</button>
        </>
    )
}

export default AddMoreCityPopup