import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { protect } from '../middleware/auth.js';

import { listTasks, createTask, updateTask, deleteTask } from '../controllers/taskController.js';

const router = Router();

const here = path.dirname(fileURLToPath(import.meta.url));

const uploadFolder = path.resolve(here, '../uploads'); 

const storage = multer.diskStorage({
  destination: (req, file, callback) => callback(null, uploadFolder),
  filename: (req, file, callback) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_'); // this is regex that will replace _ with all the blank space 
    callback(null, `${Date.now()}-${safeName}`); // agar same time pe kiya toh date - name karke we will give the name 
  }
});

const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

router.use(protect); // this is the authriazattion 

// these are the endpoints which are offered and the functions which this endpoint are calling are present in controllers 
router.get('/', listTasks); 
router.post('/', upload.single('file'), createTask);
router.patch('/:id', updateTask);
router.delete('/:id', deleteTask);

export default router;
