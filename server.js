const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Media routes
const mediaRoutes = require("./routes/mediaRoutes");
app.use("/api/mediacoverage", mediaRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Backend server is running!");
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

