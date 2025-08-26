# Elegant Diagram Generator

An elegant, modern web application for creating and iterating on various types of diagrams using a simple text-based syntax.

![Diagram App](https://via.placeholder.com/800x450.png?text=Elegant+Diagram+Generator)

## 🌟 Features

- **Multiple Diagram Types**:
  - Flow Diagrams: Visualize processes, workflows, and decision paths
  - Sequence Diagrams: Illustrate interactions between components over time
  - Class Diagrams: Model object-oriented system structures and relationships

- **Elegant Visual Design**:
  - Clean, modern interface with carefully selected color schemes
  - Refined line styles with optimal thickness for better readability
  - Smooth transitions and subtle animations that enhance understanding

- **Iteration & Version Control**:
  - Track and save multiple iterations of your diagrams
  - Add notes to document changes between versions
  - Compare different iterations side-by-side
  - Persistent storage using browser local storage

- **User Experience**:
  - Live preview updates as you type
  - Dark mode support for comfortable viewing in all environments
  - Responsive layout that adapts to different screen sizes
  - Export diagrams as high-quality SVG files

## 💻 Getting Started

### Prerequisites
- Node.js (v12.0.0 or higher)
- Modern web browser (Chrome, Firefox, Safari, or Edge)

### Installation & Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/diagram-app.git
   ```

2. Navigate to the project directory:
   ```bash
   cd diagram-app
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the server:
   ```bash
   npm start
   ```
   
   For development with auto-reload:
   ```bash
   npm run dev
   ```

5. Open your browser and visit:
   ```
   http://localhost:3001
   ```

## 📝 Diagram Syntax Guide

### Flow Diagram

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

### Sequence Diagram

```
participant User
participant System
participant Database

User -> System: Login request
activate System
System -> Database: Validate credentials
Database --> System: Return result
System --> User: Authentication response
deactivate System

note over User: Authentication complete
```

### Class Diagram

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

Person -> Address: has
```

## 🚀 Key Features In Detail

### Intelligent Diagram Rendering
- Automatically calculates optimal layout and spacing
- Smart node positioning to minimize edge crossing
- Elegant arrow designs that clearly indicate flow direction

### Iteration System
1. Create your initial diagram
2. Click the "Iterate" button to save the current version
3. Make changes to your diagram
4. Click "Iterate" again to save a new version
5. Navigate between iterations using Previous/Next buttons

### Visual Refinements
- Carefully tuned line thicknesses for better readability
- Consistent color schemes that aid in diagram comprehension
- Proper spacing and alignment of diagram elements

## 🛠️ Technical Implementation

- **Frontend**: HTML5, CSS3, JavaScript
- **Rendering**: Dynamic SVG generation with precise control over visual elements
- **Server**: Node.js with Express
- **Storage**: Browser LocalStorage for saving iterations
- **Responsive Design**: CSS Grid and Flexbox

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📊 Future Enhancements

- Cloud storage for diagrams
- Collaborative editing
- Additional diagram types (ER diagrams, network diagrams)
- Custom styling and theming options
- One-click export to various documentation formats

---

Made with ❤️ for visual thinkers and diagram enthusiasts
