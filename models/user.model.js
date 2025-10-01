module.exports = (sequelize, Sequelize) => {
  const User = sequelize.define(
    "users",
    {
      id: {
        type: Sequelize.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      username: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: {
          args: true,
          msg: "Username already in use!",
        },
        validate: {
          notEmpty: {
            args: true,
            msg: "Username cannot be empty!",
          },
          notNull: {
            args: true,
            msg: "Please enter username!",
          },
        },
      },
      email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: {
          args: true,
          msg: "Email address already in use!",
        },
        validate: {
          isEmail: { msg: "Invalid email address!" },
          notEmpty: {
            args: true,
            msg: "Email cannot be empty!",
          },
          notNull: {
            args: true,
            msg: "Please enter email!",
          },
        },
      },
      password: {
        type: Sequelize.STRING,
        // validate: {
        //   len: {
        //     args: [7, 42], // sửa 7 → 8 cho khớp thông báo
        //     msg: "The password length should be between 7 and 42 characters.",
        //   },
        // },
      },
      displayname: Sequelize.STRING,
      firstname: Sequelize.STRING,
      lastname: Sequelize.STRING,
      avatar: Sequelize.STRING,
      description: Sequelize.STRING,
      roleId: Sequelize.BIGINT,
      // Nếu muốn tự đặt tên cột thời gian:
      // created_at: { type: Sequelize.DATE },
      // updated_at: { type: Sequelize.DATE },
    },
    {
      tableName: "users",
      timestamps: true,          // ✅ Bật auto createdAt / updatedAt
      createdAt: "createdAt",    // tên cột (mặc định đã là createdAt, chỉ minh họa)
      updatedAt: "updatedAt",
    }
  );

  return User;
};
