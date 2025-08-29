import React from 'react';

function TemperatureDisplay({ temperature }) {
  let status = '';
  let colorClass = '';

  if (temperature > 30) {
    status = 'Hot';
    colorClass = 'text-red-600';
  } else if (temperature < 15) {
    status = 'Cold';
    colorClass = 'text-blue-600';
  } else {
    status = 'Normal';
    colorClass = 'text-green-600';
  }

  // Inline style for background color based on status
  const bgColor = {
    Hot: 'rgba(254, 202, 202, 0.3)',    // light red
    Cold: 'rgba(191, 219, 254, 0.3)',   // light blue
    Normal: 'rgba(187, 247, 208, 0.3)', // light green
  };

  return (
    <div
      style={{ backgroundColor: bgColor[status] }}
      className="max-w-sm p-6 rounded-lg mx-auto mt-10 text-center shadow-lg"
    >
      <h1 className={`text-4xl font-bold mb-4 ${colorClass}`}>
        {status}
      </h1>
      <p className="text-gray-700 text-lg">Temperature: {temperature}°C</p>
    </div>
  );
}

export default TemperatureDisplay;
