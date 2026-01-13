const pool = require('../config/pool');

class Dashboard {
    static async summary(id) {
        try {
            const q1 = `SELECT COUNT(bl.copy_id) AS borrowed_books FROM borrow br
                                    JOIN borrowline bl USING (borrow_id)
                                    WHERE br.is_returned = false AND br.reader_id = $1
                                    AND br.borrow_date >= CURRENT_DATE - 150`
            const borrowedBooks = await pool.query(q1, [id]);
            
            const q2 = `SELECT COUNT(borrow_id) AS duesoon FROM borrow
                        WHERE reader_id = $1 AND is_returned = false
                        AND borrow_date BETWEEN CURRENT_DATE - 120 AND CURRENT_DATE - 117`
            const dueSoon = await pool.query(q2, [id]);

            const q3 = `SELECT COUNT(borrow_id) AS overdue FROM borrow
                        WHERE reader_id = $1 AND is_returned = false
                        AND borrow_date BETWEEN CURRENT_DATE - 150 AND CURRENT_DATE - 121`
            const overdue = await pool.query(q3, [id]);

            const q4 = `SELECT compensation AS fine FROM reader
                        WHERE reader_id = $1`
            const fine = await pool.query(q4, [id]);
            return {
                borrowed: borrowedBooks.rows[0].borrowed_books,
                dueSoon: dueSoon.rows[0].duesoon,
                overdue: overdue.rows[0].overdue,
                totalFine: fine.rows[0].fine,
            }
        } catch(error) {
            console.error(error);
            throw error;
        }
    }

    static async dueSoon(id) {
        try {
            const query = `SELECT b.title, b.author, (br.borrow_date + 120) AS due, bl.borrow_dmg_status AS status FROM borrow br
                            JOIN borrowline bl USING (borrow_id)
                            JOIN copy USING (copy_id)
                            JOIN book b USING (book_id)
                            WHERE br.reader_id = $1 AND br.is_returned = false
                            AND borrow_date BETWEEN CURRENT_DATE - 120 AND CURRENT_DATE - 117`
            const res = await pool.query(query, [id]);
            return res.rows;
        } catch(error) {
            console.error(error);
            throw error;
        }
    }
}

module.exports = Dashboard;