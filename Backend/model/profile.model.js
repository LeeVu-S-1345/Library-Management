const pool = require('../config/pool');

class Profile {
    static async getReaderProfile(id) {
        try {
            const query = `SELECT reader_id, fullname, dob, gender, compensation, ban_to, email, phone FROM reader
                            JOIN useraccount USING (user_id)
                            WHERE reader_id = $1`;
            const res = await pool.query(query, [id]);
            return res.rows[0];
        } catch(error) {
            console.error(error);
            throw error;
        }
    }

    static async updateReaderProfile(data, userId) {
        try {
            await pool.query("BEGIN");

            const id = await pool.query(
            `
            UPDATE reader
            SET fullname = $1,
                dob = $2,
                gender = $3
            WHERE reader_id = $4
            RETURNING user_id
            `,
            [data.fullname, data.dob, data.gender, userId]
            );

            await pool.query(
            `
            UPDATE useraccount
            SET email = $1, phone = $2
            WHERE user_id = $3
            `,
            [data.email, data.phone, id.rows[0].user_id]
            );

            await pool.query("COMMIT");
        } catch (err) {
            await pool.query("ROLLBACK");
            throw err;
        }
    };
}

module.exports = Profile;