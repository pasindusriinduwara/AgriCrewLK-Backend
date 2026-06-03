//src/server.js
import dotenv from 'dotenv';
import app from './app.js';
import { supabase } from './config/supabaseClient.js'; // This connects your database

dotenv.config();

const PORT = process.env.PORT || 5001;

// app.listen is the command that keeps the server awake and listening!
app.listen(PORT, () => {
  console.log(`Server is awake and running on http://localhost:${PORT}`);
});