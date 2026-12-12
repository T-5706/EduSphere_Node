<<<<<<< HEAD
import express from 'express';  // this is loading of express module 
import cors from 'cors';        // for communicating with different ports 
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB } from './config/db.js'; // this is to establish a connection between the backend and the mongo db 
// connection ka code likha hai config / db.js usme 

// we have divided our backend into multiple modules 
import authRoutes from './routes/authRoutes.js';   // importing all the autherization related routes 
import taskRoutes from './routes/taskRoutes.js';   // these routes are slef made 
import sessionRoutes from './routes/sessionRoutes.js';

dotenv.config();  // this is the config of .env file which will store mongo connection 

const app = express();  // we have created an application instance ( app )

const port = process.env.PORT || 5000;  // konse port pe chalna chaiye 

const here = path.dirname(fileURLToPath(import.meta.url)); // this is the path of this file break down into 3 parts 

app.use(cors());  // this will allow every port to communicate with every other port global hai basically yey 
app.use(express.json()); // parse the incoming json request and make the parsed data availble through req.body 

app.use('/uploads', express.static(path.join(here, 'uploads'))); // this is the code for upload of the files 


// this is the route like this we create other routes also 
app.get('/api/health', (req, res) => res.json( // yey hamara cheking route hai 
  { message: 'EduSphere API is running.' }
)
);


// now we know that all the routes are declared in server so that when specific endpoint is hit with a req then that will know what to respond 
// here we have mentioned all the routes in the routes folder and all the bussiness logic in the controllers folders 
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/sessions', sessionRoutes);  

app.use((err, req, res, next) => {
  console.error(err.message);
  if (err.code === 'LIMIT_FILE_SIZE') return res.status(400).json({ message: 'File size must be 5 MB or less.' }); 

  if (err.message === 'Only JPG, PNG, and WebP images are allowed.') return res.status(400).json({ message: err.message });

  if (err.name === 'MulterError') return res.status(400).json({ message: err.message }); // koi multer related error

  res.status(500).json({ message: 'Something went wrong on the server.' }); // default error
});

// Start listening only after MongoDB connects successfully. before hand hi ham connect karke rakhnege 
=======
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import sessionRoutes from './routes/sessionRoutes.js';

dotenv.config();
const app = express();
const port = process.env.PORT || 5000;
const here = path.dirname(fileURLToPath(import.meta.url));

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json()); // Parse JSON request bodies before route handlers run.
app.use('/uploads', express.static(path.join(here, 'uploads')));
app.get('/api/health', (req, res) => res.json({ message: 'EduSphere API is running.' }));
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/sessions', sessionRoutes);
app.use((err, req, res, next) => {
  console.error(err.message);
  if (err.code === 'LIMIT_FILE_SIZE') return res.status(400).json({ message: 'File size must be 5 MB or less.' });
  if (err.message === 'Only JPG, PNG, and WebP images are allowed.') return res.status(400).json({ message: err.message });
  if (err.name === 'MulterError') return res.status(400).json({ message: err.message });
  res.status(500).json({ message: 'Something went wrong on the server.' });
});

// Start listening only after MongoDB connects successfully.
>>>>>>> origin/main
connectDB().then(() => app.listen(port, () => console.log(`EduSphere API listening on port ${port}`)));
