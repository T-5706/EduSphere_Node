import multer from 'multer';    // importing the module multer 
import path from 'path';      // importing the module path that will help us to avoid writing the long names again and again 
import { randomUUID } from 'crypto'; // another module that will generate random sequence so that every file upload is different 
import { fileURLToPath } from 'url';  // yey normal file system  mei convert karne ke liye hota hai 


const here = path.dirname(fileURLToPath(import.meta.url)); // yeye voi normal file path name mei karne ke liye hota hai 

const uploadFolder = path.resolve(here, '../uploads');  // folder jisme sara samana rehna chaiye upload  
// yey .. ka matalb hai ki 2 steps backeward jayoo ek dot is file se hat ke middleware mei jane ke liye then  ek aur . middleware se bhi bahar jane ke liye 



// this is the main fxn isme we will have 2 ques kaha pe store kare and kis naam se kare 

const storage = multer.diskStorage({

  destination: (req, file, callback) => callback(null, uploadFolder),

  filename: (req, file, callback) => {
    const extension = path.extname(file.originalname).toLowerCase(); // yey extension ko lower case mei convert karta hai 
    callback(null, `${randomUUID()}${extension}`); // yey js template literal hai this basically inserts variable and all into a string 
  }
});

function imageOnly(req, file, callback) {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']; // this is the list of the allowed files types 
  if (!allowedTypes.includes(file.mimetype)) {
    return callback(new Error('Only JPG, PNG, and WebP images are allowed.')); // if anything else then error
  }
  callback(null, true);
}

const upload = multer({
  storage,
  fileFilter: imageOnly,
  limits: { fileSize: 5 * 1024 * 1024 } // maximum allowed size of the image  5 mb 
});


// yey jo hamne  yey instance banaya hai upload ka now yey sirf isi file mei hai to now we will convert this into global taki poori file mei kahi bhi use kar lu 

export default upload; 
