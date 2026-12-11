const tripsEndpoint = 'http://localhost:3000/api/trips';
const options = {
  method: 'GET',
  headers: {
    Accept: 'application/json'
  }
};

const travel = async (req, res) => {
  try {
    const response = await fetch(tripsEndpoint, options);

    if (!response.ok) {
      return res
        .status(response.status)
        .send(`Unable to retrieve trips: HTTP ${response.status}`);
    }

    const trips = await response.json();

    if (!Array.isArray(trips)) {
      return res.status(500).send('API lookup error');
    }

    if (trips.length === 0) {
      return res.status(404).send('No trips found');
    }

    return res.render('travel', {
      title: 'Travlr Getaways',
      trips
    });
  } catch (err) {
    return res.status(500).send(err.message);
  }
};

module.exports = { travel };
