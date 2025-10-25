export interface TestScenario {
  id: string;
  description: string;
  enabled?: boolean;
  project: string;
  task: TaskDetails;
}

export interface TaskDetails {
  name: string;
  column: string;
  tags: string[];
}

export interface TestData {
  credentials: {
    email: string;
    password: string;
  };
  baseUrl: string;
  scenarios: TestScenario[];
}