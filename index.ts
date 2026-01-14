const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req: any, res: any) => {
  res.send("Backend is working 🚀");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
