import React from 'react';
import TemperatureDisplay from './TemperatureDisplay';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-300 via-green-300 to-yellow-200 flex items-center justify-center">
      {/* Change the temperature prop value to test */}
      <TemperatureDisplay temperature={28} />
    </div>
  );
}

export default App;
