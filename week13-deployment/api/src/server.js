import mongoose from 'mongoose';
import { app } from './app.js';
import { connectDb } from './db.js';

let port = 4000;
if (process.env.PORT) {
  port = process.env.PORT;
}

// Connect to the database before taking requests.
await connectDb();

// Keep the server in a variable, so shutDown can close it later.
const server = app.listen(port, (error) => {
  if (error) {
    throw error;
  }
  console.log('Campus Events API running at http://localhost:' + port);
});

// Stops taking new requests. Once the ones in progress finish, closes the database connection and exits.
function shutDown() {
  console.log('Shutting down...');
  server.close(async () => {
    await mongoose.connection.close();
    process.exit(0);
  });
}

// Render sends SIGTERM before it replaces or stops the instance.
// Ctrl+C in the terminal sends SIGINT, so you can watch shutDown run on your computer.
process.on('SIGTERM', shutDown);
process.on('SIGINT', shutDown);
