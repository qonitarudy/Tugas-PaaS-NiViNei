const express = require("express");
const app = express();

// folder public
app.use(express.static("public"));

// root
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

// PORT dari Render
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on port " + PORT));
