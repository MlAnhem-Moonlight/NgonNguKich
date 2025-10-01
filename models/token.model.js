module.exports = (sequelize, Sequelize) => {
  const Token = sequelize.define("tokens", {
    token: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    },
    expiresAt: {
      type: Sequelize.DATE,
      allowNull: false
    },
    userId: {
      type: Sequelize.BIGINT,
      allowNull: false
    }
  });
  return Token;
};
