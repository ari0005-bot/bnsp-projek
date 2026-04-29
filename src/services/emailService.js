import emailjs from '@emailjs/browser';


const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';


emailjs.init(EMAILJS_PUBLIC_KEY);

export const sendRegistrationEmail = async (userData) => {
  try {
    const templateParams = {
      to_name: userData.name,
      to_email: userData.email,
      user_role: userData.role,
      registration_date: new Date().toLocaleDateString('id-ID'),
      from_name: 'ActivistHub Team',
      reply_to: 'noreply@activisthub.com'
    };

    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams
    );

    console.log('Email sent successfully:', response);
    return { success: true, message: 'Email notifikasi berhasil dikirim' };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, message: 'Gagal mengirim email notifikasi' };
  }
};

export const sendEventRegistrationEmail = async (userData, eventData) => {
  try {
    const templateParams = {
      to_name: userData.name,
      to_email: userData.email,
      event_title: eventData.title,
      event_date: eventData.date,
      event_location: eventData.location,
      registration_date: new Date().toLocaleDateString('id-ID'),
      from_name: 'ActivistHub Team',
      reply_to: 'noreply@activisthub.com'
    };

    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      'EVENT_REGISTRATION_TEMPLATE_ID',
      templateParams
    );

    console.log('Event registration email sent successfully:', response);
    return { success: true, message: 'Email notifikasi event berhasil dikirim' };
  } catch (error) {
    console.error('Error sending event registration email:', error);
    return { success: false, message: 'Gagal mengirim email notifikasi event' };
  }
};

export const sendPasswordResetEmail = async (userData, resetLink) => {
  try {
    const templateParams = {
      to_name: userData.name,
      to_email: userData.email,
      reset_link: resetLink,
      expiry_time: '24 jam',
      from_name: 'ActivistHub Team',
      reply_to: 'noreply@activisthub.com'
    };

    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      'PASSWORD_RESET_TEMPLATE_ID',
      templateParams
    );

    console.log('Password reset email sent successfully:', response);
    return { success: true, message: 'Email reset password berhasil dikirim' };
  } catch (error) {
    console.error('Error sending password reset email:', error);
    return { success: false, message: 'Gagal mengirim email reset password' };
  }
};

export default {
  sendRegistrationEmail,
  sendEventRegistrationEmail,
  sendPasswordResetEmail
};
