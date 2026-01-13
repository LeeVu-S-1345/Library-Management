const Borrowing = require("../../model/borrowing.model");

module.exports.borrowing = async (req, res) => {
    try {
        const books = await Borrowing.borrowing(req.user.id);
        res.json(books);
    } catch(err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
}

module.exports.borrowed = async (req, res) => {
    try {
        const books = await Borrowing.borrowed(req.user.id);
        res.json(books);
    } catch(err){
        console.log(err);
        res.status(500).json({error: 'Server error'});
    }
}

module.exports.getBooks = async (req, res) => {
    try {
        const { search = "", page = 1, limit = 8 } = req.query;

        const result = await Borrowing.getBooks({
            search,
            page: Number(page),
            limit: Number(limit),
        });
        res.json(result);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
}