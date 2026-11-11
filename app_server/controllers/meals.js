const fs = require('fs');

const meals = (req, res) => {
    const mealData = JSON.parse(
        fs.readFileSync('./data/meals.json', 'utf8')
    );

    res.render('meals', {
        title: 'Meals - Travlr Getaways',
        layout: false,
        meals: mealData,
        isHome: false,
        isTravel: false,
        isRooms: false,
        isMeals: true
    });
};

module.exports = {
    meals
};