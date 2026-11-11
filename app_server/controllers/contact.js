const contact = (req, res) => {
    res.render('contact', {
        title: 'Contact - Travlr Getaways',
        layout: false,
        isContact: true
    });
};

module.exports = {
    contact
};