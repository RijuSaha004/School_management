const { pool } = require('../config/db.js');
const { calculateDistance } = require('../utils/distance.js');


  // POST /addSchool
  // Validates payload and inserts a new school into the DB.
 
async function addSchool(req, res) {
  const { name, address, latitude, longitude } = req.body;
  
  if (!name || !address || latitude == null || longitude == null) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const [result] = await pool.execute(
      'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)',
      [name.trim(), address.trim(), parseFloat(latitude), parseFloat(longitude)]
    );

    return res.status(201).json({
      success: true,
      message: 'School added successfully',
      data: {
        id: result.insertId,
        name: name.trim(),
        address: address.trim(),
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
      },
    });
  } catch (error) {
    console.error('addSchool error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error. Please try again.',
    });
  }
}


  // GET /listSchools?latitude=xx&longitude=yy
  // Fetches all schools sorted by distance from the user's location.
 
async function listSchools(req, res) {
  const userLat = parseFloat(req.query.latitude);
  const userLon = parseFloat(req.query.longitude);

  try {
    // 2. Fetch all schools
    const [schools] = await pool.execute(
      'SELECT id, name, address, latitude, longitude FROM schools'
    );

    if (schools.length === 0) {
      return res.status(200).json({
        success: true,
        message: 'No schools found in the database',
        data: [],
      });
    }

    // 3. Calculate distance for each school and sort ascending
    const schoolsWithDistance = schools
      .map((school) => ({
        ...school,
        distance_km: calculateDistance(
          userLat,
          userLon,
          school.latitude,
          school.longitude
        ),
      }))
      .sort((a, b) => a.distance_km - b.distance_km);

    return res.status(200).json({
      success: true,
      message: `Found ${schoolsWithDistance.length} school(s), sorted by proximity`,
      user_location: { latitude: userLat, longitude: userLon },
      data: schoolsWithDistance,
    });
  } catch (error) {
    console.error('listSchools error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error. Please try again.',
    });
  }
}

module.exports = { addSchool, listSchools };
