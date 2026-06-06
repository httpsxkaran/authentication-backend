const mongoose = require('mongoose');
const Images = require('../model/image');

async function getAllImages(req, res){
          try{
            // const id = req.userInfo.userID ;   
            const getImage = await Images.find().sort({uploadedAt: -1});
             return res.status(200).json({
                    success : true,
                    message : 'Images found',
                    getImage
                })
          }catch(e){
            return res.status(500).json({
                success : false,
                message : 'something went wrong while getting images!'
            })
          }
}
module.exports = {
    getAllImages
};