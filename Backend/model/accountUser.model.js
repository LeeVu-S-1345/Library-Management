const pool = require('../config/pool');

class Account {
    static async login(email) {
        try {
            const result = await pool.query('SELECT user_id, role_name, account_password FROM useraccount JOIN roles USING (role_id) WHERE email = $1', [email]);
            if (result.rows.length === 0) return null   ;
            const user = await pool.query('SELECT fullname, reader_id FROM reader WHERE user_id = $1', [result.rows[0].user_id]);
            if (user.rows.length === 0) return null;
            return {
                id: user.rows[0].reader_id,
                fullname: user.rows[0].fullname,
                email: email,
                password: result.rows[0].account_password,
                role: result.rows[0].role_name,
            }
        } catch(error) {
            console.error('Error cannot find email:', error);
            throw error;
        }
    }

    static async findByEmail(email) {
        try {
            const query = `SELECT 1 FROM useraccount WHERE email = $1`;
            const res = await pool.query(query, [email]);
            return res;
        } catch (error) {
            console.error('Error getting password:', error);
            throw error;
        }
    }

    static async signUp(data) {
        try {
            await pool.query("BEGIN");
            const idRes = await pool.query("SELECT nextval('useraccount_user_id_seq') AS id");
            const userId = idRes.rows[0].id;

            const insertUser = `
                INSERT INTO useraccount
                (user_id, email, account_password, created_at, role_id, account_status)
                VALUES ($1, $2, $3, NOW(), $4, 'active')
            `;

            await pool.query(insertUser, [
                userId,
                data.email,
                data.password,
                "R01",
            ]);

            const insertReader = `
                INSERT INTO reader (reader_id, user_id, fullname)
                VALUES ($1, $2, $3)
            `;

            await pool.query(insertReader, [
                userId ,
                userId,
                data.fullName,
            ]);

            await pool.query("COMMIT");
        } catch (error) {
            await pool.query("ROLLBACK");
            console.error(error);
            throw error;
        }
    }

    static async getPassword(id) {
        try {
            const user = await pool.query( `SELECT user_id FROM reader WHERE reader_id = $1`, [id]);
            const result = await pool.query('SELECT account_password AS password FROM useraccount WHERE user_id = $1', [user.rows[0].user_id]);
            return result.rows[0];
        } catch (error) {
            console.error('Error getting password:', error);
            throw error;
        }
    }

    static async changePassword(id, newPassword) {
        try {
            const user = await pool.query( `SELECT user_id FROM reader WHERE reader_id = $1`, [id]);
            const query = `UPDATE useraccount SET account_password = $1,
                        updated_at = NOW() WHERE user_id = $2`;
            const values = [newPassword, user.rows[0].user_id];
            await pool.query(query, values);
        } catch (error) {
            console.error('Error changing password:', error);
            throw error;
        }
    }
}

module.exports = Account;