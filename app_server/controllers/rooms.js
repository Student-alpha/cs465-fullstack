const fs = require('fs');

const rooms = (req, res) => {
    const roomData = JSON.parse(
        fs.readFileSync('./data/rooms.json', 'utf8')
    );

    res.render('rooms', {
        title: 'Rooms - Travlr Getaways',
        layout: false,
        rooms: roomData,
        isHome: false,
        isTravel: false,
        isRooms: true
    });
};

module.exports = {
    rooms
};