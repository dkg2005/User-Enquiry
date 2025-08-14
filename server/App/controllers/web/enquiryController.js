const enquiryModel = require('../../models/enquiry.model')

let enquiryInsert = (req, res) => {
    let {name, email, phone, message} = req.body;
    let enquiry = new enquiryModel({
        name,
        email,
        phone,
        message
    });

    enquiry.save().then(() =>{
        res.send({status:1 ,message:"Enquiry saved sucessfully"});
    }).catch((err) => {
        res.status(400).json({status:0, message:"Error while saving enqiry", error:err});
    })
}

let enquiryList = async(req, res) => {
    let enquiryList = await enquiryModel.find();
    res.status(200).json({status:1, message:"Enquiry List fetcded sucessfully", data : enquiryList});
}

let enquiryDelete = async (req, res) => {
    let enqiryId = req.params.id;
    let deleteEnqiry = await enquiryModel.deleteOne({_id:enqiryId});
    res.send({status: 1, message:"Enquiry delete sucessfully", delRes: deleteEnqiry});
}

let enquirySingleRow = async(req, res) => {
    let enquiryId = req.params.id;
    let enquiry = await enquiryModel.findOne({_id:enquiryId});
    res.send({status:1, enquiry});
}

let enquiryUpdate = async(req, res) => {
    let enqiryId = req.params.id;
    let {name, email, message, phone} = req.body;
    let updatedObj = {
        name,
        email,
        phone,
        message
    }
    let updateRes = await enquiryModel.updateOne({_id:enqiryId},updatedObj);
    res.send({statue:1, messge:"Data update sucessfully",updateRes});
}

module.exports = { enquiryInsert, enquiryList, enquiryDelete, enquiryUpdate,enquirySingleRow };