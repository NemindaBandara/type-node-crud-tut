const express = require("express");
const bodyParser = require("body-parser");

const app = express();
//const sequelize = require("./db");
const Book = require("./models/Book");
const bookRouter = require("./routes/bookRouter")(Book);
const port = process.env.PORT || 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("New Course");
});

app.use("/api", bookRouter);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
