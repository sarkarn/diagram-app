# Elegant Drawer: Code Documentation

## Overview

Elegant Drawer is a browser-based diagramming tool that renders different types of diagrams (flow, sequence, and class) from text-based definitions. The application uses HTML, CSS, and JavaScript to parse text input and convert it into SVG-based diagrams.

## Project Structure

```
elegant-drawer/
│
├── public/
│   ├── diagram-effects.js  - Animation and interactive effects
│   ├── diagram-styles.css  - Styling for UI and diagram elements
│   ├── index.html         - Main application UI
│   └── parser.js          - Core diagram parsing and rendering logic
│
├── server.js              - Simple server for hosting the application
└── package.json           - Project dependencies and configuration
```

## Core Components

### 1. Parser Module (`parser.js`)

The heart of the application is the parser module which includes:

#### Main Entry Points

- `window.draw()`: The primary function triggered when a diagram needs to be rendered.
- Diagram-specific drawing functions:
  - `drawFlow(input, svg, group)`: Renders flow diagrams
  - `drawSequence(input, svg, group)`: Renders sequence diagrams
  - `drawClass(input, svg, group)`: Renders class diagrams

#### Flow Diagram Rendering (`drawFlow`)

This function handles flow diagram generation through several phases:

1. **Parsing Phase**:
   - Processes text input line by line to identify nodes and edges
   - Extracts node information: ID, label, and infers type from content
   - Identifies edge connections and their labels

2. **Layout Algorithm**:
   - Uses a level-based layout (modified BFS algorithm)
   - Assigns nodes to levels based on their position in the flow
   - Calculates optimal x,y coordinates for each node
   - Handles special cases like decision branches and retry loops

3. **Rendering Phase**:
   - Creates SVG definitions for gradients, markers, and filters
   - Renders nodes with type-specific shapes and styling
   - Draws connection paths with appropriate styling and markers
   - Places labels with background elements for better readability
   - Adds data attributes for interactivity/selection

**Node Type Detection:**
```javascript
// Determine node type from label or id
let type = 'process'; // default type

if (id.toLowerCase().includes('start') || label.toLowerCase().includes('start')) {
  type = 'start';
} else if (id.toLowerCase().includes('end') || label.toLowerCase().includes('end')) {
  type = 'end';
} else if (label.includes('?') || id.toLowerCase().includes('check') || id.toLowerCase().includes('decision')) {
  type = 'decision';
} else if (id.toLowerCase().includes('input') || label.toLowerCase().includes('input') || 
          label.toLowerCase().includes('get') || label.toLowerCase().includes('read')) {
  type = 'input';
} else if (id.toLowerCase().includes('error') || label.toLowerCase().includes('error') || 
          label.toLowerCase().includes('fail') || label.toLowerCase().includes('exception')) {
  type = 'error';
} else if (id.toLowerCase().includes('db') || label.toLowerCase().includes('database')) {
  type = 'database';
} else if (id.toLowerCase().includes('sub') || label.toLowerCase().includes('subroutine')) {
  type = 'subroutine';
}
```

**Special Edge Handling:**
```javascript
// Special handling for retry edges
if (isRetry) {
  // Visio-style rectangular connector for retry loops
  const startX = p1.x + nodeWidth; // Start from the right side of the source node
  const startY = p1.y + nodeHeight / 2;
  const endX = p2.x + nodeWidth; // End at the right side of the target node
  const endY = p2.y + nodeHeight / 2;
  const offset = 40; // How far the connector extends to the right

  path = `M ${startX},${startY} L ${startX + offset},${startY} L ${startX + offset},${endY} L ${endX},${endY}`;
}
```

**Label Positioning:**
```javascript
// Add an offset for better readability, especially for decision branches
if (fromNodeType === 'decision') {
  if (label.toLowerCase().startsWith('n')) {
    lx += 20; // Move "No" label further right
  } else {
    lx -= 20; // Move "Yes" label further left
  }
  ly -= 15; // Move both labels up a bit
} else if (isRetry) {
  // Position the "retry" label on top of the rectangular connector
  const startX = p1.x + nodeWidth;
  const endX = p2.x + nodeWidth;
  const offset = 40;
  lx = (startX + startX + offset) / 2 + 10; // Moved right by 10px
  ly = p1.y + nodeHeight / 2 - 35; // Moved up by 20px
}
```

#### Sequence Diagram Rendering (`drawSequence`)

Renders sequence diagrams with actors, messages, activations, and notes:

1. **Parsing Phase**:
   - Processes text input to identify actors, messages, and notes
   - Supports different message types (sync/async, solid/dashed)

2. **Rendering Phase**:
   - Creates actor boxes at top and bottom
   - Draws lifelines (vertical dashed lines)
   - Renders message arrows with proper styling
   - Creates activation boxes to show object activity
   - Adds notes with styled appearance

#### Class Diagram Rendering (`drawClass`)

Renders UML class diagrams with proper compartments and relationships:

1. **Parsing Phase**:
   - Processes text input to identify classes, attributes, and methods
   - Detects relationships (inheritance, association, etc.)

2. **Rendering Phase**:
   - Creates class boxes with compartments
   - Renders attributes and methods with proper visibility
   - Draws relationships with appropriate markers

### 2. Styling (`diagram-styles.css`)

Contains styling for both the UI layout and diagram elements:

- Split-pane layout with editor and diagram views
- Styling for diagram elements (nodes, edges, labels)
- Hover effects for better interactivity
- Responsive adjustments

### 3. Effects (`diagram-effects.js`)

Adds interactive animations and effects to diagrams, including:

- Hover effects for nodes and edges
- Selection highlighting
- Potential animation effects for diagram elements

### 4. HTML Interface (`index.html`)

Provides the user interface with:

- Text input area for diagram definition
- Diagram type selector
- Render button
- SVG container for diagram output

## Flow Diagram Syntax

The flow diagram syntax is designed to be simple yet expressive:

### Node Definition
```
node <id> "<label>"
```
Examples:
```
node start "Start"
node validateInput "Input Valid?"
node processData "Process Data"
```

### Edge Definition
```
edge <from-id> <to-id> ["<label>"]
```
Examples:
```
edge start getUserInput
edge validateInput processData "Yes"
edge showError getUserInput "Retry"
```

### Node Types

The system automatically determines node types based on naming patterns:

- **Start/End Nodes**: Contain "start" or "end" in id or label
- **Decision Nodes**: Contain "?" in label or "check"/"decision" in id
- **Input Nodes**: Contain "input", "get", or "read" in id or label
- **Error Nodes**: Contain "error", "fail", or "exception" in id or label
- **Database Nodes**: Contain "db" or "database" in id or label
- **Subroutine Nodes**: Contain "sub" or "subroutine" in id or label
- **Process Nodes**: Default type for other nodes

## Key Technical Features

### SVG Generation

The application dynamically generates SVG elements for all diagram components:

- SVG elements are created as strings and added to the DOM
- Uses SVG paths for connections with various styles
- Leverages SVG filters and gradients for enhanced visual effects

### Layout Algorithm

The flow diagram uses a sophisticated layout algorithm:

1. **Level Assignment**:
   - Uses a modified Bellman-Ford algorithm to assign levels to nodes
   - Handles cycles and disconnected components gracefully

2. **Node Positioning**:
   - Places nodes at optimal positions within their levels
   - Attempts to align child nodes with parents where possible
   - Maintains proper spacing and overall balance

### Edge Routing

Different edge routing strategies are used:

- **Forward Edges**: Smooth cubic Bezier curves
- **Backward Edges**: Specially designed curves
- **Same-Level Edges**: Quadratic curves
- **Decision Node Edges**: Special handling for "Yes"/"No" branches
- **Retry Loops**: Visio-style rectangular connectors

### Data Attributes

All diagram elements include data attributes for integration and interactivity:

- `data-node-id`, `data-node-type`, `data-line` for nodes
- `data-edge-from`, `data-edge-to`, `data-edge-label` for edges
- These enable selection synchronization with the text editor

## Usage Examples

### Basic Flow Diagram

```
node start "Start"
node process "Process Data"
node decision "Check Result?"
node end "End"

edge start process
edge process decision
edge decision end "Yes"
edge decision process "No"
```

### Flow Diagram with Special Nodes

```
node start "Start"
node getUserInput "Get User Input"
node validateInput "Input Valid?"
node processData "Process Data"
node logDatabase "Log to Database"
node callSubroutine "Call Subroutine"
node end "End"

edge start getUserInput
edge getUserInput validateInput
edge validateInput processData "Yes"
edge validateInput getUserInput "No"
edge processData logDatabase
edge logDatabase callSubroutine
edge callSubroutine end
```

## Future Enhancements

The system is designed for extensibility with several potential enhancements:

1. **Interactive Editing**: Using the data attributes to enable direct manipulation
2. **Two-way Synchronization**: Between diagram and code
3. **Additional Diagram Types**: Activity diagrams, ER diagrams, etc.
4. **Export Options**: PNG, PDF, or SVG downloads
5. **Collaboration Features**: Real-time sharing and editing

## Conclusion

Elegant Drawer provides a powerful yet simple way to create professional diagrams from text definitions. Its architecture separates concerns between parsing, layout, and rendering, making it maintainable and extensible. The enhanced visual styling and specialized handling for different diagram elements creates professional results comparable to dedicated diagramming tools.
