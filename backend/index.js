const express = require("express");
const cors = require("cors");

app.use(cors());
app.use(express.json());

const mainRoutes = require("./Routes/index");
const app = express();


app.use("api/v1", mainRoutes);
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
// app.use("api/v2", mainRoutes);