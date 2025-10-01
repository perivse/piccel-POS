const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors()); // lets react use api
app.use(express.json());

// example routes
app.get("/api/hello", (req, res) => {
    res.json({message: "Hello from backend!"});
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server backend on http://localhost:${PORT} `));