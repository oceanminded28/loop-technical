import * as fs from 'fs';
import * as path from 'path';
import { TestData, TestScenario } from '../data/types';

export class DataLoader {
  private data: TestData;

  constructor(dataFilePath: string) {
    const fullPath = path.resolve(dataFilePath);
    const rawData = fs.readFileSync(fullPath, 'utf-8');
    this.data = JSON.parse(rawData);
  }

  getAllScenarios(): TestScenario[] {
    return this.data.scenarios.filter(scenario => scenario.enabled !== false);
  }

  getScenarioById(id: string): TestScenario | undefined {
    return this.data.scenarios.find(scenario => scenario.id === id);
  }

  getScenariosByTag(tag: string): TestScenario[] {
    // Future enhancement: add tags to scenarios
    return this.data.scenarios;
  }
}