const authRoute = require("./auth.route");
const dashboardRoute = require("./dashboard.route");
const bookRoute = require("./book.route");
const profileRoute = require("./profile.route");

module.exports = (app) => {
    app.use('/api/auth', authRoute);

    app.use('/api/dashboard', dashboardRoute);

    app.use('/api/books', bookRoute);

    app.use('/api/profile', profileRoute);
}