/**
 * Enhanced Diagram Effects
 * Provides sophisticated visual effects for diagram rendering
 */

// Create and append additional gradient and filter definitions to SVG
function enhanceSvgDefs(svg) {
  const defsId = 'enhancedDiagramDefs';
  
  // Only add if not already present
  if (svg.querySelector(`#${defsId}`)) return;
  
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  defs.setAttribute('id', defsId);
  
  // Create sophisticated gradients and filters
  defs.innerHTML = `
    <!-- Enhanced Node Gradients -->
    <linearGradient id="startGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#a7ffeb"/>
      <stop offset="100%" stop-color="#00bfa5"/>
    </linearGradient>
    
    <linearGradient id="endGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#a7ffeb"/>
      <stop offset="100%" stop-color="#00bfa5"/>
    </linearGradient>
    
    <linearGradient id="decisionGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e1bee7"/>
      <stop offset="100%" stop-color="#8e24aa"/>
    </linearGradient>
    
    <linearGradient id="processGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff9c4"/>
      <stop offset="100%" stop-color="#fbc02d"/>
    </linearGradient>
    
    <linearGradient id="inputGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#bbdefb"/>
      <stop offset="100%" stop-color="#1e88e5"/>
    </linearGradient>
    
    <linearGradient id="errorGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffcdd2"/>
      <stop offset="100%" stop-color="#e53935"/>
    </linearGradient>
    
    <!-- PlantUML-like Sequence Diagram Gradients -->
    <linearGradient id="actorGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffecb3"/>
      <stop offset="100%" stop-color="#ffa000"/>
    </linearGradient>
    
    <linearGradient id="participantGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e3f2fd"/>
      <stop offset="100%" stop-color="#42a5f5"/>
    </linearGradient>
    
    <linearGradient id="activationGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f5f5f5"/>
      <stop offset="100%" stop-color="#e0e0e0"/>
    </linearGradient>
    
    <linearGradient id="noteGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff9c4"/>
      <stop offset="100%" stop-color="#fff176"/>
    </linearGradient>
    
    <linearGradient id="loopGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f3e5f5" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#e1bee7" stop-opacity="0.5"/>
    </linearGradient>
    
    <linearGradient id="altGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e8f5e9" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#c8e6c9" stop-opacity="0.5"/>
    </linearGradient>
    
    <!-- PlantUML-like Class Diagram Gradients -->
    <linearGradient id="classGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e3f2fd"/>
      <stop offset="100%" stop-color="#90caf9"/>
    </linearGradient>
    
    <linearGradient id="interfaceGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f3e5f5"/>
      <stop offset="100%" stop-color="#ce93d8"/>
    </linearGradient>
    
    <linearGradient id="abstractGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e8f5e9"/>
      <stop offset="100%" stop-color="#a5d6a7"/>
    </linearGradient>
    
    <linearGradient id="enumGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fffde7"/>
      <stop offset="100%" stop-color="#fff59d"/>
    </linearGradient>
    
    <!-- Enhanced Node Shadows -->
    <filter id="dropShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
      <feOffset dx="0" dy="2" result="offsetblur"/>
      <feComponentTransfer>
        <feFuncA type="linear" slope="0.2"/>
      </feComponentTransfer>
      <feMerge> 
        <feMergeNode/>
        <feMergeNode in="SourceGraphic"/> 
      </feMerge>
    </filter>
    
    <!-- Text Effects -->
    <filter id="textGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="1" result="blur"/>
      <feComponentTransfer in="blur" result="glow">
        <feFuncA type="linear" slope="2" intercept="-0.2"/>
      </feComponentTransfer>
      <feMerge>
        <feMergeNode in="glow"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
    
    <!-- Orthogonal Path Markers -->
    <marker id="squareMarker" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
      <rect x="0" y="0" width="8" height="8" fill="#4a90e2" />
    </marker>
    
    <marker id="orthogonalArrow" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
      <path d="M0,0 L0,10 L9,5 Z" fill="#4a90e2"/>
    </marker>
    
    <!-- Sequence Diagram Markers -->
    <marker id="sequenceArrow" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
      <path d="M0,0 L10,5 L0,10" fill="none" stroke="#4a90e2" stroke-width="1.5"/>
    </marker>
    
    <marker id="sequenceOpenArrow" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
      <path d="M0,0 L10,5 L0,10" fill="none" stroke="#4a90e2" stroke-width="1.5"/>
    </marker>
    
    <marker id="sequenceDashedArrow" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
      <path d="M0,0 L10,5 L0,10" fill="none" stroke="#4a90e2" stroke-width="1.5"/>
    </marker>
    
    <!-- Class Diagram Relationship Markers -->
    <marker id="inheritance" markerWidth="10" markerHeight="10" refX="0" refY="5" orient="auto">
      <path d="M0,0 L0,10 L10,5 Z" fill="white" stroke="#555" stroke-width="1.5"/>
    </marker>
    
    <marker id="composition" markerWidth="10" markerHeight="10" refX="10" refY="5" orient="auto">
      <path d="M10,5 L5,0 L0,5 L5,10 Z" fill="#555"/>
    </marker>
    
    <marker id="aggregation" markerWidth="10" markerHeight="10" refX="10" refY="5" orient="auto">
      <path d="M10,5 L5,0 L0,5 L5,10 Z" fill="white" stroke="#555" stroke-width="1.5"/>
    </marker>
    
    <marker id="association" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
      <path d="M0,0 L10,5 L0,10" fill="none" stroke="#555" stroke-width="1.5"/>
    </marker>
    
    <!-- Path Animations -->
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
    
    <!-- Enhanced path effects -->
    <filter id="flowPathGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur"/>
      <feFlood flood-color="#4a90e2" flood-opacity="0.3" result="coloredBlur"/>
      <feComposite in="coloredBlur" in2="blur" operator="in" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
    
    <filter id="errorPathGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur"/>
      <feFlood flood-color="#e74c3c" flood-opacity="0.3" result="coloredBlur"/>
      <feComposite in="coloredBlur" in2="blur" operator="in" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
    
    <filter id="retryPathGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur"/>
      <feFlood flood-color="#e67e22" flood-opacity="0.3" result="coloredBlur"/>
      <feComposite in="coloredBlur" in2="blur" operator="in" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  `;
  
  svg.appendChild(defs);
// ...existing code...

// Add subtle animations to diagram elements
function animateDiagram(svg) {
  // Animate nodes with subtle pulse effect
  const nodes = svg.querySelectorAll('rect:not(.activation-box), ellipse, polygon');
  nodes.forEach(node => {
    const animation = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
    animation.setAttribute('attributeName', 'opacity');
    animation.setAttribute('values', '1;0.9;1');
    animation.setAttribute('dur', '3s');
    animation.setAttribute('repeatCount', 'indefinite');
    node.appendChild(animation);
  });
  
  // Animate edges with enhanced flow effect (for directed graphs)
  const paths = svg.querySelectorAll('path');
  paths.forEach((path, index) => {
    if (path.hasAttribute('marker-end')) {
      try {
        // Only apply animation to the colored path, not the white halo
        if (!path.classList.contains('flow-path')) return;
        
        // Get path data and detect type
        const pathData = path.getAttribute('d') || '';
        const hasCurves = pathData.includes('Q') || pathData.includes('C');
        const hasMultipleSegments = pathData.split('L').length > 2 || pathData.split('M').length > 2;
        
        // Get path length for animation
        const length = path.getTotalLength ? path.getTotalLength() : 500;
        if (!length || typeof length !== 'number') {
          console.log("Path length not available, skipping animation");
          return;
        }
        
        // Set initial state for animation
        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = length;
        
        // Determine path type from marker for custom handling
        const markerHref = path.getAttribute('marker-end') || '';
        const isRetry = markerHref.includes('arrowOrange');
        const isError = markerHref.includes('arrowRed');
        
        // Calculate staggered delay based on path index and type
        const baseDelay = 200;
        const staggerDelay = Math.min(index * 60, 300);
        
        // Choose animation duration based on path type and complexity
        let duration = '1.2s';
        if (isRetry) {
          duration = '1.6s'; // Slower for retry paths
        } else if (hasMultipleSegments) {
          duration = '1.4s'; // Slightly slower for complex paths
        } else if (hasCurves) {
          duration = '1.5s'; // Curved paths need more time
        }
        
        // Create drawing animation
        const animation = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
        animation.setAttribute('attributeName', 'stroke-dashoffset');
        animation.setAttribute('from', length);
        animation.setAttribute('to', '0');
        animation.setAttribute('dur', duration);
        animation.setAttribute('begin', 'indefinite');
        animation.setAttribute('fill', 'freeze');
        animation.setAttribute('calcMode', 'spline');
        animation.setAttribute('keySplines', '0.42 0 0.58 1'); // Ease-in-out bezier
        
        // Add subtle width pulsing for retry and error paths
        if (isRetry || isError) {
          const pulseAnimation = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
          pulseAnimation.setAttribute('attributeName', 'stroke-width');
          pulseAnimation.setAttribute('values', '2.5;3.5;2.5');
          pulseAnimation.setAttribute('dur', '3s');
          pulseAnimation.setAttribute('begin', 'indefinite');
          pulseAnimation.setAttribute('repeatCount', 'indefinite');
          path.appendChild(pulseAnimation);
          
          // Start pulse after path drawing completes
          setTimeout(() => {
            try {
              pulseAnimation.beginElement();
            } catch (e) {
              console.error("Pulse animation error:", e);
            }
          }, baseDelay + staggerDelay + parseFloat(duration) * 1000);
        }
        
        path.appendChild(animation);
        
        // Play animation with staggered delay
        setTimeout(() => {
          try {
            animation.beginElement();
            
            // Fallback if animation fails
            setTimeout(() => {
              path.style.strokeDasharray = 'none';
              path.style.strokeDashoffset = '0';
            }, parseFloat(duration) * 1000 + 100);
          } catch (e) {
            console.error("Animation error:", e);
            path.style.strokeDasharray = 'none';
            path.style.strokeDashoffset = '0';
          }
        }, baseDelay + staggerDelay);
      } catch (e) {
        console.error("Path animation setup error:", e);
        // Ensure the path is visible even if animation setup fails
        path.style.strokeDasharray = 'none';
        path.style.strokeDashoffset = '0';
      }
    }
  });
}
}

// Create a theme toggle button - disabled as we're using the header toggle instead
function createThemeToggle() {
  // Function disabled - using the header toggle button instead
  return;
}

// Toggle between light and dark themes
function toggleTheme() {
  const body = document.body;
  const isDark = body.classList.toggle('dark-theme');
  
  const button = document.querySelector('.theme-toggle');
  if (button) {
    button.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
  }
  
  // Update diagram colors based on theme
  updateDiagramTheme(isDark);
}

// Update diagram colors when theme changes
function updateDiagramTheme(isDark) {
  const svg = document.getElementById('canvas');
  if (!svg) return;
  
  if (isDark) {
    svg.style.backgroundColor = '#2d2d2d';
    svg.style.border = '1px solid #444';
  } else {
    svg.style.backgroundColor = 'white';
    svg.style.border = '1px solid #e0e0e0';
  }
}

// Examples for each diagram type
const diagramExamples = {
  flow: `node start "Start"
node input "Get User Input"
node process "Process Data" 
node decision "Valid Input?"
node error "Show Error"
node save "Save Result"
node end "End"

edge start input
edge input process
edge process decision
edge decision save "Yes"
edge decision error "No"
edge error input
edge save end`,

  sequence: `participant User as "User"
participant Browser
participant API
participant Database

User -> Browser: Enter credentials
Browser -> API: POST /login
API -> Database: Query user
Database --> API: Return user data
API -> API: Validate password
API --> Browser: Return JWT token
Browser --> User: Show dashboard
Browser -> API: GET /data
API -> Database: Fetch data
Database --> API: Return results
API --> Browser: JSON response
Browser --> User: Display data

note right of API: Secure authentication
note over Browser, API: Uses HTTPS

alt Invalid credentials
  API --> Browser: 401 Unauthorized
  Browser --> User: Show error
else Server error
  API --> Browser: 500 Error
  Browser --> User: Show error message
end`,

  class: `class Person {
  -name: String
  -age: int
  +getName(): String
  +setName(name: String): void
  +getAge(): int
  +setAge(age: int): void
}

class Employee extends Person {
  -id: String
  -department: Department
  +getId(): String
  +setId(id: String): void
  +getDepartment(): Department
  +setDepartment(dept: Department): void
}

class Department {
  -name: String
  -employees: Employee[]
  +getName(): String
  +getEmployees(): Employee[]
  +addEmployee(employee: Employee): void
}

class Company {
  -name: String
  -departments: Department[]
  +getName(): String
  +getDepartments(): Department[]
  +addDepartment(dept: Department): void
}

Person <|-- Employee
Department o-- Employee
Company *-- Department`
};

// Create an "Examples" dropdown in the toolbar
function createExamplesDropdown() {
  // Check if it already exists
  if (document.querySelector('.examples-dropdown')) return;
  
  // Create dropdown container
  const container = document.createElement('div');
  container.classList.add('examples-dropdown');
  
  // Create label
  const label = document.createElement('label');
  label.textContent = 'Load Example: ';
  container.appendChild(label);
  
  // Create select element
  const select = document.createElement('select');
  
  // Add placeholder option
  const placeholder = document.createElement('option');
  placeholder.textContent = 'Select an example...';
  placeholder.value = '';
  select.appendChild(placeholder);
  
  // Add options for each diagram type
  Object.keys(diagramExamples).forEach(type => {
    const option = document.createElement('option');
    option.value = type;
    option.textContent = type.charAt(0).toUpperCase() + type.slice(1) + ' Diagram';
    select.appendChild(option);
  });
  
  // Add change event handler
  select.addEventListener('change', function() {
    const value = this.value;
    if (value && diagramExamples[value]) {
      const textArea = document.getElementById('code');
      if (textArea) {
        textArea.value = diagramExamples[value];
        
        // Trigger the diagram rendering
        const drawButton = document.querySelector('button');
        if (drawButton && drawButton.onclick) {
          drawButton.onclick.call(drawButton);
        }
      }
      
      // Reset the dropdown
      this.value = '';
    }
  });
  
  container.appendChild(select);
  
  // Add to toolbar
  const toolbar = document.querySelector('.toolbar');
  if (toolbar) {
    toolbar.appendChild(container);
  } else {
    // If no toolbar exists, create one
    const newToolbar = document.createElement('div');
    newToolbar.classList.add('toolbar');
    newToolbar.appendChild(container);
    
    // Add before the textarea
    const textArea = document.getElementById('code');
    if (textArea && textArea.parentNode) {
      textArea.parentNode.insertBefore(newToolbar, textArea);
    } else {
      document.body.appendChild(newToolbar);
    }
  }
}

// Add CSS for the examples dropdown
function addExamplesStyles() {
  const styleId = 'enhanced-diagram-styles';
  
  // Only add if not already present
  if (document.getElementById(styleId)) return;
  
  const style = document.createElement('style');
  style.id = styleId;
  style.textContent = `
    .toolbar {
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      gap: 15px;
    }
    
    .examples-dropdown {
      display: flex;
      align-items: center;
      gap: 5px;
    }
    
    .examples-dropdown select {
      padding: 5px 10px;
      border-radius: 4px;
      border: 1px solid #ccc;
      background-color: white;
      font-size: 14px;
      min-width: 200px;
    }
    
    .theme-toggle {
      padding: 5px 10px;
      border-radius: 4px;
      border: 1px solid #ccc;
      background-color: white;
      font-size: 14px;
      cursor: pointer;
    }
    
    .dark-theme {
      background-color: #2d2d2d;
      color: #f0f0f0;
    }
    
    .dark-theme textarea {
      background-color: #333;
      color: #f0f0f0;
      border-color: #555;
    }
    
    .dark-theme .theme-toggle {
      background-color: #444;
      color: #f0f0f0;
      border-color: #666;
    }
    
    .dark-theme .examples-dropdown select {
      background-color: #444;
      color: #f0f0f0;
      border-color: #666;
    }
  `;
  
  document.head.appendChild(style);
}

// Apply PlantUML-like styling to the rendered diagram based on type
function applyPlantUMLStyling(svg) {
  const textArea = document.getElementById('code');
  if (!textArea) return;
  
  const code = textArea.value;
  
  // Detect diagram type
  if (code.includes('participant') || code.includes('->')) {
    // Sequence diagram styling
    applySequenceDiagramStyling(svg);
  } else if (code.includes('class ') || code.includes(' extends ') || code.includes(' implements ')) {
    // Class diagram styling - already handled in parser.js
    // Just apply some general enhancements
    enhanceClassDiagramStyling(svg);
  }
}

// Apply PlantUML-like styling to sequence diagrams
function applySequenceDiagramStyling(svg) {
  // Enhance participant boxes
  const participantRects = svg.querySelectorAll('g[id^="participant"] rect');
  participantRects.forEach(rect => {
    rect.setAttribute('rx', '4');
    rect.setAttribute('ry', '4');
    rect.setAttribute('fill', 'url(#participantGradient)');
    rect.setAttribute('filter', 'url(#dropShadow)');
  });
  
  // Enhance actor boxes (if any)
  const actorRects = svg.querySelectorAll('g[id^="actor"] rect');
  actorRects.forEach(rect => {
    rect.setAttribute('rx', '4');
    rect.setAttribute('ry', '4');
    rect.setAttribute('fill', 'url(#actorGradient)');
    rect.setAttribute('filter', 'url(#dropShadow)');
  });
  
  // Enhance message arrows
  const messageLines = svg.querySelectorAll('g[id^="message"] line, g[id^="message"] path');
  messageLines.forEach(line => {
    if (line.getAttribute('stroke-dasharray')) {
      // Dashed response line
      line.setAttribute('marker-end', 'url(#sequenceDashedArrow)');
    } else {
      // Regular message line
      line.setAttribute('marker-end', 'url(#sequenceArrow)');
    }
    line.setAttribute('stroke', '#4a90e2');
    line.setAttribute('stroke-width', '1.5');
  });
  
  // Enhance activation boxes
  const activationBoxes = svg.querySelectorAll('rect.activation-box');
  activationBoxes.forEach(box => {
    box.setAttribute('fill', 'url(#activationGradient)');
    box.setAttribute('stroke', '#bdbdbd');
    box.setAttribute('stroke-width', '1');
    box.setAttribute('rx', '2');
    box.setAttribute('ry', '2');
  });
  
  // Enhance note boxes
  const noteBoxes = svg.querySelectorAll('g[id^="note"] rect');
  noteBoxes.forEach(box => {
    box.setAttribute('fill', 'url(#noteGradient)');
    box.setAttribute('stroke', '#ffa000');
    box.setAttribute('stroke-width', '1');
    box.setAttribute('rx', '4');
    box.setAttribute('ry', '4');
    box.setAttribute('filter', 'url(#dropShadow)');
  });
  
  // Enhance group/alt/loop boxes
  const groupBoxes = svg.querySelectorAll('g[id^="group"] rect, g[id^="alt"] rect, g[id^="loop"] rect');
  groupBoxes.forEach(box => {
    box.setAttribute('fill', 'url(#altGradient)');
    box.setAttribute('stroke', '#a5d6a7');
    box.setAttribute('stroke-width', '1');
    box.setAttribute('rx', '4');
    box.setAttribute('ry', '4');
    box.setAttribute('opacity', '0.8');
  });
}

// Apply additional styling enhancements to class diagrams
function enhanceClassDiagramStyling(svg) {
  // Additional styling can be added here if needed
  // Most of the class diagram styling is handled in parser.js
}

// Apply enhanced path effects based on marker type
function enhancePathEffects(svg) {
  const paths = svg.querySelectorAll('path[marker-end]');
  
  paths.forEach(path => {
    const marker = path.getAttribute('marker-end') || '';
    const pathData = path.getAttribute('d') || '';
    
    // Check for path types
    const hasCurves = pathData.includes('Q') || pathData.includes('C');
    const isComplex = pathData.split('L').length > 2 || hasCurves;
    
    // Apply different glow filters based on path type
    if (marker.includes('arrowOrange')) {
      // Retry paths get orange glow
      path.setAttribute('filter', 'url(#retryPathGlow)');
    } else if (marker.includes('arrowRed')) {
      // Error paths get red glow
      path.setAttribute('filter', 'url(#errorPathGlow)');
    } else if (marker.includes('arrow')) {
      // Standard paths get blue glow
      path.setAttribute('filter', 'url(#flowPathGlow)');
    }
    
    // Add subtle styling adjustments for different path types
    if (hasCurves) {
      // Curved paths (bezier or quadratic curves)
      path.setAttribute('stroke-linecap', 'round');
      path.setAttribute('stroke-linejoin', 'round');
    }
    
    // Don't use dash patterns as they don't work well with smooth animations
    // This ensures smooth path drawing animations
    path.classList.add('animated');
  });
}

// Initialize enhanced diagram features
function initEnhancedDiagram() {
  const svg = document.getElementById('canvas');
  if (!svg) return;
  
  enhanceSvgDefs(svg);
  createThemeToggle();
  createExamplesDropdown();
  addExamplesStyles();
  
  // Set up event handlers
  const drawButton = document.getElementById('drawButton');
  if (drawButton) {
    const originalOnClick = drawButton.onclick;
    drawButton.onclick = function() {
      // Call original draw function
      if (originalOnClick) originalOnClick.call(this);
      
      // Apply enhanced effects
      setTimeout(() => {
        try {
          applyPlantUMLStyling(svg);
          enhancePathEffects(svg);
          animateDiagram(svg);
        } catch (err) {
          console.error("Error applying enhanced styling:", err);
          // Make sure we don't block the UI due to errors
          document.getElementById('loadingIndicator').style.display = 'none';
        }
      }, 100);
    };
  }
}
  
  // Tooltip logic
  function createDiagramTooltip() {
    let tooltip = document.getElementById('diagramTooltip');
    if (!tooltip) {
      tooltip = document.createElement('div');
      tooltip.id = 'diagramTooltip';
      tooltip.className = 'tooltip';
      document.body.appendChild(tooltip);
    }
    return tooltip;
  }

  function showDiagramTooltip(content, x, y) {
    const tooltip = createDiagramTooltip();
    tooltip.innerHTML = content;
    tooltip.style.left = `${x + 12}px`;
    tooltip.style.top = `${y + 12}px`;
    tooltip.classList.add('visible');
  }

  function hideDiagramTooltip() {
    const tooltip = document.getElementById('diagramTooltip');
    if (tooltip) tooltip.classList.remove('visible');
  }

  // Add hover/tooltip events to nodes and edges
  function addDiagramHoverEvents(svg) {
    // Remove previous listeners by cloning
    function replaceWithClone(el) {
      const clone = el.cloneNode(true);
      el.parentNode.replaceChild(clone, el);
      return clone;
    }
    // Nodes (rect, ellipse, polygon)
    svg.querySelectorAll('rect, ellipse, polygon').forEach(node => {
      const orig = node;
      const el = replaceWithClone(orig);
      el.addEventListener('mouseenter', e => {
        el.classList.add('highlight-node');
        let label = '';
        // Try to get label from next sibling text element
        const text = el.parentNode.querySelector('text');
        if (text) label = text.textContent;
        showDiagramTooltip(label || 'Node', e.clientX, e.clientY);
      });
      el.addEventListener('mousemove', e => {
        const tooltip = document.getElementById('diagramTooltip');
        if (tooltip && tooltip.classList.contains('visible')) {
          tooltip.style.left = `${e.clientX + 12}px`;
          tooltip.style.top = `${e.clientY + 12}px`;
        }
      });
      el.addEventListener('mouseleave', () => {
        el.classList.remove('highlight-node');
        hideDiagramTooltip();
      });
    });
    // Edges (paths with marker-end)
    svg.querySelectorAll('path[marker-end]').forEach(path => {
      const orig = path;
      const el = replaceWithClone(orig);
      el.addEventListener('mouseenter', e => {
        el.classList.add('highlight-edge');
        // Try to get label from sibling text
        let label = '';
        const next = el.nextElementSibling;
        if (next && next.tagName === 'text') label = next.textContent;
        showDiagramTooltip(label || 'Edge', e.clientX, e.clientY);
      });
      el.addEventListener('mousemove', e => {
        const tooltip = document.getElementById('diagramTooltip');
        if (tooltip && tooltip.classList.contains('visible')) {
          tooltip.style.left = `${e.clientX + 12}px`;
          tooltip.style.top = `${e.clientY + 12}px`;
        }
      });
      el.addEventListener('mouseleave', () => {
        el.classList.remove('highlight-edge');
        hideDiagramTooltip();
      });
    });
  }

  // Patch: Enhance diagram after drawing
  function enhanceDiagramInteractivity(svg) {
    addDiagramHoverEvents(svg);
  }

  window.addEventListener('DOMContentLoaded', () => {
    console.log("Initializing enhanced diagram features");
    window.animateDiagram = animateDiagram;  // Make animateDiagram globally accessible
    window.diagramExamples = diagramExamples; // Make examples globally accessible
    // Patch: also expose enhanceDiagramInteractivity
    window.enhanceDiagramInteractivity = enhanceDiagramInteractivity;
    initEnhancedDiagram();
  });

// Initialize when DOM is loaded
window.addEventListener('DOMContentLoaded', () => {
  console.log("Initializing enhanced diagram features");
  window.animateDiagram = animateDiagram;  // Make animateDiagram globally accessible
  window.diagramExamples = diagramExamples; // Make examples globally accessible
  initEnhancedDiagram();
});
