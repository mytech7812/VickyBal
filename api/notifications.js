import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  console.log('✅ Notification function started');
  
  try {
    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method not allowed - use POST' });
    }

    const { record } = req.body;
    console.log('Received submission record:', record);

    // Send email notification
    const { data, error } = await resend.emails.send({
      from: 'Gift Card System <onboarding@resend.dev>',
      to: ['your-email@example.com'], // Replace with your actual email
      subject: `New Gift Card Submission - ${record.card_name}`,
      html: `
        <h2>New Gift Card Submission</h2>
        <p><strong>Card Type:</strong> ${record.card_name}</p>
        <p><strong>Card Code:</strong> ${record.card_code}</p>
        <p><strong>Submitted:</strong> ${new Date(record.created_at).toLocaleString()}</p>
        <p><strong>Status:</strong> ${record.status}</p>
        ${record.image_urls?.length ? `<p><strong>Images:</strong> ${record.image_urls.length} uploaded</p>` : ''}
        <hr/>
        <p><small>Submission ID: ${record.id}</small></p>
      `
    });

    if (error) {
      console.error('❌ Email sending failed:', error);
      return res.status(500).json({ error: error.message });
    }

    console.log('✅ Email sent successfully:', data);
    res.status(200).json({ success: true, data });
    
  } catch (error) {
    console.error('❌ Function error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: error.message 
    });
  }
}