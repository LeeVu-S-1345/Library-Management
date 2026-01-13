const Account = require("../../model/accountUser.model");
const jwt = require('jsonwebtoken');

module.exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await Account.login(email);
        if (!user){
            return res.status(404).json({ error: 'User not found' });
        }

        if (user.role !== 'Reader') {
            return res.status(403).json({ error: 'You do not have permission to login here' });
        }

        if (password != user.password) return res.status(401).json({ error: 'Invalid password' });

        const token = jwt.sign({ id: user.id, role: user.role, email: user.email }, process.env.JWT_SECRET, {
        expiresIn: '3h',
        });

        res.cookie("token", token, {
          httpOnly: true,
          secure: true,
          sameSite: "none"
        });

        res.json({ message: 'Login successful', user: {
          id: user.id,
          role: user.role,
          email: user.email,
          fullname: user.fullname,
        } });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
}

module.exports.signup = async(req, res) => {
  try {
    const {fullName, email, password } = req.body;
    console.log(req.body);
    // Kiểm tra thiếu dữ liệu
    if (!email || !password || !fullName) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Kiểm tra user tồn tại
    const existing = await Account.findByEmail(email);
    if (existing.rowCount > 0) {
      return res.status(409).json({ message: "Email already registered" });
    }

    // Lưu user mới vào DB
    await Account.signUp(req.body);

    return res.status(201).json({
      message: 'Signup successful',
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

module.exports.logout = async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: true,
    sameSite: "none"
  });
  res.json({ message: "Logged out" });
}

module.exports.changePassword = async (req, res) => {
  const userId = req.user.id;
  const {currentPassword, newPassword} = req.body;

  const result = await Account.getPassword(userId);
  if (result.rowCount === 0) {
      return res.status(404).json({ error: "User not found" });
  }

  if (currentPassword != result.password) {
    return res.status(400).json({ error: "Current password is incorrect" });
  }

  try {
    await Account.changePassword(userId, newPassword);
    res.json({ message: "Password changed successfully" });
  } catch (err) {
    console.error("Change password failed:", err);
    res.status(500).json({ error: "Server error" });
  }
}