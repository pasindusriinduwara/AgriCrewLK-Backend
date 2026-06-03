import { supabase } from '../config/supabaseClient.js';

// 1. Get All Workers (GET)
export const getAllWorkers = async (req, res) => {
  try {
    const { data: workers, error } = await supabase
      .from('workers')
      .select('*');

    if (error) throw error;

    res.status(200).json({
      status: 'success',
      results: workers.length,
      data: workers
    });
  } catch (error) {
    console.error('Error fetching workers:', error.message);
    res.status(500).json({ status: 'error', message: 'Failed to fetch workers' });
  }
};

export const createWorker = async (req,res) => {
  try{
    const{full_name, nic, contact, address, worker_type} = req.body;

    const {data:newWorker, error} = await supabase
    .from('workers')
    .insert([{full_name, nic, contact, address, worker_type}])
    .select();

    if (error) throw error;

    res.status(201).json({
      status: 'success',
      message: 'Worker registered successfully',
      data: newWorker
    });
  }catch (error){
    console.error('Error creating worker:', error.message);
    res.status(500).json({ status: 'error', message: 'Failed to create worker' });
  }
  
};