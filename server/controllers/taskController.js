import Task from '../models/Task.js';


//export -> taki yey fxn other files ko bhi mil sake 
//async -> db operation takes time so we need async await so that we can handle all the asynchronous operation 

export async function listTasks(req, res) {// user specfic data filtering 
  const tasks = await Task.find({ user: req.userId }).sort({ createdAt: -1 }); // sorting based on creation date in reverse order 
  res.json(tasks);
}

// this is post request 

export async function createTask(req, res) {

  const { title, subject, dueDate, priority, kind } = req.body; // fetching all the data been sent from fronend to the be 

  if (!title || !title.trim()) return res.status(400).json({ message: 'Task title is required.' }); // if title not given toh not preceed error

  const task = await Task.create({
    user: req.userId, title: title.trim(), subject, dueDate, priority,
    kind: kind === 'assignment' ? 'assignment' : 'task',
    fileName: req.file ? req.file.originalname : '',
    filePath: req.file ? `/uploads/${req.file.filename}` : ''// this means that if any photo not uploade then empty string rahegi 
  });

  res.status(201).json(task);
}

// this is put 
export async function updateTask(req, res) {
  
  const task = await Task.findOneAndUpdate( // 3 argument hote hai first is kise search karna hai 
    { _id: req.params.id, user: req.userId }, req.body, { new: true, runValidators: true } // yey new -> ki update karke then send me 
  );
  if (!task) return res.status(404).json({ message: 'Task not found.' });

  res.json(task);
}

// this is delete 
export async function deleteTask(req, res) {

  const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.userId });

  if (!task) return res.status(404).json({ message: 'Task not found.' });

  res.json({ message: 'Task deleted.' });
}
