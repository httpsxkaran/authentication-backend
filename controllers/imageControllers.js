const {uploadImage} = require('../helpers/cloudinaryImage');
const Image = require('../model/image');
const cloudinary = require('cloudinary').v2;
async function imageUpload(req, res){
    try{
          if(!req.file){
            return res.status(500).json({
                success : false,
                message : 'Plese upload a file!!'
            })
          }
            const {url, publicId} = await uploadImage(req.file.path);
            const newImage = await Image.create({
                url : url,
                publicId : publicId,
                uploadedBy : req.userInfo.userID
            })
            res.status(201).json({
                success : true,
                message : 'The image is uploaded successfully!!',
                image : newImage
            })
    }catch(e){
       console.log("Error =>", e)
        return res.status(500).json({
            sucess: false,
            message : 'Something went wrong pld try again'
        })
    }
}
async function deleteImage(req, res){
    try{
            const id = req.params.id;
    const getImage = await Image.findById({
        _id : id,
        uploadedBy : req.userInfo.userID
    })
    if(!getImage){
        return res.status(500).json({
            success : false,
            message : 'No image found'
        })
    }
    await cloudinary.uploader.destroy(getImage.publicId);
    const deletedImage = await Image.findByIdAndDelete(req.params.id)
    return res.status(201).json({
        success : true,
        message : 'The image is deleted',
        data : deletedImage
    })

    }catch(e){
        return res.status(500).json({
            success : false,
            messgae : 'Somethinig went wrong during deleting image'
        })
    }
}
async function pagination(req, res){
    try{
          const page = parseInt(req.query.page)||1;
          const limit = parseInt(req.query.limit)||2;
          const skip = (page-1)* limit;
          
          const sortBy = req.query.sortBy|| "createdAt";
          const sortOrder = req.query.sortOrder === 'asc'? 1:-1;
          const totalImages = await Image.countDocuments();
          const totalPages = Math.ceil(totalImages/limit);
          const sortObject = {};
          sortObject[sortBy] =  sortOrder;
          const Images = await Image.find({}).sort(sortObject).skip(skip).limit(limit);
          if(Images){
            return res.status(200).json({
                success : true,
                totalImages : totalImages,
                totalPages : totalPages,
                pageNumber : page,
                limit : limit,
                sortBy : sortBy,
                sortOrder : sortOrder,
                message : `All the images r here`,
                data : Images
            })
          }
          else{
            return res.satus(500).json({
                success : false,
                message : `Something is wrong`
            })
          }

          
    }catch(e){
        console.log('Error =>', e);
        return res.status(500).json({
            success : true,
            message : `Something went wrong!!`
        })
    }
}



module.exports = {
    imageUpload , deleteImage, pagination
}