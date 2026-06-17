const express = require("express");
const verify = require("./middleware");

const app = express();

app.use(express.json());

app.post("/", verify, (req, res) => {
  res.status(200).json({
    message: "data received"
  });
});

app.listen(3000, () => {
  console.log("App Running");
});