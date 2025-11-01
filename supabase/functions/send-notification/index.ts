import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

serve(async (req) => {
  console.log('=== FUNCTION STARTED ===');
  
  try {
    const body = await req.json();
    console.log('Received body:', JSON.stringify(body, null, 2));
    
    const { record, type, table } = body;
    
    console.log('Processing:', { type, table, record });

    // Only process INSERT events on Carh_Submissions
    if (type === 'INSERT' && table === 'Carh_Submissions') {
      console.log('Sending email for:', record.card_name, record.card_code);
      
      // Parse image_urls from JSON string to array
      let imageUrls: string[] = [];
      if (record.image_urls) {
        try {
          imageUrls = JSON.parse(record.image_urls);
        } catch (e) {
          console.log('Failed to parse image_urls:', record.image_urls);
        }
      }
      
      // Build image links HTML
      let imagesHtml = '';
      if (imageUrls.length > 0) {
        imagesHtml = `
          <h3>📸 Uploaded Images (${imageUrls.length})</h3>
          <div style="margin: 15px 0;">
            ${imageUrls.map((url: string, index: number) => 
              `<div style="margin: 10px 0; padding: 10px; background: #f5f5f5; border-radius: 5px;">
                <strong>Image ${index + 1}:</strong> 
                <a href="${url}" target="_blank" style="color: #007bff; text-decoration: none;">View Image</a>
               </div>`
            ).join('')}
          </div>
        `;
      } else {
        imagesHtml = '<p>No images uploaded</p>';
      }
      
      // Send email with submission details
      const { data, error } = await resend.emails.send({
        from: 'Gift Card System <onboarding@resend.dev>',
        to: ['lindaolise300@gmail.com'],
        subject: `New Gift Card Submission - ${record.card_name}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">
              🎁 New Gift Card Submission
            </h2>
            
            <div style="background: #f9f9f9; padding: 15px; border-radius: 5px; margin: 15px 0;">
              <p><strong>🃏 Card Type:</strong> ${record.card_name}</p>
              <p><strong>🔢 Card Code:</strong> ${record.card_code}</p>
              <p><strong>📅 Submitted:</strong> ${new Date(record.created_at).toLocaleString()}</p>
              <p><strong>📊 Status:</strong> ${record.status}</p>
            </div>

            ${imagesHtml}

            <div style="margin-top: 20px; padding-top: 10px; border-top: 1px solid #ddd; font-size: 12px; color: #666;">
              <p><strong>Submission ID:</strong> ${record.id}</p>
            </div>
          </div>
        `
      });

      if (error) {
        console.error('Resend error:', error);
        throw error;
      }

      console.log('Email sent successfully:', data);
      
      return new Response(JSON.stringify({ success: true, emailId: data.id }), {
        headers: { "Content-Type": "application/json" },
      });
    }

    console.log('Not an INSERT event on Carh_Submissions');
    return new Response(JSON.stringify({ success: true, message: 'Not an INSERT event' }), {
      headers: { "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error('Function error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
});