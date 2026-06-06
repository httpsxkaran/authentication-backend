const {uploadMultipleImageHelper}  = require('../helpers/cloudinaryMultipleImgUpload');

async function multipleImageUploader(req, res ){
     try{
           if(!req.files){
            return res.status(500).json({
                success : false,
                message : 'Please upload images'
            })
           }
           const uploadedImages = [];
            for(const file of req.files){
                const result = await uploadMultipleImageHelper(file.path);
                uploadedImages.push(
                    {
                        secure_url: result.secure_url, 
                        public_id: result.public_id,
                        uploadedBy : req.userInfo._id,
                    }
                );
            }
           return res.status(200).json({
                success : true,
                message : 'The image uploaded successfully!!',
                images : uploadedImages
            })
     }catch(e){
        console.log(e);
        return res.status(500).json({
            success : false,
            message : 'Something went wrong while uploading!!'
        })
     }
}
module.exports = {
    multipleImageUploader
}