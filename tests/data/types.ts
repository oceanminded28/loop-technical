export interface LoginCredentials {
  email: string;
  password: string;
  url: string;
}

export interface TestCase {
  name: string;
  project: string;
  task: string;
  column: string;
  tags: string[];
}

export interface TestData {
  login: LoginCredentials;
  testCases: TestCase[];
}