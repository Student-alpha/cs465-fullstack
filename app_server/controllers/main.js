const fs = require('fs');

const index = (req, res) => {
    const blogs = JSON.parse(
        fs.readFileSync('./data/blogs.json', 'utf8')
    );

    const testimonials = JSON.parse(
        fs.readFileSync('./data/testimonials.json', 'utf8')
    );

    res.render('index', {
        title: 'Travlr Getaways',
        layout: false,
        isHome: true,
        isTravel: false,
        blogs: blogs,
        testimonials: testimonials
    });
};

module.exports = {
    index
};