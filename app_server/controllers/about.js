
const about = (req, res) => {
    res.render('about', {
        title: 'About - Travlr Getaways',
        layout: false,
        isAbout: true
    });
};

module.exports = {
    about
};
