// Client-side action for static export using Web3Forms
export async function sendJobApplication(formData: FormData) {
  const apiKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

  if (!apiKey) {
    console.error('Web3Forms API key is missing.');
    return { 
      success: false, 
      error: 'Form submission is not configured. Please add your Web3Forms access key.' 
    };
  }

  // Add the access key and subject to the FormData
  formData.append('access_key', apiKey);
  formData.append('subject', `New Job Application: ${formData.get('role')} from ${formData.get('name')}`);

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData // Web3Forms accepts FormData directly, including files!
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
