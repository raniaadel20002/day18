const express = require("express");
require("dotenv").config();

const express = require("express");
require("dotenv").config();

const server = express();
server.use(express.json());

server.use("/auth", require("./routes/authRoutes"));
server.use("/posts", require("./routes/postRoutes"));
server.use("/groups", require("./routes/groupRoutes"));
server.use("/reels", require("./routes/reelRoutes"));

const PORT = process.env.PORT;
server.listen(PORT, () => {
  console.log(`Gateway running on port ${PORT}`);
});
