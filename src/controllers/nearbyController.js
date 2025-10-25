const sequelize = require('../config/db');

const nearby = async (req, res, next) => {
  try {
    const { latitude, longitude, 
      radius = 5 } = req.body;
    if (!latitude || !longitude) return res.status(400).json({ message: 'lat/lng required' });
    const sql = `SELECT s.*, a.latitude, a.longitude,
      (6371 * acos(
          cos(radians(:lat)) * cos(radians(a.latitude)) *
          cos(radians(a.longitude) - radians(:lng)) +
          sin(radians(:lat)) * sin(radians(a.latitude))
      )) AS distance_km
    FROM Stores s
    JOIN Addresses a ON a.storeId = s.id
    HAVING distance_km <= :radius
    ORDER BY distance_km ASC
    LIMIT 100;`;
    const results = await sequelize.query(sql, { replacements: { lat: latitude, lng: longitude, radius }, type: sequelize.QueryTypes.SELECT });
    res.json(results);
  } catch (err) { next(err); }
};

module.exports = { nearby };
