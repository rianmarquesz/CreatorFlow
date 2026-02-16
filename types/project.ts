export interface ProjectRequestBody {
  topic: string;
  niche: string;
  style: string;
  duration: string;
}

export interface ProjectResponse {
  id: string;
  topic: string;
  niche: string;
  style: string;
  duration: string;
  title: string;
  script: string;
  description: string;
  tags: string[];
  status: string;
  created_at?: string;
  updated_at?: string;
}

export interface AIResponse {
  title: string;
  script: {
    intro: string;
    mainSections: Array<{
      title: string;
      content: string;
    }>;
    conclusion: string;
  };
  description: string;
  tags: string[];
}

export interface ApiError {
  error: string;
}
