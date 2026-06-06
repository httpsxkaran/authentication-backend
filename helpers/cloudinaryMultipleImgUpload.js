const cloudinary = require('../config/cloudinaryConfig');

async function uploadMultipleImageHelper(filepath) {
    try{
          const result = await cloudinary.uploader.upload(filepath);
          return {
            url : result.secure_url,
            publicId : result.public_id
          }
    }catch(e){
        console.log('something went wrong please try again later', e);
        throw new Error('Something went wrong please try again later');
    }
}
module.exports = {
    uploadMultipleImageHelper
}