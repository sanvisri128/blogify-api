const express = require('express');
const app = express();

const apiRouter = require('./src/routes');
const errorHandler = require('./src/middleware/error.middleware');

app.use(express.json());

// Routes
app.use('/api/v1', apiRouter);

// Error Middleware (always last)
app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});