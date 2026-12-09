// TODO STEP 2a: import mongoose
// shutDown in Step 2c closes the database connection through mongoose. Type under this comment:
//
//   import mongoose from 'mongoose';
//
// Check: npm run dev restarts with no error in Terminal 1.
import { app } from './app.js';
import { connectDb } from './db.js';

let port = 4000;
if (process.env.PORT) {
  port = process.env.PORT;
}

// Connect to the database before taking requests.
await connectDb();

// TODO STEP 2b: keep the server in a variable
// app.listen returns the server. Keep it, so shutDown can close it later.
// Replace the app.listen line below with:
//
//   // Keep the server in a variable, so shutDown can close it later.
//   const server = app.listen(port, (error) => {
//
// Check: Terminal 1 still prints "Campus Events API running at http://localhost:4000".
app.listen(port, (error) => {
  if (error) {
    throw error;
  }
  console.log('Campus Events API running at http://localhost:' + port);
});

// TODO STEP 2c: write shutDown
// Stops taking new requests. Once the ones in progress finish, closes the database connection and exits.
// Type under this comment:
//
//   function shutDown() {
//     console.log('Shutting down...');
//     server.close(async () => {
//       await mongoose.connection.close();
//       process.exit(0);
//     });
//   }
//
// Check: npm run dev restarts with no error. Nothing calls shutDown yet: Step 2d does.

// TODO STEP 2d: run shutDown on SIGTERM and SIGINT
// Render sends SIGTERM before it replaces or stops the instance.
// Ctrl+C in the terminal sends SIGINT, so you can watch shutDown run on your computer.
// Type under this comment:
//
//   process.on('SIGTERM', shutDown);
//   process.on('SIGINT', shutDown);
//
// Check: press Ctrl+C in Terminal 1. It prints "Shutting down..." and the prompt comes back within a few seconds.
// Then start it again with npm run dev.
