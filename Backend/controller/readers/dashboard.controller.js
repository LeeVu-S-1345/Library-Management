const Dashboard = require("../../model/dashboardReader.model");

module.exports.summary = async (req, res) => {
    try {
        const summary = await Dashboard.summary(req.user.id);
        const parsed = {
            borrowed: Number(summary.borrowed),
            dueSoon: Number(summary.dueSoon),
            overdue: Number(summary.overdue),
            totalFine: Number(summary.totalFine),
        };
        res.json(parsed);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
}

module.exports.dueSoonBooks = async (req, res) => {
    try {
        const dueBooks = await Dashboard.dueSoon(req.user.id);
        res.json(dueBooks);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
}