export enum QuestionType {
  TEXT = 'text',
  EMAIL = 'email',
  TEXTAREA = 'textarea',
  CHOICE = 'choice',
}

export interface Question {
  id: string;
  section: string;
  text: string | ((answers: Answers) => string);
  type: QuestionType;
  placeholder?: string;
  options?: string[];
  optional?: boolean;
}

export type Answers = {
  [key: string]: string;
};

export interface Diagnosis {
  summary: string;
  htmlReport: string; // This will be the full HTML content for the email
}
