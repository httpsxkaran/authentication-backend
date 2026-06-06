const multer = require('multer');

const path = require('path');

const storage = multer.diskStorage({
    destination : function(req, file,cb){
        cb(null, 'uploads/');
    },
    filename : function(req, file, cb){
        cb(null,
            file.filename + "-" + Date.now ()+ path.extname(file.originalname)
        )
    }
})

const checkFileFilter = function(req, file, cb){
    if(file.mimetype.startsWith('image')){
        cb(null, true);
    }else{
        cb(new Error('Please upload images'))
    }
}

module.exports = multer({
    storage : storage,
    fileFilter : checkFileFilter,
    limits : {
        fileSize:   15* 1024* 1024
    }
});