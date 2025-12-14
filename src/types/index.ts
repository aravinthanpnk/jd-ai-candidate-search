export interface JobDescriptionFormData {
  jobDescription: string;
}

export interface GitHubUser {
  avatarUrl: string;
  name: string;
  company: string;
  blog: string;
  location: string;
  email: string;
  bio: string;
  twitterUsername: string;
  publicRepos: number;
  publicGists: number | string;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
  login: string;
  url: string;
}

export interface FlowiseApiResponse {
  text: string;
  question: string;
  chatId: string;
  chatMessageId: string;
  executionId: string;
  sessionId: string;
}

export interface SearchState {
  results: GitHubUser[];
  isLoading: boolean;
  error: string | null;
  showForm: boolean;
  originalJobDescription: string;
}
