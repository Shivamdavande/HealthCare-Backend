// Placeholder for Brevo email integration

const sendEmail = async (to, subject, htmlContent) => {
  console.log(`[EMAIL MOCK] Sending email to: ${to}`);
  console.log(`[EMAIL MOCK] Subject: ${subject}`);
  // In production, use axios or Brevo SDK with process.env.BREVO_API_KEY
  // Example: 
  // await axios.post('https://api.brevo.com/v3/smtp/email', {
  //   sender: { name: process.env.BREVO_SENDER_NAME, email: process.env.BREVO_SENDER_EMAIL },
  //   to: [{ email: to }],
  //   subject,
  //   htmlContent
  // }, { headers: { 'api-key': process.env.BREVO_API_KEY } });
  
  return true;
};

module.exports = {
  sendEmail
};
