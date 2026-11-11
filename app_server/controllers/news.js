const fs = require('fs');

const news = (req, res) => {
    const newsData = JSON.parse(
        fs.readFileSync('./data/news.json', 'utf8')
    );

    res.render('news', {
        title: 'News - Travlr Getaways',
        layout: false,
        latestNews: newsData.latestNews,
        vacationTips: newsData.vacationTips,
        article: newsData.article,
        isNews: true
    });
};

module.exports = {
    news
};