import React, { useState } from 'react';

const Transport = () => {
  const transportData = [
    {
      state: 'Punjab',
      routes: [
        { destination: 'Kandla Port', price: '155-160' },
        { destination: 'Mundra Port', price: '170-175' },
      ],
    },
    {
      state: 'Haryana',
      routes: [
        { destination: 'Tohana/Sirsa - Kandla Port', price: '150-155' },
        { destination: 'Tohana/Sirsa - Mundra Port', price: '165-170' },
        { destination: 'Sonipat/Karnal - Mundra Port', price: '165-170' },
        { destination: 'Cheeka - Kandla Port', price: '150-155' },
        { destination: 'Cheeka - Mundra Port', price: '165-170' },
      ],
    },
    {
      state: 'Rajasthan',
      routes: [
        { destination: 'Bundi - Kandla Port', price: '130-135' },
        { destination: 'Bundi - Mundra Port', price: '155-160' },
        { destination: 'Kota - Kandla Port', price: '130-135' },
        { destination: 'Kota - Mundra Port', price: '155-160' },
      ],
    },
    {
      state: 'Madhya Pradesh',
      routes: [
        { destination: 'Mandideep - Kandla Port', price: '175-180' },
        { destination: 'Mandideep - Mundra Port', price: '200-205' },
        { destination: 'Mandideep - Nhava Sheva', price: '225-230' },
        { destination: 'Pipariya - Kandla Port', price: '200-205' },
        { destination: 'Pipariya - Mundra Port', price: '230-235' },
        { destination: 'Pipariya - Nhava Sheva', price: '260-265' },
      ],
    },
    {
      state: 'Uttar Pradesh',
      routes: [
        { destination: 'Kandla Port', price: '175-180' },
        { destination: 'Mundra Port', price: '195-200' },
        { destination: 'Nhava Sheva', price: '265-270' },
      ],
    },
    {
      state: 'Gujarat',
      routes: [
        { destination: 'Kandla Port', price: '105-110' },
        { destination: 'Mundra Port', price: '110-115' },
      ],
    },
    {
      state: 'West Bengal',
      routes: [
        { destination: 'Mundra Port', price: '400-405' },
      ],
    },
  ];

  // State to track the selected state, default to the first state (Punjab)
  const [selectedState, setSelectedState] = useState(transportData[0].state);

  // Handle button click to change the selected state
  const handleStateClick = (state) => {
    setSelectedState(state);
  };

  // Get the routes for the selected state
  const selectedStateData = transportData.find((data) => data.state === selectedState);

  return (
    <div className="tw-min-h-screen tw-w-full tw-py-8 sm:tw-py-10 tw-px-4 sm:tw-px-6 tw-bg-black/30 tw-backdrop-blur-sm tw-text-white">
      <div className="tw-container tw-mx-auto">
        <h1 className="tw-text-2xl sm:tw-text-3xl tw-font-bold tw-text-yellow-400 tw-mb-8 tw-text-center">
          Transportation Pricing (in Quintals)
        </h1>

        {/* State selection buttons */}
        <div className="tw-flex tw-flex-wrap tw-justify-center tw-gap-2 sm:tw-gap-4 tw-mb-8">
          {transportData.map((stateData) => (
            <button
              key={stateData.state}
              onClick={() => handleStateClick(stateData.state)}
              className={`tw-px-4 tw-py-2 tw-rounded-lg tw-font-semibold tw-transition tw-duration-150 ${
                selectedState === stateData.state
                  ? 'tw-bg-yellow-400 tw-text-black'
                  : 'tw-bg-gray-900/80 tw-text-yellow-400 tw-border tw-border-yellow-400/50 hover:tw-bg-yellow-400/10'
              }`}
            >
              {stateData.state}
            </button>
          ))}
        </div>

        {/* Pricing table for the selected state */}
        {selectedStateData && (
          <div className="tw-bg-gray-900/80 tw-rounded-lg tw-p-6 tw-shadow-lg tw-border tw-border-yellow-400/50">
            <h2 className="tw-text-xl sm:tw-text-2xl tw-font-semibold tw-text-yellow-400 tw-mb-4">
              {selectedStateData.state}
            </h2>
            <div className="tw-overflow-x-auto">
              <table className="tw-w-full tw-text-left tw-text-sm sm:tw-text-base">
                <thead>
                  <tr className="tw-bg-yellow-400/20">
                    <th className="tw-px-4 tw-py-2 tw-font-semibold tw-text-yellow-400">Destination</th>
                    <th className="tw-px-4 tw-py-2 tw-font-semibold tw-text-yellow-400">Price (Qtls)</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedStateData.routes.map((route, routeIndex) => (
                    <tr
                      key={routeIndex}
                      className="tw-border-b tw-border-yellow-400/20 hover:tw-bg-yellow-400/10 tw-transition tw-duration-150"
                    >
                      <td className="tw-px-4 tw-py-2 tw-text-gray-300">{route.destination}</td>
                      <td className="tw-px-4 tw-py-2 tw-text-gray-300">{route.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Transport;