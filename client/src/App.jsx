import { useState, useEffect } from 'react';
import axios from 'axios';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  PointElement, 
  LineElement, 
  Title, 
  Tooltip, 
  Legend, 
  ArcElement, 
  Filler 
} from 'chart.js';
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { motion } from "framer-motion"; 
import Sidebar from './components/Sidebar';

// Register Chart.js Components
ChartJS.register(
  CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend, ArcElement, Filler
);

// Map URL
const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// Animation Settings
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.1 } 
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 }, 
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.5, ease: "easeOut" } 
  }
};

function App() {
  // allData: Stores everything (Dropdowns use this)
  const [allData, setAllData] = useState([]);
  // filteredData: Stores filtered result (Charts use this)
  const [filteredData, setFilteredData] = useState([]);
  
  const [filters, setFilters] = useState({
    end_year: '', topic: '', sector: '', region: '', 
    pestle: '', source: '', country: ''
  });

  // 1. Fetch ALL Data Once on Load
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetching all data without query params first
        const res = await axios.get('http://localhost:5000/api/insights');
        setAllData(res.data);
        setFilteredData(res.data); // Initially, filtered data is also full data
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  // 2. Filter Logic (Runs whenever filters change)
  useEffect(() => {
    if (allData.length === 0) return;

    const newFilteredData = allData.filter(item => {
      return (
        (filters.end_year === '' || item.end_year == filters.end_year) &&
        (filters.topic === '' || item.topic === filters.topic) &&
        (filters.sector === '' || item.sector === filters.sector) &&
        (filters.region === '' || item.region === filters.region) &&
        (filters.pestle === '' || item.pestle === filters.pestle) &&
        (filters.source === '' || item.source === filters.source) &&
        (filters.country === '' || item.country === filters.country)
      );
    });

    setFilteredData(newFilteredData);
  }, [filters, allData]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  // 3. Dropdown Options Helper (Uses allData, so options never disappear)
  const getUniqueValues = (key) => {
    if (!allData || allData.length === 0) return [];
    const unique = [...new Set(allData.map(item => item[key]))];
    return unique.filter(val => val !== "" && val !== null && val !== undefined).sort();
  };

  // --- Chart Data Preparation (Uses filteredData) ---
  const intensityChart = {
    labels: filteredData.slice(0, 10).map(d => d.topic),
    datasets: [{
      label: 'Intensity',
      data: filteredData.slice(0, 10).map(d => d.intensity),
      backgroundColor: 'rgba(115, 103, 240, 0.85)',
      hoverBackgroundColor: '#7367F0',
      borderRadius: 8,
      borderSkipped: false,
    }]
  };

  const relevanceChart = {
    labels: filteredData.slice(0, 15).map(d => d.added ? d.added.substring(0, 4) : 'N/A'),
    datasets: [{
      label: 'Relevance Trend',
      data: filteredData.slice(0, 15).map(d => d.relevance),
      borderColor: '#FF9F43',
      backgroundColor: 'rgba(255, 159, 67, 0.2)',
      pointBackgroundColor: '#FF9F43',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: '#FF9F43',
      tension: 0.4,
      fill: true
    }]
  };

  const regionChart = {
    labels: [...new Set(filteredData.map(d => d.region))].slice(0, 5),
    datasets: [{
      data: filteredData.slice(0, 5).map(d => d.likelihood),
      backgroundColor: ['#7367F0', '#28C76F', '#EA5455', '#FF9F43', '#00CFE8'],
      borderWidth: 2,
      borderColor: '#ffffff'
    }]
  };

  return (
    <div className="bg-gray-50 min-h-screen flex font-sans">
      <Sidebar />

      <div className="flex-1 md:ml-64 p-8 overflow-hidden">
        
        {/* Header Animation */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.5 }}
          className="flex justify-between items-center mb-8"
        >
          <div>
            <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Executive Dashboard</h2>
            <p className="text-gray-500 text-sm mt-1">Real-time data visualization & insights</p>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.reload()} 
            className="px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg shadow-sm hover:bg-gray-50 transition-all text-sm font-medium cursor-pointer"
          >
            Reset Filters
          </motion.button>
        </motion.div>

        {/* --- FILTERS SECTION --- */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 mb-8 backdrop-blur-xl bg-opacity-90"
        >
          <h3 className="text-xs font-bold text-gray-400 mb-4 uppercase tracking-wider">Filter Data</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            
            {['end_year', 'topic', 'sector', 'region', 'pestle', 'source', 'country'].map((filter) => (
              <div key={filter} className="relative group">
                <select 
                  name={filter} 
                  onChange={handleFilterChange} 
                  value={filters[filter]}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all appearance-none cursor-pointer hover:bg-gray-100"
                >
                  <option value="" className="capitalize">Select {filter.replace('_', ' ')}</option>
                  
                  {/* Using getUniqueValues to populate options from ALL DATA */}
                  {getUniqueValues(filter).map((val, index) => (
                    <option key={index} value={val}>{val}</option>
                  ))}

                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-400 group-hover:text-purple-500 transition-colors">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                </div>
              </div>
            ))}

          </div>
        </motion.div>

        {/* --- STATS & CHARTS GRID --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {[
              { title: 'Avg Intensity', value: filteredData.length > 0 ? (filteredData.reduce((a,b)=>a+b.intensity,0)/filteredData.length).toFixed(1) : 0, color: 'text-purple-600', bg: 'bg-purple-50' },
              { title: 'Total Insights', value: filteredData.length, color: 'text-green-600', bg: 'bg-green-50' },
              { title: 'Avg Relevance', value: filteredData.length > 0 ? (filteredData.reduce((a,b)=>a+b.relevance,0)/filteredData.length).toFixed(1) : 0, color: 'text-yellow-600', bg: 'bg-yellow-50' },
              { title: 'Unique Topics', value: new Set(filteredData.map(d=>d.topic)).size, color: 'text-blue-600', bg: 'bg-blue-50' }
            ].map((stat, i) => (
              <motion.div 
                key={i} 
                variants={cardVariants}
                whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }} 
                className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 transition-all duration-300"
              >
                <div className={`w-10 h-10 rounded-full ${stat.bg} flex items-center justify-center mb-4`}>
                  <div className={`w-2 h-2 rounded-full ${stat.color} bg-current`}></div>
                </div>
                <span className="text-gray-400 text-sm font-medium">{stat.title}</span>
                <p className={`text-2xl font-extrabold ${stat.color} mt-1`}>{stat.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Charts Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            
            {/* Intensity Bar Chart */}
            <motion.div variants={cardVariants} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="text-lg font-bold text-gray-700 mb-6">Intensity Analysis</h3>
              <div className="h-80 relative">
                <Bar data={intensityChart} options={{ maintainAspectRatio: false, responsive: true, plugins: { legend: { display: false } } }} />
              </div>
            </motion.div>

            {/* Relevance Line Chart */}
            <motion.div variants={cardVariants} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="text-lg font-bold text-gray-700 mb-6">Relevance Over Time</h3>
              <div className="h-80 relative">
                <Line data={relevanceChart} options={{ maintainAspectRatio: false, responsive: true }} />
              </div>
            </motion.div>

            {/* Region Doughnut */}
            <motion.div variants={cardVariants} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="text-lg font-bold text-gray-700 mb-6">Regional Distribution</h3>
              <div className="h-72 flex justify-center relative">
                <Doughnut data={regionChart} options={{ maintainAspectRatio: false, cutout: '70%' }} />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="text-gray-400 text-sm font-medium">Regions</span>
                </div>
              </div>
            </motion.div>

            {/* Geo Map */}
            <motion.div variants={cardVariants} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="text-lg font-bold text-gray-700 mb-4">Global Heatmap</h3>
              <div className="h-72 overflow-hidden rounded-xl bg-slate-50 border border-slate-100 relative">
                <ComposableMap projectionConfig={{ scale: 145 }}>
                  <Geographies geography={geoUrl}>
                    {({ geographies }) =>
                      geographies.map((geo) => {
                        const countryName = geo.properties.name;
                        // Use filteredData for map highlighting
                        const countryData = filteredData.find(d => d.country === countryName);
                        const isHighlighted = countryData ? true : false;
                        return (
                          <Geography
                            key={geo.rsmKey}
                            geography={geo}
                            fill={isHighlighted ? "#7367F0" : "#E2E8F0"}
                            stroke="#FFFFFF"
                            strokeWidth={0.5}
                            style={{
                              default: { outline: "none", transition: "all 0.3s ease" },
                              hover: { fill: "#28C76F", outline: "none", filter: "drop-shadow(0px 4px 4px rgba(0,0,0,0.2))" },
                              pressed: { outline: "none" },
                            }}
                          />
                        );
                      })
                    }
                  </Geographies>
                </ComposableMap>
              </div>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default App;