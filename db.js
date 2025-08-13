const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("book_app", "root", "", {
  host: "localhost",
  dialect: "mysql",
});

module.exports = sequelize;
