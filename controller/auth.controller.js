const db = require("../models");
const config = require("../config/auth.config");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const User = db.user;   // model User đã export từ models/index.js
const Token = db.token;

// ===== Đăng ký =====
exports.signup = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // 1. Kiểm tra username hoặc email đã tồn tại
    const exist = await User.findOne({
      where: { [db.Sequelize.Op.or]: [{ username }, { email }] }
    });
    if (exist) {
      return res.status(400).send({ message: "Username hoặc Email đã tồn tại." });
    }

    // 2. Mã hóa mật khẩu
    const hashedPassword = bcrypt.hashSync(password, 8);

    // 3. Tạo user mới (Sequelize tự thêm createdAt & updatedAt)
    await User.create({
      username,
      email,
      password: hashedPassword,
      roleId: 1   // nếu muốn mặc định roleId = 1
    });

    res.status(201).send({ message: "Đăng ký thành công!" });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

// ===== Đăng nhập =====
exports.signin = async (req, res) => {
  try {
    const { username, password } = req.body;

    // 1. Tìm user theo username
    const user = await User.findOne({ where: { username } });
    if (!user) {
      return res.status(403).send({ message: "Tài khoản hoặc mật khẩu không đúng." });
    }

    // 2. Kiểm tra mật khẩu
    const validPassword = bcrypt.compareSync(password, user.password);
    if (!validPassword) {
      return res.status(403).send({ message: "Tài khoản hoặc mật khẩu không đúng." });
    }

    // 3. Tạo token
    const token = jwt.sign(
      { id: user.id, username: user.username },
      config.secret,
      { expiresIn: 86400 } // 24h
    );

    // 4. Lưu token vào bảng tokens
    await Token.create({
      token,
      expiresAt: new Date(Date.now() + 86400 * 1000),
      userId: user.id
    });

    res.status(200).send({
      User: user,
      accessToken: token
    });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

// ===== Đăng xuất =====
exports.logout = async (req, res) => {
  try {
    const token = req.headers["x-access-token"] || req.body.token;
    if (!token) {
      return res.status(400).send({ message: "Không có token." });
    }

    // Xóa token khỏi bảng tokens
    await Token.destroy({ where: { token } });

    res.status(200).send({ message: "Đăng xuất thành công!" });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};
