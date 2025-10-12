import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Home() {
  const [city, setCity] = useState('');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
      const json = await res.json();
      if (res.ok) {
        setData(json);
      } else {
        setError(json.error || 'Failed to fetch weather');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    }
    setLoading(false);
  };

  const getBackgroundClass = () => {
    if (!data?.current?.weather_descriptions) return 'bg-gradient-to-b from-sky-300 to-blue-700';
    const desc = data.current.weather_descriptions[0].toLowerCase();
    if (desc.includes('clear') || desc.includes('sunny')) return 'bg-gradient-to-b from-yellow-400 to-orange-500';
    if (desc.includes('rain') || desc.includes('shower')) return 'bg-gradient-to-b from-gray-400 to-gray-700';
    if (desc.includes('snow')) return 'bg-gradient-to-b from-blue-200 to-white';
    if (desc.includes('cloudy')) return 'bg-gradient-to-b from-gray-300 to-gray-600';
    return 'bg-gradient-to-b from-sky-300 to-blue-700';
  };

  const getWeatherIcon = (desc) => {
    const lowerDesc = desc.toLowerCase();
    if (lowerDesc.includes('clear') || lowerDesc.includes('sunny')) return '☀️';
    if (lowerDesc.includes('rain') || lowerDesc.includes('shower')) return '🌧️';
    if (lowerDesc.includes('snow')) return '❄️';
    if (lowerDesc.includes('cloudy')) return '☁️';
    if (lowerDesc.includes('thunder')) return '⛈️';
    return '🌤️';
  };

  return (
    <div className={`${getBackgroundClass()} min-h-screen text-white flex flex-col items-center justify-center p-4 md:p-6 relative overflow-hidden`}>
      <motion.h1 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-3xl md:text-4xl font-bold mb-6 text-center z-10"
      >
        🌦️ Havamaan: Weather webapp
      </motion.h1>

      <div className="flex flex-col sm:flex-row gap-2 mb-8 w-full max-w-md z-10">
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="p-3 rounded-lg text-black flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter city name (e.g., London)..."
          onKeyPress={(e) => e.key === 'Enter' && fetchWeather()}
        />
        <button
          onClick={fetchWeather}
          disabled={loading}
          className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-100 transition disabled:opacity-50"
        >
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>

      {error && (
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-red-200 mb-4 text-center z-10"
        >
          ❌ {error}
        </motion.p>
      )}

      {data && data.current && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="bg-white/20 backdrop-blur-lg p-6 md:p-8 rounded-2xl shadow-xl max-w-md w-full text-center z-10"
        >
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-2xl md:text-3xl mb-2"
          >
            {data.location?.name}, {data.location?.country}
          </motion.h2>
          
          <motion.div 
            key={data.current.temperature}
            initial={{ rotateX: 90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-4"
          >
            <motion.span
              key={data.current.weather_descriptions?.[0]}
              initial={{ scale: 0, rotate: 180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.3 }}
              className="text-6xl md:text-8xl mb-2 block"
            >
              {getWeatherIcon(data.current.weather_descriptions?.[0] || '')}
            </motion.span>
            <p className="text-5xl md:text-6xl font-bold">
              {Math.round(data.current.temperature)}°C
            </p>
            <p className="text-xl capitalize">{data.current.weather_descriptions?.[0]}</p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 text-lg mt-4">
            <p>💧 Humidity: {data.current.humidity}%</p>
            <p>🌬️ Wind: {data.current.wind_speed} km/h</p>
            <p>☁️ Cloud Cover: {data.current.cloudcover}%</p>
            <p>👁️ Visibility: {data.current.visibility || 'N/A'} km</p>
          </div>
        </motion.div>
      )}

      {/* Rain Animation (if rainy) */}
      {data?.current?.weather_descriptions?.[0]?.toLowerCase().includes('rain') && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="raindrop"
              style={{
                left: `${Math.random() * 100}%`,
                animationDuration: `${Math.random() * 0.5 + 0.5}s`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
