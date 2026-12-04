const tripsEndpoint = 'http://localhost:3000/api/trips';

const options = {
    method: 'GET',
    headers: {
        'Accept': 'application/json'
    }
};

const travel = async (req, res) => {
    try {
        const response = await fetch(tripsEndpoint, options);
        // fetch throws no execption with 404 or 500 response 
        // below if addresses the issue n
        if (!response.ok) {
            return res.status(response.status).send('Error retrieving trips');
        }

        const trips = await response.json();

        if (!Array.isArray(trips)) {
            return res.status(500).send('Invalid trip data received');
        }

        if (trips.length === 0) {
            return res.status(404).send('No trips found');
        }

        res.render('travel', {
            title: 'Travlr Getaways',
            layout: false,
            trips: trips,
            isTravel: true,
            isHome: false
        });

    } catch (err) {
        res.status(500).send(err.message);
    }
};

module.exports = {
    travel
};