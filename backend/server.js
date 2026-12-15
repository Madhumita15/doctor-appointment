const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();
const app = require("./src/app");
const dbConnect = require("./src/config/dbCon");

const startServer = async () => {
  try {
    const PORT = process.env.PORT || 5000

    await dbConnect();

    app.listen(PORT, () => {
      console.log(`App is listening on PORT http://localhost:${PORT}`)
    });
  } catch (error) {
    console.error("Server startup failed:", error);
  }
};

startServer();
