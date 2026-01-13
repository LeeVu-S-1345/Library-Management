const pool = require('../config/pool');

class Borrowing {
    static async borrowing(id) {
        try {
            const query = `SELECT b.title, b.author, br.borrow_date, (br.borrow_date + 120) AS due_date, bl.borrow_dmg_status AS status FROM borrow br
                            JOIN borrowline bl USING (borrow_id)
                            JOIN copy USING (copy_id)
                            JOIN book b USING (book_id)
                            WHERE br.reader_id = $1 AND br.is_returned = false
                            AND br.borrow_date >= CURRENT_DATE - 150`;
            const res = await pool.query(query, [id]);
            return res.rows;
        } catch(error) {
            console.error(error);
            throw error;
        }
    }

    static async borrowed(id) {
        try {
            const query = `SELECT c.copy_id AS id, b.title, b.author, br.borrow_date, br.return_date AS returned_date, cl.amount AS fine
                            FROM borrow br
                            JOIN borrowline USING (borrow_id)
                            JOIN punishment USING (borrow_id)
                            JOIN copy c USING (copy_id)
                            JOIN book b USING (book_id)
                            JOIN compensationline cl USING (punishment_id)
                            WHERE br.reader_id = $1`;
            const res = await pool.query(query, [id]);
            return res.rows;
        } catch(error) {
            console.error(error);
            throw error;
        }
    }

    static async getBooks({ search, page, limit }){
        try {
            const offset = (page - 1) * limit;
            const dataQuery = `SELECT b.book_id AS id, b.title, b.author, COUNT(c.copy_id) FILTER (WHERE c.copy_status = 'available') AS available,
                            COUNT(c.copy_id) AS total, r.room_name AS room
                            FROM book b
                            JOIN room r ON r.room_id = b.room_id
                            JOIN copy c ON c.book_id = b.book_id
                            WHERE ($1 = '' OR b.title ILIKE '%' || $1 || '%'
                            OR b.author ILIKE '%' || $1 || '%')
                            GROUP BY b.book_id, b.title, b.author, r.room_name
                            ORDER BY b.title
                            LIMIT $2 OFFSET $3`;
            const countQuery = `SELECT COUNT(*) AS count
                            FROM book b
                            WHERE
                            ($1 = '' OR b.title ILIKE '%' || $1 || '%'
                            OR b.author ILIKE '%' || $1 || '%')`;
            const [dataResult, countResult] = await Promise.all([
                pool.query(dataQuery, [search, limit, offset]),
                pool.query(countQuery, [search]),
            ]);

            const total = Number(countResult.rows[0].count);
            return {
                data: dataResult.rows,
                totalPages: Math.ceil(total / limit),
                currentPage: page,
            };
        } catch(error) {
            console.error(error);
            throw error;
        }
    }
}

module.exports = Borrowing;