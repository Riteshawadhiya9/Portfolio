export function greetingAnswer(question) {
  const value = question.trim().toLowerCase().replace(/[!,.?।]+$/u, '').trim()
  if (/^(?:नमस्ते|नमस्कार|शुभ प्रभात|शुभ संध्या)$/u.test(value)) {
    return 'नमस्ते! मैं रितेश का AI असिस्टेंट हूँ। आप उनके प्रोजेक्ट, तकनीकी कौशल, शिक्षा, प्रमाणपत्र, अनुभव या संपर्क के बारे में पूछ सकते हैं।'
  }
  if (/^(?:namaste|namaskar|pranam|kaise ho|hi ji|hello ji|hey ji)$/i.test(value)) {
    return 'Namaste! Main Ritesh ka AI assistant hoon. Aap unke projects, technical skills, education, certifications, experience ya contact details ke baare mein pooch sakte hain.'
  }
  if (/^(?:hi|hello|hey|good morning|good afternoon|good evening)$/i.test(value)) {
    return 'Hi! I’m Ritesh’s AI assistant. You can ask me about Ritesh’s projects, technical skills, education, certifications, experience or contact details.'
  }
  return null
}
