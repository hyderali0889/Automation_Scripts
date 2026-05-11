// frontend/src/App.js - Create a React app with: npx create-react-app attendance-frontend
// Then replace src/App.js with this.
// Install dependencies if needed: npm install axios
// Run with npm start (on port 3000)
// Assumes backend on localhost:3001
// Filters: All, Absentees, Late Comers (late if first "Check In" > 09:00:00)
// Custom filters: Search by name/location, dropdown for location

import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterType, setFilterType] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:3001/report');
      setData(response.data);
      // Extract unique locations
      const uniqueLocs = [...new Set(response.data.map(row => row.Location))];
      setLocations(['all', ...uniqueLocs]);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    applyFilters();
  }, [data, filterType, search, selectedLocation]);

  const applyFilters = () => {
    if (!data.length) return;

    // First, compute absent and late users
    const absentUsers = new Set(
      data.filter(row => row.Presence === 'Absent').map(row => row['User ID'])
    );

    const userPunches = {};
    data.forEach(row => {
      if (row.Presence === 'Absent') return;
      const uid = row['User ID'];
      if (!userPunches[uid]) userPunches[uid] = { location: row.Location, name: row['Employee Name'], punches: [] };
      userPunches[uid].punches.push({ ...row, Timestamp: new Date(row.Timestamp) });
    });

    const lateUsers = new Set();
    for (const uid in userPunches) {
      const sortedPunches = userPunches[uid].punches.sort((a, b) => a.Timestamp - b.Timestamp);
      const firstCheckIn = sortedPunches.find(p => p['Status Text'] === 'Check In');
      if (firstCheckIn && firstCheckIn.Time > '09:00:00') {
        lateUsers.add(uid);
      }
    }

    // Now filter rows
    let filtered = data.filter(row => {
      if (filterType === 'absent') return row.Presence === 'Absent';
      if (filterType === 'late') return lateUsers.has(row['User ID']);
      return true;  // 'all'
    });

    // Apply search (name or location)
    if (search) {
      const lowerSearch = search.toLowerCase();
      filtered = filtered.filter(row =>
        row['Employee Name'].toLowerCase().includes(lowerSearch) ||
        row.Location.toLowerCase().includes(lowerSearch)
      );
    }

    // Apply location filter
    if (selectedLocation !== 'all') {
      filtered = filtered.filter(row => row.Location === selectedLocation);
    }

    setFilteredData(filtered);
  };

  if (loading) return <div>Loading attendance data...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Daily Attendance Report</h1>
      <button onClick={fetchData}>Refresh Data</button>
      <div style={{ margin: '10px 0' }}>
        <label>Filter Type: </label>
        <select value={filterType} onChange={e => setFilterType(e.target.value)}>
          <option value="all">All</option>
          <option value="absent">Absentees</option>
          <option value="late">Late Comers</option>
        </select>
      </div>
      <div style={{ margin: '10px 0' }}>
        <label>Location: </label>
        <select value={selectedLocation} onChange={e => setSelectedLocation(e.target.value)}>
          {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
        </select>
      </div>
      <div style={{ margin: '10px 0' }}>
        <label>Search (Name or Location): </label>
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Enter search term"
        />
      </div>
      <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Location</th>
            <th>User ID</th>
            <th>Employee Name</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status Text</th>
            <th>Presence</th>
            <th>Status</th>
            <th>Punch Type</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((row, index) => (
            <tr key={index}>
              <td>{row.Location}</td>
              <td>{row['User ID']}</td>
              <td>{row['Employee Name']}</td>
              <td>{row.Date}</td>
              <td>{row.Time}</td>
              <td>{row['Status Text']}</td>
              <td>{row.Presence}</td>
              <td>{row.Status}</td>
              <td>{row['Punch Type']}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {filteredData.length === 0 && <p>No records match the filters.</p>}
    </div>
  );
}

export default App;