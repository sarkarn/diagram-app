# Elegant Diagram Drawer

A modern, feature-rich diagram creation tool that allows you to create and iterate on diagrams using a simple text-based syntax.

## Diagram Types

This tool supports three types of diagrams:

### 1. Flow Diagram
Flow diagrams show processes and decision flows.

Example syntax:
```
node start "Start"
node input "Get User Input"
node check "Is input valid?"
node process "Process Data"
node error "Show Error"
node end "End"

edge start input
edge input check
edge check process "yes"
edge check error "no"
edge process end
edge error input "retry"
```

### 2. Sequence Diagram
Sequence diagrams show interactions between objects or participants over time.

Example syntax:
```
participant User
participant System
participant Database

User -> System: Login request
System -> Database: Validate credentials
Database --> System: Return result
System --> User: Authentication response
```

### 3. Class Diagram
Class diagrams show the structure of object-oriented systems.

Example syntax:
```
class Person {
  -name: String
  -age: int
  +getName(): String
  +setName(name: String): void
}

class Student extends Person {
  -studentId: String
  +getStudentId(): String
}
```

## NEW: Iteration Functionality

The application now supports iterative design with version tracking:

1. Create your initial diagram
2. Click the "Iterate" button to save the current version
3. Make changes to your diagram
4. Click "Iterate" again to save a new version

### Iteration Features:

* **Navigation**: Move between different iterations using the Previous/Next buttons
* **Notes**: Add notes for each iteration to track changes
* **Comparison**: Compare different iterations side-by-side
* **Persistence**: Iterations are saved in your browser's local storage

## Running the Application

1. Install dependencies:
```
npm install
```

2. Start the server:
```
npm start
```

3. For development with auto-reload:
```
npm run dev
```

4. Open your browser to http://localhost:3001

## Few Examples

<img width="1783" height="857" alt="image" src="https://github.com/user-attachments/assets/3383d2cd-5a8d-40fd-9ce4-64c605c3733e" />



<img width="1736" height="862" alt="image" src="https://github.com/user-attachments/assets/1de16b0c-929a-4409-bb19-5a8ae65175a4" />



## Tips

* Use dark mode for a more comfortable viewing experience in low-light environments
* Download diagrams as SVG files for high-quality vector graphics
* Add notes to your iterations to remember what changes you made
* Use the comparison view to see how your diagram has evolved
