const Sequelize = require("sequelize");
const userModel = require("../models/user.model.js");
const tokenModel = require("../models/token.model.js");
const tutorialModel = require("../models/tutorial.model.js");
const categoryModel = require("../models/category.model.js");
const dbConfig = require("../config/db.config.js");

// Override timezone formatting
Sequelize.DATE.prototype._stringify = function _stringify(date, options) {
  date = this._applyTimezone(date, options);
  return date.format("YYYY-MM-DD HH:mm:ss");
};

console.log("📌 Khởi tạo Sequelize...");
const sequelize = new Sequelize(
  dbConfig.DB,
  dbConfig.USER,
  dbConfig.PASSWORD,
  {
    host: dbConfig.HOST,
    port: dbConfig.PORT,
    dialect: dbConfig.dialect,
    pool: {
      max: dbConfig.pool.max,
      min: dbConfig.pool.min,
      acquire: dbConfig.pool.acquire,
      idle: dbConfig.pool.idle,
    },
    options: dbConfig.options,
  }
);

console.log("📌 Kết nối DB: ", dbConfig.DB);

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Khởi tạo models
db.user = userModel(sequelize, Sequelize);
db.token = tokenModel(sequelize, Sequelize);
db.tutorial = tutorialModel(sequelize, Sequelize);
db.category = categoryModel(sequelize, Sequelize);

// Quan hệ User/Token
db.user.hasMany(db.token, { foreignKey: 'userId', as: 'tokens' });
db.token.belongsTo(db.user, { foreignKey: 'userId', as: 'user' });

// Quan hệ Category/Tutorial (1-n)
db.category.hasMany(db.tutorial, { foreignKey: 'categoryId' });
db.tutorial.belongsTo(db.category, { foreignKey: 'categoryId' });

console.log("✅ Models đã load:", Object.keys(db));

// Sync tất cả bảng
db.sequelize
  .sync({ alter: true })
  .then(() => {
    console.log("Drop and Resync Database with { alter: true }");
  })
  .catch((err) => {
    console.error("❌ Lỗi sync DB:", err);
  });

module.exports = db;