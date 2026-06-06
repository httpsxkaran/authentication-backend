const cloudinary = require('../config/cloudinaryConfig');

async function uploadImage (filepath){
    try {
        const result = await cloudinary.uploader.upload(filepath);
        return {
                url: result.secure_url,
                publicId: result.public_id
            }
    } catch (e) {
        console.error('Something went wrong while uploading image', error);
        throw new Error('Something went wrong while uploadinf=g the image');
    }
}
module.exports = {
    uploadImage
};