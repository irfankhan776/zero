
export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    // This endpoint '/.netlify/functions/chat' is automatically created by Netlify.
    const response = await fetch('/.netlify/functions/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Serverless function error:", errorData);
      throw new Error(`The server returned an error: ${response.status}`);
    }

    const data = await response.json();
    return data.reply;
    
  } catch (error) {
    console.error("Error sending message via serverless function:", error);
    return "I seem to be having some trouble connecting to my systems. Please try again in a moment.";
  }
};
