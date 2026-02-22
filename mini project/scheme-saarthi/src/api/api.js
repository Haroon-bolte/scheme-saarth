const API_BASE_URL = 'http://127.0.0.1:8000/api/v1';

/**
 * Sends a query to the Scheme Saarthi backend API.
 * 
 * @param {string} queryText - The user's input text or generated query
 * @param {string} queryType - "general" | "eligibility" | "rejection" | "documents"
 * @param {Array} contextDocuments - Array of document objects/strings
 * @returns {Promise<Object>} The structured response from the API
 */
export const fetchSchemeData = async (queryText, queryType = "general", contextDocuments = []) => {
  try {
    const response = await fetch(`${API_BASE_URL}/chat/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query_text: queryText,
        query_type: queryType,
        context_documents: contextDocuments
      })
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error communicating with Scheme Saarthi API:", error);
    throw error;
  }
};
