# Sample Issues List

This document describes some existing issues and improvement suggestions in the project. These issues have not been assigned to any milestones or priorities.

## Bug Reports

### #1 Priority and Due Date Selectors Disabled in Task Form
**Description**: In the "Advanced Details" section of the task creation form, the priority dropdown and due date input are currently disabled and unusable. The UI exists but the functionality is not implemented.

### #2 User Settings Page Does Not Exist
**Description**: The "Settings" button in the user profile menu does nothing when clicked. A settings page needs to be created or the functionality needs to be implemented.

### #3 Logout Functionality Not Implemented
**Description**: When clicking the "Logout" button, it only logs to the console with no actual logout logic. Authentication service integration is needed.

### #4 Tags Feature Not Integrated into Main App
**Description**: The `TagsInput` component has been created but is not used in the main application. The task type definition includes a `tags` field, but tags cannot be added or displayed in the UI.

## Feature Requests

### #5 Add Task Search Functionality
**Description**: When there are many tasks, users need to be able to search for tasks. It is suggested to add a search box that supports searching by title, description, or tags.

### #6 Implement Task Statistics Panel
**Description**: The `Statistics` component has been created but is not rendered in the application. It needs to be integrated into the main interface, and the accuracy of statistical calculations needs to be verified.

### #7 Add Task Sorting Functionality
**Description**: The current task list is displayed in creation time order. It is suggested to add sorting options by priority, due date, completion status, etc.

### #8 Implement Task Drag-and-Drop Sorting
**Description**: Allow users to reorder tasks by dragging, providing a more flexible way to organize tasks.

## Refactoring Suggestions

### #9 Migrate Local Storage to API
**Description**: Currently using `localStorage` for data storage. Real backend API integration needs to be implemented, replacing the mock implementation in `src/utils/api.ts`.

### #10 Use useTasks Hook
**Description**: `src/hooks/useTasks.ts` has been created but is not used in the application. It is suggested to refactor `App.tsx` to use this Hook in preparation for future API integration.

### #11 Unified Error Handling
**Description**: The application lacks a unified error handling mechanism. It is suggested to add error boundary components and global error handling.

### #12 Improve Responsive Design
**Description**: The current UI experience on mobile devices may not be ideal. Mobile layout and interactions need to be optimized.

## Technical Debt

### #13 Add Unit Tests
**Description**: The project currently has no test coverage. It is suggested to add unit tests for core components and utility functions.

### #14 Improve Type Definitions
**Description**: Some places use `any` types or type definitions are not strict enough. TypeScript type definitions need to be improved.

### #15 Optimize Build Configuration
**Description**: Check if the Vite configuration needs production environment optimizations such as code splitting, resource compression, etc.

