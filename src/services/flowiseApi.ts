import type { GitHubUser, FlowiseApiResponse } from '../types';

const FLOWISE_ENDPOINT = 'http://localhost:3000/api/v1/prediction/1aeae63e-8b81-4fe4-997d-ad4d10ce1e5c';

export async function submitJobDescription(jobDescription: string): Promise<GitHubUser[]> {
  try {
    const response = await fetch(FLOWISE_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ question: jobDescription }),
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }

    const data: FlowiseApiResponse = await response.json();
    
    if (!data.text) {
      throw new Error('Invalid response format: missing text field');
    }

    try {
      const users: GitHubUser[] = JSON.parse(data.text);
      
      if (!Array.isArray(users)) {
        throw new Error('Invalid response format: text field is not an array');
      }

      return users.filter(user => user && user.login);
    } catch (parseError) {
      console.error('Failed to parse user data:', parseError);
      throw new Error('Failed to parse candidate data from API response');
    }
  } catch (error) {
    console.error('Flowise API error:', error);
    
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Unable to connect to the search service. Please ensure the server is running.');
    }
    
    throw error instanceof Error ? error : new Error('An unexpected error occurred');
  }
}
