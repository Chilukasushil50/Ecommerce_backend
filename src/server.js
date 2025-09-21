const express = require("express");
const app = express();
const path = require('path');


require("dotenv").config();
app.use(express.json());
app.use('/images', express.static(path.join(__dirname, '../public/images')));

app.use('/api', require('./routes'));

const port = process.env.PORT || 3000; 
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
