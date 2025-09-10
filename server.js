const express = require("express");
const taskRoutes = require("./router");
const app = express();

app.use(express.json());
app.use("/api", taskRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Task Manager API running on http://localhost:${PORT}`);
});
