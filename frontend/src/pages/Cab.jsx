import React, { useState, useEffect } from 'react'
import Banner from '../components/Banner'
import CabForm from '../components/CabForm'
import AddMoreCityPopup from '../components/AddMoreCityPopup';

function Cab() {

  const [addMoreCityModal, setAddMoreCityModal] = useState(false);
  const [tripType, setTripType] = useState("round");
  const [pickupCity, setPickupCity] = useState("");
  const [destinationCity, setDestinationCity] = useState("");
  const [pickupsuggestion, setPickupsuggestion] = useState([]);
  const [destinationSuggestion, setDestinationSuggestion] = useState([]);
  const [cityList, setCityList] = useState([])


  const suggestionPickupCity = async (pickupCity) => {
    let response = await fetch('http://127.0.0.1/reactCabs/backend/search.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        query: pickupCity
      })
    });

    let data = await response.json()
    setPickupsuggestion(data.data);
  }


  const suggestionDestinationCity = async (destinationCity) => {
    let response = await fetch('http://127.0.0.1/reactCabs/backend/search.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        query: destinationCity
      })
    });
    let data = await response.json()
    setDestinationSuggestion(data.data);
  }
  useEffect(() => {
    // console.log(pickupsuggestion, destinationSuggestion);

  }, [pickupsuggestion, destinationSuggestion]);

  const addMoreCityField = () => {
    console.log('helo', pickupCity, destinationCity);
    setAddMoreCityModal(true)
  }

  const searchDetails = (e) => {
    console.log(tripType, pickupCity, destinationCity);

  }
  const fields = [
    <div className="flex items-center max-w-[65%] gap-2">
      <div className="flex items-center gap-1 p-1 border border-gray-500 rounded-md flex-1">
        <input
          type="radio"
          name="tripType"
          id="roundTrip"
          value="round"
          checked={tripType === "round"}
          onChange={() => setTripType("round")}
        />
        <label htmlFor="roundTrip" className='text-sm'>Round Trip</label>
      </div>

      <div className="flex items-center gap-1 p-1 border border-gray-500 rounded-md flex-1">
        <input
          type="radio"
          name="tripType"
          id="oneway"
          value="oneway"
          checked={tripType === "oneway"}
          onChange={() => setTripType("oneway")}
        />
        <label htmlFor="oneway" className='text-sm'>One Way Trip</label>
      </div>
    </div>
    ,
    <div className='w-full relative'>
      <input
        key="pickup"
        type="text"
        autoComplete='off'
        value={pickupCity}
        onChange={(e) => {
          let value = e.target.value
          setPickupCity(value)
          if (value === '') {
            setPickupsuggestion([]);
          } else {
            suggestionPickupCity(value);
          }
        }}
        name="pickupCity"
        placeholder="Pickup"
        id='pickupCity'
        className="border p-2 py-2 w-full rounded focus:outline-none focus:ring-0 "
      />
      {pickupsuggestion.length > 0 && (
        <div className="border mt-1 bg-white p-2 rounded-md z-20 absolute max-h-[150px] w-full overflow-y-scroll">
          <ul>
            {pickupsuggestion.map((item, index) => (
              <li
                key={index}
                className="px-2 py-1 cursor-pointer hover:bg-gray-100 rounded"
                onClick={() => {
                  setPickupCity(item.cityName);
                  setPickupsuggestion([]);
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

    </div>,

    <div className='w-full relative'>
      <input
        key="drop"
        type="text"
        name="dropCity"
        autoComplete='off'
        value={destinationCity}
        onChange={(e) => {
          let value = e.target.value
          setDestinationCity(value)
          if (value === '') {
            suggestionDestinationCity([]);
          } else {
            suggestionDestinationCity(value)
          }
        }}
        placeholder="Drop"
        className="border w-full p-2 py-2 rounded focus:outline-none focus:ring-0"
      />
      {destinationSuggestion.length > 0 && (
        <div className="border mt-1 bg-white p-2 rounded-md z-20 absolute max-h-[150px] w-full overflow-y-scroll">
          <ul>
            {destinationSuggestion.map((item, index) => (
              <li
                key={index}
                className="px-2 py-1 cursor-pointer hover:bg-gray-100 rounded"
                onClick={() => {
                  setDestinationCity(item.cityName);
                  setDestinationSuggestion([]);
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

    </div>,

    <div key="actions" onClick={addMoreCityField} className="flex items-center w-full justify-between pr-2 pl-1 py-3 rounded-md cursor-pointer bg-black/15 ">
      <div className='flex items-center'>
        <span className="material-symbols-outlined cursor-pointer text-black/50">add</span>
        <button type="button" className="text-md font-medium text-black/50">Add More City</button>
      </div>
      <span className="material-symbols-outlined cursor-pointer text-red-500">
        stop_circle
      </span>
    </div>
  ];

  const updateCityList = (city) => {
    if(pickupCity == '' && destinationCity == '') return
    setCityList(prev => [...prev, city]);
    setAddMoreCityModal(false);
  };

  useEffect(() => {

    // console.log(cityList);
  }, [cityList]);




  return (
    <>
      <div className="py-2">
        <div className="heading">
          <span className="bg-black/50 py-2 px-3 text-white rounded-md text-lg font-semibold">
            Find Cabs
          </span>

          <div className="container mx-auto mt-5 min-h-50 overflow-hidden rounded-md flex justify-between gap-4">
            <div className="formSection flex-[3] p-4 rounded-md bg-white ">
              {cityList.length > 0 && (<>
                  <h3>More City</h3>
                <div className='mb-2 flex gap-1'>
                  {cityList.map((value, index) => (
                    <span className='px-2 py-1 text-sm bg-gray-300 rounded-md' key={index}>{value}</span>
                  ))}
                </div>
             </> )}

              <CabForm fields={fields} onSubmit={searchDetails} />
            </div>

            <div className="bannerSection border flex-[5] p-4 rounded-md">
              {/* <Banner /> */}
            </div>
          </div>
        </div>
      </div>

      {addMoreCityModal == true && (
        <div
          className="fixed inset-0 z-50 top-[-50%] flex items-center justify-center bg-black/30"
          onClick={() => setAddMoreCityModal(false)}
        >
          <div
            className="relative w-[350px] bg-white border rounded-lg shadow-lg px-4 py-3" onClick={(e) => e.stopPropagation()}>
            <AddMoreCityPopup updateCityList={updateCityList} />
          </div>
        </div>


      )

      }

    </>
  )
}

export default Cab