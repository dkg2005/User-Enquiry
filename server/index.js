let express = require('express');
let mongoose = require('mongoose');
require('dotenv').config();
const cors = require('cors');
let app = express();
app.use(express.json());
const enquiryRouter = require('./App/routes/web/enquiryRoutes')
app.use(cors());

// Routes
app.use('/api/website/enquiry', enquiryRouter);



// connect to MongoDb
mongoose.connect(process.env.DB_URL).then(() =>{
    console.log("Connected to MongoDb");
    app.listen(process.env.PORT || 3000 , () => {
        console.log("server is listening");
    })
}).catch((err) => {
    console.log(err)
})