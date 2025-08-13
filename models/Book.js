const { Sequelize, DataTypes, Model } = require("sequelize");
const sequelize = require("../db");

const Book = sequelize.define(
  "Book",
  {
    title: DataTypes.STRING,
    author: DataTypes.STRING,
    genre: DataTypes.STRING,
    read: DataTypes.BOOLEAN,
  },
  {
    timestamps: false, // Adds createdAt and updatedAt fields
  }
);

module.exports = Book;
