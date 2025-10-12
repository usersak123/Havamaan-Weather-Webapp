export default async function handler(req, res) {
  const { city } = req.query;
  
  if (!city) {
    return res.status(400).json({ error: 'City is required' });
  }

  const key = process.env.WEATHERSTACK_KEY;
  if (!key) {
    return res.status(500).json({ error: 'API key not configured' });
  }

  const url = `http://api.weatherstack.com/current?access_key=${key}&query=${encodeURIComponent(city)}&units=m`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (response.ok && data.current) {
      res.status(200).json(data);
    } else {
      const errorMsg = data.error?.info || 'City not found';
      res.status(400).json({ error: errorMsg });
    }
  } catch (error) {
    console.error('WeatherStack API error:', error);
    res.status(500).json({ error: 'Failed to fetch weather data' });
  }
}