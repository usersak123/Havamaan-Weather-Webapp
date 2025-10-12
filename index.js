import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const [city, setCity] = useState('');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [time, setTime] = useState(new Date());
  const [isClient, setIsClient] = useState(false);  // For client-only features (avoids hydration issues)

  // Live Clock + Client Check
  useEffect(() => {
    setIsClient(true);  // Mark as client-side
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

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
    if (desc.includes('clear') || desc.includes('sunny')) return 'bg-gradient-to-br from-yellow-400 via-orange-300 to-pink-500';
    if (desc.includes('rain') || desc.includes('shower')) return 'bg-gradient-to-b from-gray-400 via-slate-500 to-gray-800';
    if (desc.includes('snow')) return 'bg-gradient-to-b from-blue-200 via-white to-indigo-300';
    if (desc.includes('cloudy')) return 'bg-gradient-to-b from-gray-300 to-gray-600';
    return 'bg-gradient-to-b from-sky-300 to-blue-700';
  };

  const getWeatherIcon = (desc) => {
    const lowerDesc = desc?.toLowerCase() || '';
    if (lowerDesc.includes('clear') || lowerDesc.includes('sunny')) return '☀️';
    if (lowerDesc.includes('rain') || lowerDesc.includes('shower')) return '🌧️';
    if (lowerDesc.includes('snow')) return '❄️';
    if (lowerDesc.includes('cloudy')) return '☁️';
    if (lowerDesc.includes('thunder')) return '⛈️';
    if (lowerDesc.includes('fog')) return '🌫️';
    return '🌤️';
  };

  const isRainy = data?.current?.weather_descriptions?.[0]?.toLowerCase().includes('rain');
  const isSnowy = data?.current?.weather_descriptions?.[0]?.toLowerCase().includes('snow');

  return (
    <div className={`${getBackgroundClass()} min-h-screen text-white flex flex-col items-center justify-center p-4 md:p-6 relative overflow-hidden`}>
      {/* Live Clock - Client-Only with Suppressed Warning */}
      {isClient && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute top-4 right-4 bg-black/20 backdrop-blur-md p-3 rounded-xl text-sm font-mono glow-clock z-20"
          suppressHydrationWarning={true}
        >
          {time.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit', 
            hour12: true 
          })}
        </motion.div>
      )}

      {/* Title with Slide-In */}
      <motion.h1 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="text-4xl md:text-5xl font-bold mb-8 text-center z-10 drop-shadow-lg"
      >
        🌦️ Weather Finder (Powered by WeatherStack)
      </motion.h1>

      {/* Search Bar with Hover Animation */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8 w-full max-w-lg z-10">
        <motion.input
          whileFocus={{ scale: 1.02 }}
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="p-4 rounded-xl text-black flex-1 focus:outline-none focus:ring-4 focus:ring-white/30 bg-white/80 backdrop-blur-sm shadow-lg"
          placeholder="Enter city name (e.g., London)..."
          onKeyPress={(e) => e.key === 'Enter' && fetchWeather()}
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={fetchWeather}
          disabled={loading}
          className="bg-white/90 text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-white transition disabled:opacity-50 shadow-lg backdrop-blur-sm"
        >
          {loading ? '🔍 Searching...' : 'Search'}
        </motion.button>
      </div>

      {/* Error Message */}
      <AnimatePresence>
        {error && (
          <motion.p 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-red-200 mb-6 text-center z-10 text-lg"
          >
            ❌ {error}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Weather Card with Scale + Stagger */}
      <AnimatePresence>
        {data && data.current && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl max-w-lg w-full text-center z-10 border border-white/20"
          >
            {/* City Name Fade-In */}
            <motion.h2 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-3xl md:text-4xl font-bold mb-4 drop-shadow-md"
            >
              {data.location?.name}, {data.location?.country}
            </motion.h2>
            
            {/* Icon + Temp Flip */}
            <motion.div 
              key={`${data.current.temperature}-${data.current.weather_descriptions?.[0]}`} // Re-trigger on change
              initial={{ rotateX: 90, opacity: 0 }}
              animate={{ rotateX: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              style={{ perspective: 1000 }} // For 3D flip
              className="mb-6"
            >
              <motion.span
                initial={{ scale: 0, rotate: 180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="text-7xl md:text-9xl mb-3 block drop-shadow-lg"
              >
                {getWeatherIcon(data.current.weather_descriptions?.[0])}
              </motion.span>
              <motion.p 
                className="text-6xl md:text-7xl font-black mb-2 drop-shadow-2xl"
              >
                {Math.round(data.current.temperature)}°C
              </motion.p>
              <motion.p className="text-xl capitalize italic opacity-90">
                {data.current.weather_descriptions?.[0]} • Feels like {Math.round(data.current.feelslike)}°C
              </motion.p>
            </motion.div>

            {/* Staggered Details Grid */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.1, delayChildren: 0.4 } }
              }}
              className="grid grid-cols-2 gap-4 text-lg"
            >
              {[
                { icon: '💧', label: 'Humidity', value: `${data.current.humidity}%` },
                { icon: '🌬️', label: 'Wind', value: `${data.current.wind_speed} km/h` },
                { icon: '☁️', label: 'Clouds', value: `${data.current.cloudcover}%` },
                { icon: '👁️', label: 'Visibility', value: `${data.current.visibility || 'N/A'} km` },
                { icon: '📊', label: 'Pressure', value: `${data.current.pressure} hPa` },
                { icon: '🌡️', label: 'Precip', value: `${data.current.precip || 0} mm` },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  className="bg-white/5 p-3 rounded-xl backdrop-blur-sm hover:bg-white/10 transition"
                >
                  <p className="text-2xl mb-1">{item.icon}</p>
                  <p className="font-semibold">{item.value}</p>
                  <p className="text-sm opacity-75">{item.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Particle Animations - Client-Only */}
      {isClient && isRainy && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="raindrop"
              style={{
                left: `${Math.random() * 100}%`,
                animationDuration: `${0.5 + Math.random() * 1}s`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      )}

      {isClient && isSnowy && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="snowflake"
              style={{
                left: `${Math.random() * 100}%`,
                animationDuration: `${3 + Math.random() * 3}s`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}