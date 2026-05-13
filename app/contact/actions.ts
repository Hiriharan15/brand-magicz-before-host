// Client-side action for static export using Web3Forms
export async function sendContactEmail(formData: any) {
  const apiKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
  
  if (!apiKey) {
    console.error('Web3Forms API key is missing.');
    return { 
      success: false, 
      error: 'Form submission is not configured. Please add your Web3Forms access key.' 
    };
  }

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: apiKey,
        subject: `New Contact Inquiry: ${formData.subject || 'Brand Magicz'}`,
        from_name: formData.name,
        email: formData.email,
        message: `Name: ${formData.name}\nBusiness Name: ${formData.businessName || 'N/A'}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`
      }),
    });

    const result = await response.json();
    
    if (response.status === 200) {
      return { success: true };
    } else {
      return { success: false, error: result.message || 'Submission failed.' };
    }
  } catch (err) {
    return { success: false, error: 'Network error. Please try again later.' };
  }
}
