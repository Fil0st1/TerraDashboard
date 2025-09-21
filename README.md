# TerraShield Dashboard

A static web-based dashboard for monitoring landslide detection sensors, built to replicate the functionality of `dashboard2.py` from the frontend folder.

## Features

- **Real-time Sensor Monitoring**: Displays moisture, temperature, tilt, and vibration data
- **Interactive Charts**: Line charts showing sensor data trends over time
- **Alert System**: Real-time and prediction alerts based on sensor readings
- **Interactive Map**: Shows sensor node location with popup data
- **Weather Integration**: Displays current weather conditions
- **Responsive Design**: Works on desktop and mobile devices

## Files

- `index.html` - Main HTML structure
- `styles.css` - CSS styling matching the original dashboard
- `script.js` - JavaScript functionality and data processing
- `README.md` - This documentation file

## Usage

1. Open `index.html` in a web browser
2. The dashboard will automatically load and display the sensor data
3. No server setup required - it's a static web application

## Data Source

The dashboard uses the sensor data provided from the terminal output, including:
- Accelerometer data (ax, ay, az)
- Gyroscope data (gx, gy, gz)
- Moisture readings
- Temperature readings
- Timestamps

## Features Implemented

### Alert System
- **Real-time Alerts**: Based on current sensor readings
  - CRITICAL: High moisture (>80%) + high tilt (>15°)
  - WARNING: Elevated readings or high vibration
  - NORMAL: All sensors within safe range

### Metrics Display
- Moisture percentage with status indicator
- Temperature in Celsius
- Calculated tilt angle from accelerometer data
- Calculated vibration from gyroscope data

### Interactive Map
- Shows sensor node location (19.198088, 72.827102)
- Popup with current sensor readings
- OpenStreetMap tile layer

### Charts
- Moisture trend over time
- Temperature trend over time
- Tilt angle trend over time
- Vibration trend over time

### Data Table
- Shows last 20 sensor readings
- Formatted timestamps
- All sensor values

## Technical Details

- **Charts**: Chart.js for interactive line charts
- **Map**: Leaflet.js for interactive mapping
- **Styling**: Pure CSS with gradient backgrounds and animations
- **Data Processing**: JavaScript calculations for tilt and vibration
- **Responsive**: CSS Grid and Flexbox for responsive layout

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- No external dependencies beyond CDN resources
