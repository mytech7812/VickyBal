const { Resend } = require('resend');

const resend = new Resend(process.env.RESEND_API_KEY);

module.exports = async (req, res) => {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { record } = req.body;
    
    console.log('Received submission:', record);

    const { data, error } = await resend.emails.send({
      from: 'Gift Card System <onboarding@resend.dev>',
      to: ['YOUR_EMAIL@gmail.com'], // ← REPLACE WITH YOUR EMAIL
      subject: `New Gift Card Submission - ${record.card_name}`,
      html: `
        <h2>New Gift Card Submission Received</h2>
        <p><strong>Card Type:</strong> ${record.card_name}</p>
        <p><strong>Card Code:</strong> ${record.card_code}</p>
        <p><strong>Submitted:</strong> ${new Date(record.created_at).toLocaleString()}</p>
        <p><strong>Status:</strong> ${record.status}</p>
        <br/>
        <p>Check Supabase dashboard for uploaded images.</p>
        <hr/>
        <p><small>Submission ID: ${record.id}</small></p>
      `
    });

    if (error) {
      console.error('Resend error:', error);
      return res.status(500).json({ error: error.message });
    }

    console.log('Email sent successfully:', data);
    res.status(200).json({ success: true, data });
    
  } catch (error) {
    console.error('Function error:', error);
    res.status(500).json({ error: error.message });
  }
};