require('dotenv').config();
const express = require("express");
const PORT = process.env.PORT || 5000;
const NAME = "NodeJS Server";
const app = express();
app.route("/").all(async (req, res) => res.status(200).send(`<h1>Ok from ${NAME} port ${PORT}</h1>`));
app.listen(PORT, () => console.log(`${(new Date().toISOString())}, ${NAME}, Server is listening on port ${PORT}, (Express)`));