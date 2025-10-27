## 🎯 Project Overview

This project implements automated testing for a demo Asana-like application with 6 test cases covering task verification across different projects and columns.

**Demo App:** https://animated-gingersnap-8cf7f2.netlify.app/

## ✨ Key Features

- **Data-Driven Architecture** - Test scenarios defined in JSON
- **Authentication State Reuse** - Login once
- **Page Object Model** - Clean separation of concerns
- **TypeScript** - Full type safety and IntelliSense support
- **Scalable** - Add new test cases by editing JSON, no code changes needed

## 📋 Test Cases

1. ✅ Verify "Implement user authentication" in Web Application → To Do
2. ✅ Verify "Fix navigation bug" in Web Application → To Do  
3. ✅ Verify "Design system updates" in Web Application → In Progress
4. ✅ Verify "Push notification system" in Mobile Application → To Do
5. ✅ Verify "Offline mode" in Mobile Application → In Progress
6. ✅ Verify "App icon design" in Mobile Application → Done

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/oceanminded28/loop-technical.git
cd loop-technical

# Install dependencies
pnpm install

# Install Playwright browsers
pnpm exec playwright install
```

## 🧪 Running Tests

```bash
# Run all tests
pnpm test

# Run with visible browser
pnpm test:headed

# Run in UI mode (interactive)
pnpm test:ui

# Run in debug mode
pnpm test:debug

# View test report
pnpm report
```

## 🏗️ Architecture

### Data-Driven Testing

Test scenarios are defined in `tests/data/asanaTestData.json`:

```json
{
  "login": {
    "email": "admin",
    "password": "password123",
    "url": "https://animated-gingersnap-8cf7f2.netlify.app/"
  },
  "testCases": [
    {
      "name": "Test Case 1",
      "project": "Web Application",
      "task": "Implement user authentication",
      "column": "To Do",
      "tags": ["Feature", "High Priority"]
    }
  ]
}
```

### Authentication State Reuse

1. **Setup Phase** - `auth.setup.ts` logs in once and saves session
2. **Test Phase** - All tests load saved session

### Page Object Model

Encapsulates page interactions for better maintainability:

- `LoginPage` - Handles authentication
- `DashboardPage` - Handles project navigation and task verification

## 🔧 Configuration

### Adding New Test Cases

Simply add to `tests/data/asanaTestData.json`:

```json
{
  "name": "Test Case 7: New test",
  "project": "Web Application",
  "task": "New task name",
  "column": "To Do",
  "tags": ["Feature"]
}
```

No code changes required!

### Running Specific Browsers

```bash
# Chromium only
pnpm exec playwright test --project=chromium

# Firefox only  
pnpm exec playwright test --project=firefox

# WebKit only
pnpm exec playwright test --project=webkit
```

## 📊 Test Execution Performance

- **Without auth reuse:** ~45-60 seconds (6 logins)
- **With auth reuse:** ~12-20 seconds (1 login)
- **Improvement:** 50-70% faster ⚡


## This is a technical assessment project.

**Author:** Jana Levesque  
**Project:** Technical Assessment - Data-Driven Playwright Test Suite
