import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  console.log('✅ Function started');
  
  try {
    console.log('Method:', req.method);
    
    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method not allowed - use POST' });
    }

    const { record } = req.body;
    console.log('Received record:', record);

    // Simple response without email for now
    res.status(200).json({ 
      success: true, 
      message: 'Function working!',
      record: record 
    });
    
  } catch (error) {
    console.error('❌ Function error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: error.message 
    });
  }
}