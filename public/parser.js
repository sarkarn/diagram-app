console.log("parser.js loaded");

// Make draw function globally accessible
window.draw = function() {
  console.log("Draw function called");
  try {
    const type = document.getElementById('diagramType').value;
    const input = document.getElementById('input').value;
    const svg = document.getElementById('canvas');
    // Always get a fresh reference to the group in case it was replaced
    const group = document.getElementById('diagramGroup');
    
    console.log("Drawing diagram of type:", type);
    console.log("Input text:", input);
    console.log("SVG element:", svg);
    console.log("Group element:", group);
    
    // Clear previous diagram
    if (group) {
      group.innerHTML = '';
    } else {
      console.error("diagramGroup element not found!");
      return;
    }

  // Only add <defs> if not already present
  if (!svg.querySelector('defs#diagramDefs')) {
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    defs.setAttribute('id', 'diagramDefs');
    defs.innerHTML = `
      <linearGradient id="gradRect" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e0f7fa"/>
        <stop offset="100%" stop-color="#b2ebf2"/>
      </linearGradient>
      <linearGradient id="gradDiamond" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fffde7"/>
        <stop offset="100%" stop-color="#ffe082"/>
      </linearGradient>
      <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#888" flood-opacity="0.3"/>
      </filter>
      <filter id="textShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="1" stdDeviation="1" flood-color="#000" flood-opacity="0.6"/>
      </filter>
      <marker id="arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <path d="M0,0 L8,3 L0,6 Z" fill="#1976D2" stroke="black" stroke-width="0.2"/>
      </marker>
      <marker id="arrowGreen" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <path d="M0,0 L8,3 L0,6 Z" fill="#1976D2" stroke="black" stroke-width="0.2"/>
      </marker>
      <marker id="arrowBlue" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <path d="M0,0 L8,3 L0,6 Z" fill="#1976D2" stroke="black" stroke-width="0.2"/>
      </marker>
      <marker id="arrowPurple" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <path d="M0,0 L8,3 L0,6 Z" fill="#1976D2" stroke="black" stroke-width="0.2"/>
      </marker>
      <marker id="arrowYellow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <path d="M0,0 L8,3 L0,6 Z" fill="#1976D2" stroke="black" stroke-width="0.2"/>
      </marker>
      <marker id="arrowRed" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <path d="M0,0 L8,3 L0,6 Z" fill="#1976D2" stroke="black" stroke-width="0.2"/>
      </marker>
      <marker id="arrowOrange" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <path d="M0,0 L8,3 L0,6 Z" fill="#1976D2" stroke="black" stroke-width="0.2"/>
      </marker>
    `;
    svg.insertBefore(defs, svg.firstChild);
  }

  console.log("Branching based on diagram type:", type);
  if (type === 'flow') {
    console.log("Drawing flow diagram");
    drawFlow(input, svg, group);
  } else if (type === 'sequence') {
    console.log("Drawing sequence diagram");
    drawSequence(input, svg, group);
  } else if (type === 'class') {
    console.log("Drawing class diagram");
    drawClass(input, svg, group);
  } else if (type === 'usecase') {
    console.log("Drawing use case diagram");
    drawUseCase(input, svg, group);
  } else if (type === 'mindmap') {
    console.log("Drawing mind map");
    drawMindMap(input, svg, group);
  } else {
    console.error("Unknown diagram type:", type);
  }
  
  // Update animation state
  if (window.animateDiagram) {
    console.log("Calling animation function");
    try {
      window.animateDiagram(svg);
    } catch (e) {
      console.error("Error in animation:", e);
    }
  } else {
    console.log("No animation function found");
  }
  
  } catch (error) {
    console.error("Error in draw function:", error);
    throw error; // Re-throw to allow callers to handle
  }
}

// FLOW DIAGRAM
function drawFlow(input, svg, group) {
  const defs = svg.querySelector('defs#diagramDefs');
  // --- Mermaid-like layout ---
  const lines = input.trim().split('\n');
  const nodes = {};
  const edges = [];
  const incoming = {};
  const outgoing = {};
  // Parse nodes and edges with better type detection
  lines.forEach((line, idx) => {
    if (line.startsWith('node')) {
      const match = line.match(/^node (\w+) "(.*)"$/);
      if (!match) return;
      
      const [, id, label] = match;
      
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
      
  // record source line for mapping back to editor
  nodes[id] = { label, id, type, line: idx + 1 };
      incoming[id] = incoming[id] || [];
      outgoing[id] = outgoing[id] || [];
    } else if (line.startsWith('edge')) {
      // Handle 'edge from to ["label"]' syntax
      const edgeMatch = line.match(/^edge\s+(\w+)\s+(\w+)(?:\s+"([^"]*)")?$/);
      if (edgeMatch) {
        const [, from, to, label] = edgeMatch;
        // record edge with source line
        edges.push({ from, to, label, line: idx + 1 });
        incoming[to] = incoming[to] || [];
        incoming[to].push(from);
        outgoing[from] = outgoing[from] || [];
        outgoing[from].push(to);
      }
    } else if (line.includes('->')) {
      // Handle 'from -> to [label]' syntax
      const arrowMatch = line.match(/(\w+)\s*->\s*(\w+)(?:\s*\[(.*)\])?/);
      if (arrowMatch) {
        const [, from, to, label] = arrowMatch;
        edges.push({ from, to, label, line: idx + 1 });
        incoming[to] = incoming[to] || [];
        incoming[to].push(from);
        outgoing[from] = outgoing[from] || [];
        outgoing[from].push(to);
      }
    }
  });

  // Assign levels (depths) to nodes (BFS from roots)
  const levels = {};
  let roots = Object.keys(nodes).filter(id => (incoming[id]||[]).length === 0);
  const visited = new Set();
  let maxLevel = 0;
  
  // If no roots were found (e.g., a circular graph), pick any node as root
  if (roots.length === 0 && Object.keys(nodes).length > 0) {
    roots = [Object.keys(nodes)[0]];
    console.log("No root nodes found, using first node as root:", roots[0]);
  }
  
  // Bellman-Ford-like: propagate minimum levels until stable
  Object.keys(nodes).forEach(id => { levels[id] = Infinity; });
  roots.forEach(id => { levels[id] = 0; });
  
  let changed = true;
  while (changed) {
    changed = false;
    Object.keys(nodes).forEach(id => {
      // Skip nodes that haven't been assigned a valid level yet
      if (levels[id] === Infinity) return;
      
      (outgoing[id]||[]).forEach(child => {
        if (levels[child] > levels[id] + 1) {
          levels[child] = levels[id] + 1;
          changed = true;
        }
      });
    });
  }
  
  // Handle disconnected nodes or cycles by assigning them a default level
  Object.keys(nodes).forEach(id => {
    if (levels[id] === Infinity) {
      console.log("Node with no assigned level found:", id);
      levels[id] = 0; // Assign a default level
    }
  });
  
  maxLevel = Math.max(0, ...Object.values(levels).filter(l => l < Infinity));

  // Group nodes by level
  const nodesByLevel = Array.from({length: maxLevel+1}, () => []);
  Object.entries(levels).forEach(([id, level]) => {
    nodesByLevel[level].push(id);
  });

  // Improve layout algorithm for better flow diagrams
  const nodePos = {};
  const nodeWidth = 120, nodeHeight = 50;
  const hSpacing = 160, vSpacing = 100;
  
  // Analyze node relationships for better layout decisions
  const childCount = {};
  const parentCount = {};
  Object.keys(nodes).forEach(id => {
    childCount[id] = (outgoing[id] || []).length;
    parentCount[id] = (incoming[id] || []).length;
  });
  
  // First pass: Improved horizontal positioning with balance and parent-child alignment
  const levelWidths = [];
  const nodeOrder = Array(maxLevel + 1).fill(0).map(() => []);
  
  // Sort nodes within each level by:
  // 1. Start/end nodes special positions (start at beginning, end at end)
  // 2. Nodes with single parents try to align with parent
  // 3. Nodes with multiple parents center between parents
  nodesByLevel.forEach((ids, level) => {
    // First, pre-sort by node type and connectivity
    const sortedIds = [...ids].sort((a, b) => {
      // Start nodes first, end nodes last
      if (a.toLowerCase().includes('start')) return -1;
      if (b.toLowerCase().includes('start')) return 1;
      if (a.toLowerCase().includes('end')) return 1;
      if (b.toLowerCase().includes('end')) return -1;
      
      // Sort by number of parents (ascending)
      return (incoming[a] || []).length - (incoming[b] || []).length;
    });
    
    nodeOrder[level] = sortedIds;
    levelWidths[level] = sortedIds.length * nodeWidth + (sortedIds.length - 1) * hSpacing;
  });
  
  // Second pass: Assign positions with improved alignment
  const maxLevelWidth = Math.max(...levelWidths, 0);
  const diagramWidth = maxLevelWidth + nodeWidth * 2; // Add padding
  
  nodeOrder.forEach((ids, level) => {
    // Center this level within the maximum width
    let startX = (diagramWidth - levelWidths[level]) / 2;
    
    ids.forEach((id, index) => {
      // Calculate target position based on parent nodes
      let targetX = startX + index * (nodeWidth + hSpacing);
      
      // For nodes with a single parent, try to align with parent if possible
      if (level > 0 && (incoming[id] || []).length === 1) {
        const parentId = incoming[id][0];
        if (nodePos[parentId]) {
          // Get parent position
          const parentX = nodePos[parentId].x;
          // Move toward parent position if not too far
          const maxShift = hSpacing / 2; // Limit how far we shift
          const shift = Math.min(Math.abs(parentX - targetX), maxShift) * (parentX > targetX ? 1 : -1);
          targetX += shift;
        }
      }
      
      nodePos[id] = {
        x: targetX,
        y: 50 + level * (nodeHeight + vSpacing)
      };
    });
  });

  // ...edges will be drawn after nodes so arrowheads remain visible

  // Add more gradient definitions for different node types
  if (!svg.querySelector('#startGradient')) {
    const defs = svg.querySelector('defs#diagramDefs');
    defs.innerHTML += `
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
      <linearGradient id="databaseGradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#d1c4e9"/>
        <stop offset="100%" stop-color="#5e35b1"/>
      </linearGradient>
      <linearGradient id="subroutineGradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#c5cae9"/>
        <stop offset="100%" stop-color="#3949ab"/>
      </linearGradient>
      
      <!-- Enhanced Shadow Effects -->
      <filter id="enhancedShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur"/>
        <feOffset in="blur" dx="0" dy="3" result="offsetBlur"/>
        <feFlood flood-color="#000000" flood-opacity="0.15" result="offsetColor"/>
        <feComposite in="offsetColor" in2="offsetBlur" operator="in" result="offsetBlur"/>
        <feMerge> 
          <feMergeNode in="offsetBlur"/>
          <feMergeNode in="SourceGraphic"/> 
        </feMerge>
      </filter>
      
      <!-- Soft Glow Effect -->
      <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur"/>
        <feColorMatrix in="blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="glow"/>
        <feMerge>
          <feMergeNode in="glow"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    `;
  }

  // Draw nodes with better visibility and node type detection
  Object.entries(nodes).forEach(([id, node]) => {
    const {x, y} = nodePos[id];
    const label = node.label;
    
    // Determine node type from label or id
    let nodeType = 'default';
    if (id.toLowerCase().includes('start') || label.toLowerCase().includes('start')) {
      nodeType = 'start';
    } else if (id.toLowerCase().includes('end') || label.toLowerCase().includes('end')) {
      nodeType = 'end';
    } else if (label.includes('?') || id.toLowerCase().includes('check') || id.toLowerCase().includes('decision')) {
      nodeType = 'decision';
    } else if (id.toLowerCase().includes('input') || label.toLowerCase().includes('input') || label.toLowerCase().includes('get')) {
      nodeType = 'input';
    } else if (id.toLowerCase().includes('error') || label.toLowerCase().includes('error') || label.toLowerCase().includes('fail')) {
      nodeType = 'error';
    } else if (id.toLowerCase().includes('db') || label.toLowerCase().includes('database')) {
      nodeType = 'database';
    } else if (id.toLowerCase().includes('sub') || label.toLowerCase().includes('subroutine')) {
      nodeType = 'subroutine';
    } else {
      nodeType = 'process';
    }
    
    // Define visual properties based on node type with improved aesthetics
    const nodeColors = {
      start: "#00bfa5", // Green
      end: "#00bfa5",   // Green
      decision: "#8e24aa", // Purple
      process: "#fbc02d", // Yellow
      input: "#1e88e5",   // Blue
      error: "#e53935",    // Red
      database: "#5e35b1", // Deep Purple
      subroutine: "#3949ab" // Indigo
    };
    const color = nodeColors[nodeType] || "#4a90e2";
    
    // Draw a white highlight border around each node to make it stand out
    const highlightOffset = 3;
    
    if (nodeType === 'decision') {
      // Diamond shape for decision nodes with enhanced styling
      const cx = x + nodeWidth/2;
      const cy = y + nodeHeight/2;
      const w = nodeWidth/1.2, h = nodeHeight/1.2;
      const points = `${cx},${cy-h/2} ${cx+w/2},${cy} ${cx},${cy+h/2} ${cx-w/2},${cy}`;
      
      // Add white highlight behind node (non-interactive)
      group.innerHTML += `<polygon points="${points}" fill="white" stroke="white" stroke-width="7" filter="none"/>`;
      
      // Add actual node with enhanced shadow and data attributes
      group.innerHTML += `<polygon points="${points}" fill="url(#decisionGradient)" stroke="${color}" stroke-width="2.5" filter="url(#enhancedShadow)" data-node-id="${id}" data-node-type="${nodeType}" data-line="${node.line}" class="diagram-node"/>`;
      
      // Add text with better styling (label references node)
      group.innerHTML += `
        <text x="${cx}" y="${cy+6}" 
              font-size="15" font-weight="bold" font-family='Segoe UI, Arial' 
              text-anchor="middle" fill="white" filter="url(#textShadow)" data-label-for="${id}" data-line="${node.line}">
          ${label}
        </text>`;
    } else if (nodeType === 'start' || nodeType === 'end') {
      // Oval shape for start/end nodes with enhanced styling
      const rx = nodeWidth / 2;
      const ry = nodeHeight / 2;
      const cx = x + rx;
      const cy = y + ry;
      
      // Add white highlight behind node
      group.innerHTML += `<ellipse cx="${cx}" cy="${cy}" rx="${rx+2}" ry="${ry+2}" fill="white" stroke="white" stroke-width="7" filter="none"/>`;
      
      // Add actual node with enhanced shadow and data attributes
      group.innerHTML += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${nodeType}Gradient)" stroke="${color}" stroke-width="2.5" filter="url(#enhancedShadow)" data-node-id="${id}" data-node-type="${nodeType}" data-line="${node.line}" class="diagram-node"/>`;
      
      // Add text with better styling
      group.innerHTML += `
        <text x="${cx}" y="${cy+6}" 
              font-size="15" font-weight="bold" font-family='Segoe UI, Arial' 
              text-anchor="middle" fill="white" filter="url(#textShadow)" data-label-for="${id}" data-line="${node.line}">
          ${label}
        </text>`;
    } else if (nodeType === 'database') {
      // Database shape (cylinder)
      const cx = x + nodeWidth/2;
      const cy = y + nodeHeight/2;
      const rx = nodeWidth/2;
      const ry = nodeHeight/4;
      
      group.innerHTML += `
        <ellipse cx="${cx}" cy="${cy - ry/2}" rx="${rx}" ry="${ry}" fill="url(#databaseGradient)" stroke="${color}" stroke-width="2" filter="url(#enhancedShadow)"/>
        <rect x="${x}" y="${cy - ry/2}" width="${nodeWidth}" height="${ry*2}" fill="url(#databaseGradient)" stroke="${color}" stroke-width="2"/>
        <ellipse cx="${cx}" cy="${cy + ry*1.5}" rx="${rx}" ry="${ry}" fill="url(#databaseGradient)" stroke="${color}" stroke-width="2" filter="url(#enhancedShadow)"/>
        <text x="${cx}" y="${cy+6}" font-size="15" font-weight="bold" font-family='Segoe UI, Arial' text-anchor="middle" fill="white" filter="url(#textShadow)" data-label-for="${id}" data-line="${node.line}">
          ${label}
        </text>`;
    } else if (nodeType === 'subroutine') {
      // Subroutine shape (rectangle with double-lined sides)
      const cornerRadius = 15;
      group.innerHTML += `
        <rect x="${x}" y="${y}" width="${nodeWidth}" height="${nodeHeight}" rx="${cornerRadius}" ry="${cornerRadius}" fill="url(#subroutineGradient)" stroke="${color}" stroke-width="2.5" filter="url(#enhancedShadow)"/>
        <line x1="${x+10}" y1="${y}" x2="${x+10}" y2="${y+nodeHeight}" stroke="${color}" stroke-width="2.5"/>
        <line x1="${x+nodeWidth-10}" y1="${y}" x2="${x+nodeWidth-10}" y2="${y+nodeHeight}" stroke="${color}" stroke-width="2.5"/>
        <text x="${x + nodeWidth/2}" y="${y + nodeHeight/2 + 6}" font-size="15" font-weight="bold" font-family='Segoe UI, Arial' text-anchor="middle" fill="white" filter="url(#textShadow)" data-label-for="${id}" data-line="${node.line}">
          ${label}
        </text>`;
    } else {
      // Rounded rectangle for other nodes with enhanced styling
      const cornerRadius = 15;
      
      // Add white highlight behind node
      group.innerHTML += `
        <rect x="${x-highlightOffset}" y="${y-highlightOffset}" 
              width="${nodeWidth+2*highlightOffset}" height="${nodeHeight+2*highlightOffset}" 
              rx="${cornerRadius}" ry="${cornerRadius}" 
              fill="white" stroke="white" stroke-width="4" filter="none"/>`;
      
      // Add actual node with enhanced shadow and data attributes
      group.innerHTML += `
        <rect x="${x}" y="${y}" 
              width="${nodeWidth}" height="${nodeHeight}" 
              rx="${cornerRadius}" ry="${cornerRadius}" 
              fill="url(#${nodeType}Gradient)" stroke="${color}" stroke-width="2.5" 
              filter="url(#enhancedShadow)" data-node-id="${id}" data-node-type="${nodeType}" data-line="${node.line}" class="diagram-node"/>`;
      
      // Add text with better styling
      group.innerHTML += `
        <text x="${x + nodeWidth/2}" y="${y + nodeHeight/2 + 6}" 
              font-size="15" font-weight="bold" font-family='Segoe UI, Arial' 
              text-anchor="middle" fill="white" filter="url(#textShadow)" data-label-for="${id}" data-line="${node.line}">
          ${label}
        </text>`;
    }
  });

  // Draw edges after nodes so arrows render on top
  edges.forEach(({ from, to, label, line: edgeLine }) => {
    const p1 = nodePos[from];
    const p2 = nodePos[to];
    if (!p1 || !p2) return;

    const isRetry = label && label.toLowerCase().includes('retry');
    const fromLevel = levels[from];
    const toLevel = levels[to];
    let path;
    
    // Determine source node type
    let fromType = 'default';
    let fromNodeType = 'process'; // Store the actual node type
    if (from.toLowerCase().includes('start')) {
      fromType = 'start';
      fromNodeType = 'start';
    } else if (from.toLowerCase().includes('end')) {
      fromType = 'end';
      fromNodeType = 'end';
    } else if (from.toLowerCase().includes('check') || from.toLowerCase().includes('decision') || 
               (nodes[from] && nodes[from].label && nodes[from].label.includes('?'))) {
      fromType = 'check';
      fromNodeType = 'decision';
    } else if (from.toLowerCase().includes('input')) {
      fromType = 'input';
      fromNodeType = 'input';
    } else if (from.toLowerCase().includes('error')) {
      fromType = 'error';
      fromNodeType = 'error';
    } else {
      fromType = 'process';
      fromNodeType = 'process';
    }
    
    // Assign different colors to edges based on source node
    const nodeColors = {
      start: "#2ecc71", // Green for start node
      end: "#2ecc71",   // Green for end node
      input: "#3498db", // Blue for input
      check: "#9b59b6", // Purple for check/decision
      process: "#f1c40f", // Yellow for process
      error: "#e74c3c", // Red for error
    };
    
    // Match markers with colors
    const nodeMarkers = {
      start: "url(#arrowGreen)", 
      end: "url(#arrowGreen)",
      input: "url(#arrowBlue)",
      check: "url(#arrowPurple)",
      process: "url(#arrowYellow)",
      error: "url(#arrowRed)",
      default: "url(#arrow)"
    };
    
    // Default color if source node isn't in the predefined map
    let color = nodeColors[fromType] || "#4a90e2";
    let marker = nodeMarkers[fromType] || "url(#arrow)";
    
    if (toLevel > fromLevel) {
      // Forward flow edge (downward direction)
      let startX = p1.x + nodeWidth/2;
      let startY = p1.y + nodeHeight;
      
      // Special handling for decision nodes with yes/no labels
      if (fromNodeType === 'decision' && label) {
        const isYes = label.toLowerCase() === 'yes' || label.toLowerCase() === 'true';
        const isNo = label.toLowerCase() === 'no' || label.toLowerCase() === 'false';
        
        if (isYes) {
          // "Yes" comes from the left side of the diamond
          startX = p1.x;
          startY = p1.y + nodeHeight/2;
        } else if (isNo) {
          // "No" comes from the right side of the diamond
          startX = p1.x + nodeWidth;
          startY = p1.y + nodeHeight/2;
        }
      }
      
      const endX = p2.x + nodeWidth/2;
      const endY = p2.y;
      
      // Use a smooth cubic bezier curve for all forward edges for a more professional look
      const midY = startY + (endY - startY) / 2;
      path = `M ${startX},${startY} C ${startX},${midY} ${endX},${midY} ${endX},${endY}`;
    } else if (toLevel < fromLevel) {
      // Backward flow edge (upward direction)
      color = "#e67e22"; // Orange for backward edges
      marker = "url(#arrowOrange)";
      
      let startX = p1.x + nodeWidth/2;
      let startY = p1.y;
      
      // Special handling for decision nodes with yes/no labels
      if (fromNodeType === 'decision' && label) {
        const isYes = label.toLowerCase() === 'yes' || label.toLowerCase() === 'true';
        const isNo = label.toLowerCase() === 'no' || label.toLowerCase() === 'false';
        
        if (isYes) {
          // "Yes" comes from the left side of the diamond
          startX = p1.x;
          startY = p1.y + nodeHeight/2;
        } else if (isNo) {
          // "No" comes from the right side of the diamond
          startX = p1.x + nodeWidth;
          startY = p1.y + nodeHeight/2;
        }
      }
      
      const endX = p2.x + nodeWidth/2;
      const endY = p2.y + nodeHeight;
      
      // Special handling for retry edges
      const isRetry = label && label.toLowerCase().includes('retry');
      
      if (isRetry) {
        // Visio-style rectangular connector for retry loops
        const startX = p1.x + nodeWidth; // Start from the right side of the source node
        const startY = p1.y + nodeHeight / 2;
        const endX = p2.x + nodeWidth; // End at the right side of the target node
        const endY = p2.y + nodeHeight / 2;
        const offset = 40; // How far the connector extends to the right

        path = `M ${startX},${startY} L ${startX + offset},${startY} L ${startX + offset},${endY} L ${endX},${endY}`;
      } else {
        // Standard back edge with smooth curve
        const xDiff = Math.abs(endX - startX);
        const loopHeight = Math.min(100, (p1.y - p2.y - nodeHeight) * 0.4);
        const midX = (startX + endX) / 2;
        
        // Smoother curve for back edges
        path = `M${startX},${startY}
                C${startX},${startY - loopHeight} ${midX},${startY - loopHeight * 1.5} ${endX},${endY + loopHeight}
                C${endX},${endY + loopHeight * 0.5} ${endX},${endY + 10} ${endX},${endY}`;
      }
    } else {
      // Same level connection (horizontal)
      let startX = p1.x + (p2.x > p1.x ? nodeWidth : 0);
      let startY = p1.y + nodeHeight/2;
      
      // Special handling for decision nodes with yes/no labels
      if (fromNodeType === 'decision' && label) {
        const isYes = label.toLowerCase() === 'yes' || label.toLowerCase() === 'true';
        const isNo = label.toLowerCase() === 'no' || label.toLowerCase() === 'false';
        
        if (isYes) {
          // "Yes" comes from the left side of the diamond
          startX = p1.x;
          startY = p1.y + nodeHeight/2;
        } else if (isNo) {
          // "No" comes from the right side of the diamond
          startX = p1.x + nodeWidth;
          startY = p1.y + nodeHeight/2;
        }
      }
      
      const endX = p2.x + (p2.x > p1.x ? 0 : nodeWidth);
      const endY = p2.y + nodeHeight/2;
      
      // Horizontal direct connection with slight curve
      const controlOffsetY = 20;
      
      path = `M${startX},${startY}
              Q${(startX + endX)/2},${startY + (p2.x > p1.x ? controlOffsetY : -controlOffsetY)} ${endX},${endY}`;
    }
    
    // Force blue color for all paths with proper positioning
    // Adjust path to end slightly before node to ensure arrow is visible at junction
    let adjustedPath = path;
    
  // Draw the background path in light blue (non-interactive)
  group.innerHTML += `<path d="${adjustedPath}" stroke="#90CAF9" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    
  // Draw the main path with bright blue and data attributes for interaction
  group.innerHTML += `<path class="flow-path diagram-edge" d="${adjustedPath}" stroke="#1976D2" stroke-width="0.8" fill="none" marker-end="${marker}" stroke-linecap="round" stroke-linejoin="round" data-edge-from="${from}" data-edge-to="${to}" data-edge-label="${label || ''}" data-line="${edgeLine || ''}"/>`;
    
    if (label) {
      let lx, ly;
      
      // Calculate the midpoint of the curve for label placement
      const startX = p1.x + (fromNodeType === 'decision' ? (label.toLowerCase().startsWith('y') ? 0 : nodeWidth) : nodeWidth/2);
      const startY = p1.y + (fromNodeType === 'decision' ? nodeHeight/2 : nodeHeight);
      const endX = p2.x + nodeWidth/2;
      const endY = p2.y;

      // A simple midpoint for a bezier curve isn't trivial, so we approximate
      lx = (startX + endX) / 2;
      ly = (startY + endY) / 2;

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
      
      // Add elegant label with rounded background
      // Make wider background for retry labels which are typically longer
      const bgWidth = isRetry ? 80 : Math.max(80, label.length * 7); // Reduced retry box size
      const bgHeight = 24;
      
      // Add a more elegant label background with gradient
      if (isRetry) {
        // Gradient background for retry labels
        const uniqueId = `gradient-${Math.random().toString(36).substr(2, 9)}`;
        
        defs.innerHTML += `
          <linearGradient id="${uniqueId}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="${color}" stop-opacity="0.1"/>
            <stop offset="50%" stop-color="${color}" stop-opacity="0.15"/>
            <stop offset="100%" stop-color="${color}" stop-opacity="0.1"/>
          </linearGradient>
        `;
        
    group.innerHTML += `
        <rect x="${lx - bgWidth/2}" y="${ly - bgHeight/2}" 
          width="${bgWidth}" height="${bgHeight}" 
          rx="12" ry="12" 
          fill="url(#${uniqueId})" stroke="${color}" stroke-width="1.5"
          filter="url(#enhancedShadow)" data-label-for-edge-from="${from}" data-label-for-edge-to="${to}" data-line="${edgeLine || ''}"/>`;
      } else {
        // Standard label background
        group.innerHTML += `
          <rect x="${lx - bgWidth/2}" y="${ly - bgHeight/2}" 
                width="${bgWidth}" height="${bgHeight}" 
                rx="12" ry="12" 
                fill="white" opacity="0.95" stroke="${color}" stroke-width="1"
                filter="url(#shadow)"/>`;
      }
      
      // Add the label text with matching color and enhanced styling
      group.innerHTML += `
        <text x="${lx}" y="${ly + 5}" 
              font-size="14" font-weight="bold" fill="${color}" 
              font-family='Segoe UI, Arial' text-anchor="middle">
          ${label}
        </text>`;
    }
  });
}

// SEQUENCE DIAGRAM
function drawSequence(input, svg, group) {
  console.log("drawSequence function called");
  console.log("Input:", input);
  console.log("SVG element:", svg);
  console.log("Group element:", group);
  
  // Add sequence diagram specific gradients and styles if not already present
  if (!svg.querySelector('#actorGradient')) {
    const defs = svg.querySelector('defs#diagramDefs');
    defs.innerHTML += `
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
      <filter id="sequenceShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="1.5" result="blur"/>
        <feOffset in="blur" dx="1" dy="1" result="offsetBlur"/>
        <feFlood flood-color="#000000" flood-opacity="0.2" result="offsetColor"/>
        <feComposite in="offsetColor" in2="offsetBlur" operator="in" result="offsetBlur"/>
        <feMerge> 
          <feMergeNode in="offsetBlur"/>
          <feMergeNode in="SourceGraphic"/> 
        </feMerge>
      </filter>
    `;
  }

  // Parse the input
  const actors = new Set();
  const messages = [];
  const notes = [];
  const activations = [];
  const lines = input.trim().split('\n');
  
  // Set initial Y position and spacing
  let yStart = 80;
  const actorSpacing = 150;
  const messageSpacing = 60;
  let currentY = yStart;
  
  // Parse notes and other syntax
  lines.forEach(line => {
    console.log("Processing line:", line);
    
    if (line.match(/^\s*note\s+(left|right|over)\s+(\w+)\s*:\s*(.*)/i)) {
      // Note syntax: note left/right/over Actor: text
      const [, position, actor, text] = line.match(/^\s*note\s+(left|right|over)\s+(\w+)\s*:\s*(.*)/i);
      console.log("Found note:", position, actor, text);
      actors.add(actor);
      notes.push({ position, actor, text });
    } else if (line.match(/^\s*activate\s+(\w+)/i)) {
      // Activation syntax: activate Actor
      const [, actor] = line.match(/^\s*activate\s+(\w+)/i);
      console.log("Found activation:", actor);
      actors.add(actor);
      activations.push({ type: 'start', actor, y: currentY });
    } else if (line.match(/^\s*deactivate\s+(\w+)/i)) {
      // Deactivation syntax: deactivate Actor
      const [, actor] = line.match(/^\s*deactivate\s+(\w+)/i);
      console.log("Found deactivation:", actor);
      activations.push({ type: 'end', actor, y: currentY });
    } else if (line.match(/^\s*participant\s+(\w+)(?:\s+as\s+"([^"]+)")?/i)) {
      // Participant definition: participant Actor as "Label"
      const match = line.match(/^\s*participant\s+(\w+)(?:\s+as\s+"([^"]+)")?/i);
      const actor = match[1];
      console.log("Found participant:", actor);
      actors.add(actor);
    } else if (line.match(/(\w+)\s*(-?>|-->)\s*(\w+)(?:\s*:\s*(.*))?/)) {
      // Standard message syntax: Actor -> Actor: Message
      // Or dashed line: Actor --> Actor: Message
      const [, from, arrow, to, msg] = line.match(/(\w+)\s*(-?>|-->)\s*(\w+)(?:\s*:\s*(.*))?/);
      const isDashed = arrow.includes('--');
      console.log("Found message:", from, "to", to, "isDashed:", isDashed);
      actors.add(from);
      actors.add(to);
      messages.push({ from, to, msg: msg || '', y: currentY, isDashed });
      currentY += messageSpacing;
    } else if (line.match(/(\w+)\s*(-?>>|-->>)\s*(\w+)(?:\s*:\s*(.*))?/)) {
      // Async message syntax: Actor ->> Actor: Message
      // Or dashed async: Actor -->> Actor: Message
      const [, from, arrow, to, msg] = line.match(/(\w+)\s*(-?>>|-->>)\s*(\w+)(?:\s*:\s*(.*))?/);
      const isDashed = arrow.includes('--');
      console.log("Found async message:", from, "to", to, "isDashed:", isDashed);
      actors.add(from);
      actors.add(to);
      messages.push({ from, to, msg: msg || '', y: currentY, isAsync: true, isDashed });
      currentY += messageSpacing;
    } else if (line.trim()) {
      console.log("Unrecognized line:", line);
    }
  });

  // Set total diagram height based on message count
  const diagramHeight = currentY + 100;

  // Create actor list and positions
  const actorList = Array.from(actors);
  console.log("Actors found:", actorList);
  
  const positions = {};
  actorList.forEach((actor, i) => {
    const x = 100 + i * actorSpacing;
    positions[actor] = x;
  });

  // Draw actors (participants)
  actorList.forEach((actor, i) => {
    const x = positions[actor];
    const actorWidth = 100;
    const actorHeight = 40;
    
    // Actor at the top
    group.innerHTML += `
      <rect x="${x - actorWidth/2}" y="${yStart - 60}" 
            width="${actorWidth}" height="${actorHeight}" 
            rx="5" ry="5" 
            fill="url(#actorGradient)" 
            stroke="#43a047" stroke-width="1.5" 
            filter="url(#sequenceShadow)"/>
      <text x="${x}" y="${yStart - 35}" 
            font-size="14" font-weight="bold" 
            font-family='Segoe UI, Arial' text-anchor="middle" 
            fill="#2e7d32">${actor}</text>
    `;
    
    // Lifeline (dashed vertical line)
    group.innerHTML += `
      <line x1="${x}" y1="${yStart - 20}" 
            x2="${x}" y2="${diagramHeight}" 
            stroke="#90caf9" stroke-width="1" 
            stroke-dasharray="5,3"/>
    `;
    
    // Actor at the bottom
    group.innerHTML += `
      <rect x="${x - actorWidth/2}" y="${diagramHeight}" 
            width="${actorWidth}" height="${actorHeight}" 
            rx="5" ry="5" 
            fill="url(#actorGradient)" 
            stroke="#43a047" stroke-width="1.5" 
            filter="url(#sequenceShadow)"/>
      <text x="${x}" y="${diagramHeight + 25}" 
            font-size="14" font-weight="bold" 
            font-family='Segoe UI, Arial' text-anchor="middle" 
            fill="#2e7d32">${actor}</text>
    `;
  });
  
  // Draw activations (execution boxes)
  const actorActivations = {};
  activations.forEach(activation => {
    const actor = activation.actor;
    const x = positions[actor];
    
    if (activation.type === 'start') {
      if (!actorActivations[actor]) {
        actorActivations[actor] = [];
      }
      actorActivations[actor].push({ startY: activation.y });
    } else if (activation.type === 'end') {
      if (actorActivations[actor] && actorActivations[actor].length > 0) {
        const lastActivation = actorActivations[actor].pop();
        const startY = lastActivation.startY;
        const height = activation.y - startY;
        
        // Draw activation box
        group.innerHTML += `
          <rect x="${x - 5}" y="${startY}" 
                width="10" height="${height}" 
                fill="url(#activationGradient)" 
                stroke="#7e57c2" stroke-width="1" 
                filter="url(#sequenceShadow)"/>
        `;
      }
    }
  });
  
  // Draw messages
  messages.forEach((message, i) => {
    const { from, to, msg, y, isAsync, isDashed } = message;
    const x1 = positions[from];
    const x2 = positions[to];
    const isSelfMessage = from === to;
    
    let arrowPath, textX, textY;
    
    if (isSelfMessage) {
      // Self-message (loopback)
      const offset = 25;
      arrowPath = `M${x1},${y} L${x1 + offset},${y} L${x1 + offset},${y + offset} L${x1},${y + offset}`;
      textX = x1 + offset + 5;
      textY = y + offset / 2;
    } else {
      // Message between different actors
      arrowPath = `M${x1},${y} L${x2},${y}`;
      textX = (x1 + x2) / 2;
      textY = y - 10;
    }
    
    // Draw message line
    const strokeStyle = isDashed ? 'stroke-dasharray="5,3"' : '';
    group.innerHTML += `
      <path d="${arrowPath}" 
            stroke="#333" stroke-width="0.8" 
            fill="none" ${strokeStyle}/>
    `;
    
    // Draw arrowhead
    if (isAsync) {
      // Open arrowhead for async messages
      const arrowTip = isSelfMessage ? x1 : (x2 > x1 ? x2 - 10 : x2 + 10);
      const direction = isSelfMessage ? -1 : (x2 > x1 ? -1 : 1);
      group.innerHTML += `
        <path d="M${arrowTip},${y - 5} L${arrowTip + (10 * direction)},${y} L${arrowTip},${y + 5}" 
              stroke="#333" stroke-width="1.06" fill="none"/>
      `;
    } else {
      // Filled arrowhead for sync messages
      const arrowTip = isSelfMessage ? x1 : (x2 > x1 ? x2 : x2);
      const direction = isSelfMessage ? -1 : (x2 > x1 ? -1 : 1);
      group.innerHTML += `
        <polygon points="${arrowTip},${y} ${arrowTip + (10 * direction)},${y - 5} ${arrowTip + (10 * direction)},${y + 5}" 
                fill="#333"/>
      `;
    }
    
    // Draw message text
    if (msg) {
      // Background for text
      const textWidth = msg.length * 7 + 10;
      group.innerHTML += `
        <rect x="${textX - textWidth/2}" y="${textY - 15}" 
              width="${textWidth}" height="20" 
              fill="white" opacity="0.8" rx="3" ry="3"/>
        <text x="${textX}" y="${textY}" 
              font-size="12" font-family='Segoe UI, Arial' 
              text-anchor="middle" fill="#333">${msg}</text>
      `;
    }
  });
  
  // Draw notes
  notes.forEach(note => {
    const { position, actor, text } = note;
    const actorX = positions[actor];
    const noteWidth = 120;
    const noteHeight = 50;
    let noteX;
    
    // Calculate note position based on specified position
    if (position === 'left') {
      noteX = actorX - noteWidth - 20;
    } else if (position === 'right') {
      noteX = actorX + 20;
    } else { // over
      noteX = actorX - noteWidth / 2;
    }
    
    // Draw note with folded corner
    group.innerHTML += `
      <path d="M${noteX},${currentY} 
               L${noteX + noteWidth - 10},${currentY} 
               L${noteX + noteWidth},${currentY + 10} 
               L${noteX + noteWidth},${currentY + noteHeight} 
               L${noteX},${currentY + noteHeight} Z" 
            fill="url(#noteGradient)" 
            stroke="#ffa000" stroke-width="1.5" 
            filter="url(#sequenceShadow)"/>
      <path d="M${noteX + noteWidth - 10},${currentY} 
               L${noteX + noteWidth - 10},${currentY + 10} 
               L${noteX + noteWidth},${currentY + 10}" 
            fill="none" 
            stroke="#ffa000" stroke-width="1.5"/>
      <text x="${noteX + 10}" y="${currentY + 25}" 
            font-size="12" font-family='Segoe UI, Arial' 
            fill="#5d4037">${text}</text>
    `;
    
    // Increment Y position after drawing note
    currentY += noteHeight + 20;
  });
}

// CLASS DIAGRAM
function drawClass(input, svg, group) {
  // Add class diagram specific gradients and styles if not already present
  if (!svg.querySelector('#classGradient')) {
    const defs = svg.querySelector('defs#diagramDefs');
    defs.innerHTML += `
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
      <filter id="classShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="1.5" result="blur"/>
        <feOffset in="blur" dx="1" dy="1" result="offsetBlur"/>
        <feFlood flood-color="#000000" flood-opacity="0.2" result="offsetColor"/>
        <feComposite in="offsetColor" in2="offsetBlur" operator="in" result="offsetBlur"/>
        <feMerge> 
          <feMergeNode in="offsetBlur"/>
          <feMergeNode in="SourceGraphic"/> 
        </feMerge>
      </filter>
      <marker id="inheritance" markerWidth="12" markerHeight="8" refX="0" refY="4" orient="auto">
        <path d="M0,0 L0,8 L8,4 Z" fill="none" stroke="#555" stroke-width="0.4"/>
      </marker>
      <marker id="composition" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto">
        <path d="M8,4 L4,0 L0,4 L4,8 Z" fill="#555" stroke="#555" stroke-width="0.4"/>
      </marker>
      <marker id="aggregation" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto">
        <path d="M8,4 L4,0 L0,4 L4,8 Z" fill="none" stroke="#555" stroke-width="0.4"/>
      </marker>
      <marker id="association" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto">
        <path d="M0,0 L8,4 L0,8" fill="none" stroke="#555" stroke-width="0.4"/>
      </marker>
    `;
  }

  // Parse the class definitions and relationships
  const classes = [];
  const relationships = [];
  let currentClass = null;
  let mode = 'none';
  
  const classBlocks = input.trim().split(/\n\s*\n/); // Split by blank lines
  
  classBlocks.forEach(block => {
    const lines = block.trim().split('\n');
    let classMatch, relationshipMatch;
    
    // Check if it's a class definition
    if (classMatch = lines[0].match(/^(abstract |interface )?(class|enum) ([A-Za-z0-9_]+)(?:\s+extends\s+([A-Za-z0-9_]+))?(?:\s+implements\s+([A-Za-z0-9_,\s]+))?/i)) {
      const [, abstractOrInterface, type, name, extendClass, implementsList] = classMatch;
      const isAbstract = abstractOrInterface === 'abstract ';
      const isInterface = abstractOrInterface === 'interface ' || type === 'interface';
      const isEnum = type === 'enum';
      
      // Create new class object
      currentClass = {
        name,
        type: isInterface ? 'interface' : (isEnum ? 'enum' : 'class'),
        isAbstract,
        attributes: [],
        methods: [],
        extends: extendClass || null,
        implements: implementsList ? implementsList.split(/,\s*/) : []
      };
      
      classes.push(currentClass);
      
      // Add inheritance relationship if extends is specified
      if (extendClass) {
        relationships.push({
          from: name,
          to: extendClass,
          type: 'inheritance'
        });
      }
      
      // Add implementation relationships if implements is specified
      if (implementsList) {
        implementsList.split(/,\s*/).forEach(interfaceName => {
          relationships.push({
            from: name,
            to: interfaceName,
            type: 'implementation'
          });
        });
      }
      
      mode = 'attributes';
    } 
    // Check if it's a relationship definition
    else if (relationshipMatch = lines[0].match(/^([A-Za-z0-9_]+)\s+(-|-\.>|<\|-|<\|\.\.|\*--|o--|<>--|\.\.-)\s+([A-Za-z0-9_]+)(?:\s*:\s*(.*))?/i)) {
      const [, from, relType, to, label] = relationshipMatch;
      
      let type;
      if (relType === '<|-' || relType === '<|..') {
        type = 'inheritance';
      } else if (relType === '*--') {
        type = 'composition';
      } else if (relType === 'o--') {
        type = 'aggregation';
      } else if (relType === '<>--') {
        type = 'diamond';
      } else if (relType === '..') {
        type = 'dashed';
      } else {
        type = 'association';
      }
      
      relationships.push({
        from,
        to,
        type,
        label: label || ''
      });
    }
    
    // Parse class members
    if (currentClass) {
      // Skip the first line as it's the class definition
      for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        
        // Check for section headers
        if (line === 'attributes:' || line === 'fields:' || line === 'properties:') {
          mode = 'attributes';
          continue;
        } else if (line === 'methods:' || line === 'functions:' || line === 'operations:') {
          mode = 'methods';
          continue;
        }
        
        // Parse attribute or method
        if (line) {
          const modifierMatch = line.match(/^([+\-#~])\s*(.*)/);
          if (modifierMatch) {
            const [, visibility, rest] = modifierMatch;
            
            // Convert visibility symbol to text
            let visibilityText;
            switch (visibility) {
              case '+': visibilityText = 'public'; break;
              case '-': visibilityText = 'private'; break;
              case '#': visibilityText = 'protected'; break;
              case '~': visibilityText = 'package'; break;
              default: visibilityText = 'public';
            }
            
            if (mode === 'attributes') {
              // Check if it's a typed attribute like "name: String"
              const attributeMatch = rest.match(/^([A-Za-z0-9_]+)(?:\s*:\s*([A-Za-z0-9_<>[\],\s]+))?(?:\s*=\s*(.*))?/);
              if (attributeMatch) {
                const [, name, type, defaultValue] = attributeMatch;
                currentClass.attributes.push({
                  name,
                  type: type || '',
                  defaultValue: defaultValue || '',
                  visibility: visibilityText
                });
              }
            } else if (mode === 'methods') {
              // Check if it's a method like "getName(): String"
              const methodMatch = rest.match(/^([A-Za-z0-9_]+)(?:\(([^)]*)\))?(?:\s*:\s*([A-Za-z0-9_<>[\],\s]+))?/);
              if (methodMatch) {
                const [, name, params, returnType] = methodMatch;
                currentClass.methods.push({
                  name,
                  params: params || '',
                  returnType: returnType || '',
                  visibility: visibilityText
                });
              }
            }
          } else {
            // Default to public if no visibility is specified
            if (mode === 'attributes') {
              // Simplified attribute format like "name: String"
              const attributeMatch = line.match(/^([A-Za-z0-9_]+)(?:\s*:\s*([A-Za-z0-9_<>[\],\s]+))?(?:\s*=\s*(.*))?/);
              if (attributeMatch) {
                const [, name, type, defaultValue] = attributeMatch;
                currentClass.attributes.push({
                  name,
                  type: type || '',
                  defaultValue: defaultValue || '',
                  visibility: 'public'
                });
              }
            } else if (mode === 'methods') {
              // Simplified method format like "getName(): String"
              const methodMatch = line.match(/^([A-Za-z0-9_]+)(?:\(([^)]*)\))?(?:\s*:\s*([A-Za-z0-9_<>[\],\s]+))?/);
              if (methodMatch) {
                const [, name, params, returnType] = methodMatch;
                currentClass.methods.push({
                  name,
                  params: params || '',
                  returnType: returnType || '',
                  visibility: 'public'
                });
              }
            }
          }
        }
      }
    }
  });
  
  // Set up layout
  const classWidth = 220;
  const classHeaderHeight = 40;
  const classItemHeight = 25;
  const horizontalSpacing = 100;
  const verticalSpacing = 80;
  const maxClassesPerRow = 3;
  
  // Calculate layout positions
  classes.forEach((cls, i) => {
    const row = Math.floor(i / maxClassesPerRow);
    const col = i % maxClassesPerRow;
    
    // Calculate height based on attributes and methods
    const attrHeight = cls.attributes.length * classItemHeight;
    const methodHeight = cls.methods.length * classItemHeight;
    const totalHeight = classHeaderHeight + 
                        (cls.attributes.length > 0 ? attrHeight + 1 : 0) + 
                        (cls.methods.length > 0 ? methodHeight + 1 : 0);
    
    cls.x = 50 + col * (classWidth + horizontalSpacing);
    cls.y = 50 + row * (200 + verticalSpacing);
    cls.width = classWidth;
    cls.height = totalHeight;
  });
  
  // Draw classes
  classes.forEach(cls => {
    const { name, x, y, width, height, type, isAbstract, attributes, methods } = cls;
    
    // Determine fill gradient based on class type
    let fillGradient, strokeColor;
    if (type === 'interface') {
      fillGradient = 'url(#interfaceGradient)';
      strokeColor = '#8e24aa';
    } else if (isAbstract) {
      fillGradient = 'url(#abstractGradient)';
      strokeColor = '#2e7d32';
    } else {
      fillGradient = 'url(#classGradient)';
      strokeColor = '#1976d2';
    }
    
    // Draw class box with three compartments (name, attributes, methods)
    // Main container
    group.innerHTML += `
      <rect x="${x}" y="${y}" 
            width="${width}" height="${height}" 
            fill="${fillGradient}" 
            stroke="${strokeColor}" stroke-width="1.5" 
            rx="3" ry="3" 
            filter="url(#classShadow)"/>
    `;
    
    // Class name compartment
    let className = name;
    if (isAbstract) {
      className = `«abstract»\\n${name}`;
    } else if (type === 'interface') {
      className = `«interface»\\n${name}`;
    } else if (type === 'enum') {
      className = `«enum»\\n${name}`;
    }
    
    // Class name text (handle multiline for stereotypes)
    if (className.includes('\\n')) {
      const [stereotype, actualName] = className.split('\\n');
      group.innerHTML += `
        <text x="${x + width/2}" y="${y + 15}" 
              font-size="12" font-style="italic"
              text-anchor="middle" fill="#555">${stereotype}</text>
        <text x="${x + width/2}" y="${y + 35}" 
              font-size="14" font-weight="bold" 
              text-anchor="middle" fill="#333">${actualName}</text>
      `;
    } else {
      group.innerHTML += `
        <text x="${x + width/2}" y="${y + 25}" 
              font-size="14" font-weight="bold" 
              text-anchor="middle" fill="#333">${className}</text>
      `;
    }
    
    // Divider after name
    let currentY = y + classHeaderHeight;
    group.innerHTML += `
      <line x1="${x}" y1="${currentY}" 
            x2="${x + width}" y2="${currentY}" 
            stroke="${strokeColor}" stroke-width="1"/>
    `;
    
    // Attributes compartment
    if (attributes.length > 0) {
      attributes.forEach((attr, i) => {
        const yPos = currentY + 20 + i * classItemHeight;
        
        // Format attribute text with visibility, name, type, and default value
        let attrText = '';
        
        // Add visibility symbol
        switch (attr.visibility) {
          case 'public': attrText += '+ '; break;
          case 'private': attrText += '- '; break;
          case 'protected': attrText += '# '; break;
          case 'package': attrText += '~ '; break;
          default: attrText += '+ ';
        }
        
        // Add name and type
        attrText += attr.name;
        if (attr.type) {
          attrText += `: ${attr.type}`;
        }
        
        // Add default value if present
        if (attr.defaultValue) {
          attrText += ` = ${attr.defaultValue}`;
        }
        
        group.innerHTML += `
          <text x="${x + 10}" y="${yPos}" 
                font-size="12" 
                text-anchor="start" fill="#333">${attrText}</text>
        `;
      });
      
      // Update current Y position
      currentY += attributes.length * classItemHeight;
      
      // Divider after attributes
      group.innerHTML += `
        <line x1="${x}" y1="${currentY}" 
              x2="${x + width}" y2="${currentY}" 
              stroke="${strokeColor}" stroke-width="1"/>
      `;
    }
    
    // Methods compartment
    if (methods.length > 0) {
      methods.forEach((method, i) => {
        const yPos = currentY + 20 + i * classItemHeight;
        
        // Format method text with visibility, name, parameters, and return type
        let methodText = '';
        
        // Add visibility symbol
        switch (method.visibility) {
          case 'public': methodText += '+ '; break;
          case 'private': methodText += '- '; break;
          case 'protected': methodText += '# '; break;
          case 'package': methodText += '~ '; break;
          default: methodText += '+ ';
        }
        
        // Add name and parameters
        methodText += `${method.name}(${method.params})`;
        
        // Add return type if present
        if (method.returnType) {
          methodText += `: ${method.returnType}`;
        }
        
        group.innerHTML += `
          <text x="${x + 10}" y="${yPos}" 
                font-size="12" 
                text-anchor="start" fill="#333">${methodText}</text>
        `;
      });
    }
  });
  
  // Draw relationships
  relationships.forEach(rel => {
    const { from, to, type, label } = rel;
    
    // Find the source and target classes
    const sourceClass = classes.find(c => c.name === from);
    const targetClass = classes.find(c => c.name === to);
    
    if (!sourceClass || !targetClass) return;
    
    // Calculate connection points
    const sourceX = sourceClass.x + sourceClass.width / 2;
    const sourceY = sourceClass.y + sourceClass.height / 2;
    const targetX = targetClass.x + targetClass.width / 2;
    const targetY = targetClass.y + targetClass.height / 2;
    
    // Determine the best connection points on the class borders
    const points = calculateConnectionPoints(
      sourceClass.x, sourceClass.y, sourceClass.width, sourceClass.height,
      targetClass.x, targetClass.y, targetClass.width, targetClass.height
    );
    
    const [x1, y1, x2, y2] = points;
    
    // Style based on relationship type
    let markerEnd = '';
    let strokeStyle = 'stroke="#555" stroke-width="0.7"';
    
    if (type === 'inheritance') {
      markerEnd = 'marker-end="url(#inheritance)"';
    } else if (type === 'implementation') {
      markerEnd = 'marker-end="url(#inheritance)"';
      strokeStyle = 'stroke="#555" stroke-width="0.7" stroke-dasharray="4,3"';
    } else if (type === 'composition') {
      markerEnd = 'marker-end="url(#composition)"';
    } else if (type === 'aggregation') {
      markerEnd = 'marker-end="url(#aggregation)"';
    } else if (type === 'association') {
      markerEnd = 'marker-end="url(#association)"';
    } else if (type === 'dashed') {
      markerEnd = 'marker-end="url(#association)"';
      strokeStyle = 'stroke="#555" stroke-width="0.7" stroke-dasharray="4,3"';
    }
    
    // Draw relationship line
    group.innerHTML += `
      <path d="M${x1},${y1} L${x2},${y2}" 
            fill="none" ${strokeStyle} ${markerEnd}/>
    `;
    
    // Draw label if present
    if ( label) {
      const midX = (x1 + x2) / 2;
      const midY = (y1 + y2) / 2;
      
      group.innerHTML += `
        <rect x="${midX - 40}" y="${midY - 15}" 
              width="80" height="20" 
              fill="white" opacity="0.8" rx="3" ry="3"/>
        <text x="${midX}" y="${midY + 5}" 
              font-size="12" text-anchor="middle" 
              fill="#333">${label}</text>
      `;
    }
  });
}

// USE CASE DIAGRAM
function drawUseCase(input, svg, group) {
  console.log("drawUseCase function called");
  console.log("Input:", input);
  
  // Add use case diagram specific gradients and styles if not already present
  if (!svg.querySelector('#useCaseGradient')) {
    const defs = svg.querySelector('defs#diagramDefs');
    defs.innerHTML += `
      <linearGradient id="useCaseGradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e3f2fd"/>
        <stop offset="100%" stop-color="#90caf9"/>
      </linearGradient>
      <linearGradient id="actorGradientUC" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fff9c4"/>
        <stop offset="100%" stop-color="#ffd54f"/>
      </linearGradient>
      <linearGradient id="systemGradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f5f5f5"/>
        <stop offset="100%" stop-color="#e0e0e0"/>
      </linearGradient>
      <linearGradient id="noteGradientUC" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e8f5e9"/>
        <stop offset="100%" stop-color="#a5d6a7"/>
      </linearGradient>
      
      <filter id="useCaseShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="1.5" result="blur"/>
        <feOffset in="blur" dx="1" dy="1" result="offsetBlur"/>
        <feFlood flood-color="#000000" flood-opacity="0.2" result="offsetColor"/>
        <feComposite in="offsetColor" in2="offsetBlur" operator="in" result="offsetBlur"/>
        <feMerge> 
          <feMergeNode in="offsetBlur"/>
          <feMergeNode in="SourceGraphic"/> 
        </feMerge>
      </filter>
      
      <marker id="ucInheritance" markerWidth="12" markerHeight="8" refX="0" refY="4" orient="auto">
        <path d="M0,0 L0,8 L8,4 Z" fill="none" stroke="#555" stroke-width="0.8"/>
      </marker>
      
      <marker id="ucInclude" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto">
        <path d="M0,0 L8,4 L0,8" fill="none" stroke="#555" stroke-width="0.8"/>
      </marker>
      
      <marker id="ucExtend" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto">
        <path d="M0,0 L8,4 L0,8" fill="none" stroke="#555" stroke-width="0.8"/>
      </marker>
    `;
  }

  // Parse the use case diagram elements
  const actors = [];
  const useCases = [];
  const systems = [];
  const relationships = [];
  const notes = [];
  
  // Variables to track the current system being defined
  let currentSystem = null;
  let systemUseCases = [];
  
  const lines = input.trim().split('\n');
  
  // First pass: Identify all elements
  lines.forEach((line, lineIndex) => {
    line = line.trim();
    
    // Skip empty lines
    if (!line) return;
    
    // Actor definition: actor ID "Label"
    const actorMatch = line.match(/^actor\s+(\w+)(?:\s+"([^"]+)")?/i);
    if (actorMatch) {
      const [, id, label] = actorMatch;
      actors.push({
        id,
        label: label || id,
        x: 0, // Will be set in layout phase
        y: 0
      });
      return;
    }
    
    // System definition start: system ID "Label"
    const systemStartMatch = line.match(/^system\s+(\w+)(?:\s+"([^"]+)")?/i);
    if (systemStartMatch) {
      const [, id, label] = systemStartMatch;
      currentSystem = {
        id,
        label: label || id,
        useCases: [],
        x: 0, // Will be set in layout phase
        y: 0,
        width: 0,
        height: 0
      };
      systems.push(currentSystem);
      return;
    }
    
    // System definition end: end system
    if (line.match(/^end\s+system$/i)) {
      currentSystem = null;
      return;
    }
    
    // Use case definition: usecase ID "Label"
    const useCaseMatch = line.match(/^\s*usecase\s+(\w+)(?:\s+"([^"]+)")?/i);
    if (useCaseMatch) {
      const [, id, label] = useCaseMatch;
      const useCase = {
        id,
        label: label || id,
        system: currentSystem ? currentSystem.id : null,
        x: 0, // Will be set in layout phase
        y: 0
      };
      
      useCases.push(useCase);
      
      // Add to current system if defined
      if (currentSystem) {
        currentSystem.useCases.push(id);
      }
      
      return;
    }
    
    // Note definition: note: Text
    const noteMatch = line.match(/^note(?:\s*:\s*|\s+)(.+)$/i);
    if (noteMatch) {
      const [, text] = noteMatch;
      notes.push({
        text,
        x: 0, // Will be set in layout phase
        y: 0
      });
      return;
    }
    
    // Relationships
    
    // 1. Basic association: Actor -- UseCase
    const associationMatch = line.match(/^(\w+)\s+--\s+(\w+)$/i);
    if (associationMatch) {
      const [, from, to] = associationMatch;
      relationships.push({
        from,
        to,
        type: 'association'
      });
      return;
    }
    
    // 2. Inheritance: Actor --|> Actor
    const inheritanceMatch = line.match(/^(\w+)\s+--\|>\s+(\w+)$/i);
    if (inheritanceMatch) {
      const [, from, to] = inheritanceMatch;
      relationships.push({
        from,
        to,
        type: 'inheritance'
      });
      return;
    }
    
    // 3. Include relationship: UseCase <.. UseCase : "includes"
    const includeMatch = line.match(/^(\w+)\s+<\.\.\s+(\w+)(?:\s*:\s*"([^"]+)")?$/i);
    if (includeMatch) {
      const [, from, to, label] = includeMatch;
      relationships.push({
        from,
        to,
        type: 'include',
        label: label || 'includes'
      });
      return;
    }
    
    // 4. Extend relationship: UseCase <-- UseCase : "extends"
    const extendMatch = line.match(/^(\w+)\s+<--\s+(\w+)(?:\s*:\s*"([^"]+)")?$/i);
    if (extendMatch) {
      const [, from, to, label] = extendMatch;
      relationships.push({
        from,
        to,
        type: 'extend',
        label: label || 'extends'
      });
      return;
    }
  });
  
  // Perform layout
  
  // Set positions for actors on the left side
  const actorWidth = 60;
  const actorHeight = 100;
  const actorSpacing = 120;
  
  actors.forEach((actor, index) => {
    actor.x = 100;
    actor.y = 100 + index * actorSpacing;
  });
  
  // Set positions for systems and their use cases
  const systemX = 300;
  const systemY = 80;
  const systemSpacing = 100;
  const useCaseWidth = 140;
  const useCaseHeight = 60;
  const useCaseSpacing = 90;
  
  let currentSystemY = systemY;
  
  systems.forEach(system => {
    // Calculate system size based on use cases
    const useCaseCount = system.useCases.length;
    const minSystemWidth = 300;
    const minSystemHeight = 200;
    
    // Calculate rows and columns for use cases (simple grid layout)
    const maxUseCasesPerRow = 2;
    const rows = Math.ceil(useCaseCount / maxUseCasesPerRow);
    const cols = Math.min(useCaseCount, maxUseCasesPerRow);
    
    system.width = Math.max(minSystemWidth, cols * useCaseWidth + (cols - 1) * 40 + 80);
    system.height = Math.max(minSystemHeight, rows * useCaseHeight + (rows - 1) * 40 + 100);
    
    system.x = systemX;
    system.y = currentSystemY;
    
    // Position use cases inside the system
    const systemUseCases = useCases.filter(uc => uc.system === system.id);
    systemUseCases.forEach((useCase, index) => {
      const row = Math.floor(index / maxUseCasesPerRow);
      const col = index % maxUseCasesPerRow;
      
      useCase.x = system.x + 60 + col * (useCaseWidth + 40);
      useCase.y = system.y + 80 + row * (useCaseHeight + 40);
    });
    
    currentSystemY += system.height + systemSpacing;
  });
  
  // Position standalone use cases (not in any system)
  const standaloneUseCases = useCases.filter(uc => !uc.system);
  standaloneUseCases.forEach((useCase, index) => {
    useCase.x = systemX + 80;
    useCase.y = currentSystemY + index * useCaseSpacing;
  });
  
  // Position notes at the bottom
  const noteY = Math.max(
    currentSystemY + standaloneUseCases.length * useCaseSpacing,
    actors.length > 0 ? actors[actors.length - 1].y + actorHeight + 60 : 0
  ) + 40;
  
  notes.forEach((note, index) => {
    note.x = 100 + index * 260;
    note.y = noteY;
  });
  
  // Draw all elements
  
  // Draw systems (containers)
  systems.forEach(system => {
    // Draw system rectangle
    group.innerHTML += `
      <rect x="${system.x}" y="${system.y}" 
            width="${system.width}" height="${system.height}" 
            fill="url(#systemGradient)" 
            stroke="#9e9e9e" stroke-width="1.5" 
            rx="10" ry="10" 
            filter="url(#useCaseShadow)"/>
      
      <text x="${system.x + system.width/2}" y="${system.y + 30}" 
            font-size="16" font-weight="bold" 
            text-anchor="middle" fill="#333">${system.label}</text>
    `;
  });
  
  // Draw use cases (ellipses)
  useCases.forEach(useCase => {
    // Draw use case ellipse
    group.innerHTML += `
      <ellipse cx="${useCase.x + useCaseWidth/2}" cy="${useCase.y + useCaseHeight/2}" 
              rx="${useCaseWidth/2}" ry="${useCaseHeight/2}" 
              fill="url(#useCaseGradient)" 
              stroke="#1976d2" stroke-width="1.5" 
              filter="url(#useCaseShadow)"/>
      
      <text x="${useCase.x + useCaseWidth/2}" y="${useCase.y + useCaseHeight/2 + 5}" 
            font-size="14" 
            text-anchor="middle" fill="#333">${useCase.label}</text>
    `;
  });
  
  // Draw actors (stick figures)
  actors.forEach(actor => {
    const cx = actor.x + actorWidth/2;
    const headRadius = 15;
    const bodyLength = 30;
    const legLength = 25;
    const armLength = 20;
    
    // Head position
    const headY = actor.y + headRadius + 5;
    
    // Body position
    const bodyTopY = headY + headRadius;
    const bodyBottomY = bodyTopY + bodyLength;
    
    // Arms position
    const armsY = bodyTopY + bodyLength * 0.3;
    
    // Legs position
    const legsTopY = bodyBottomY;
    const legsBottomY = legsTopY + legLength;
    
    // Draw stick figure
    group.innerHTML += `
      <!-- Actor background -->
      <rect x="${actor.x}" y="${actor.y}" 
            width="${actorWidth}" height="${actorHeight}" 
            fill="none" stroke="none"/>
      
      <!-- Head -->
      <circle cx="${cx}" cy="${headY}" r="${headRadius}" 
              fill="url(#actorGradientUC)" stroke="#ffa000" stroke-width="1.5" 
              filter="url(#useCaseShadow)"/>
      
      <!-- Body -->
      <line x1="${cx}" y1="${bodyTopY}" 
            x2="${cx}" y2="${bodyBottomY}" 
            stroke="#333" stroke-width="1.5"/>
      
      <!-- Arms -->
      <line x1="${cx - armLength}" y1="${armsY}" 
            x2="${cx + armLength}" y2="${armsY}" 
            stroke="#333" stroke-width="1.5"/>
      
      <!-- Legs -->
      <line x1="${cx}" y1="${legsTopY}" 
            x2="${cx - armLength}" y2="${legsBottomY}" 
            stroke="#333" stroke-width="1.5"/>
      <line x1="${cx}" y1="${legsTopY}" 
            x2="${cx + armLength}" y2="${legsBottomY}" 
            stroke="#333" stroke-width="1.5"/>
      
      <!-- Label -->
      <text x="${cx}" y="${actor.y + actorHeight - 5}" 
            font-size="14" font-weight="bold" 
            text-anchor="middle" fill="#333">${actor.label}</text>
    `;
  });
  
  // Draw relationships
  relationships.forEach(rel => {
    const { from, to, type, label } = rel;
    
    // Find source and target elements
    const sourceActor = actors.find(a => a.id === from);
    const sourceUseCase = useCases.find(uc => uc.id === from);
    const targetActor = actors.find(a => a.id === to);
    const targetUseCase = useCases.find(uc => uc.id === to);
    
    // Skip if either source or target not found
    if ((!sourceActor && !sourceUseCase) || (!targetActor && !targetUseCase)) return;
    
    // Calculate connection points
    let x1, y1, x2, y2;
    
    if (sourceActor) {
      x1 = sourceActor.x + actorWidth/2;
      y1 = sourceActor.y + actorHeight/2;
    } else {
      x1 = sourceUseCase.x + useCaseWidth/2;
      y1 = sourceUseCase.y + useCaseHeight/2;
    }
    
    if (targetActor) {
      x2 = targetActor.x + actorWidth/2;
      y2 = targetActor.y + actorHeight/2;
    } else {
      x2 = targetUseCase.x + useCaseWidth/2;
      y2 = targetUseCase.y + useCaseHeight/2;
    }
    
    // Adjust connection points for ellipses and rectangles
    if (sourceUseCase) {
      // Adjust source point (ellipse)
      const angle = Math.atan2(y2 - y1, x2 - x1);
      const rx = useCaseWidth/2;
      const ry = useCaseHeight/2;
      const px = rx * Math.cos(angle);
      const py = ry * Math.sin(angle);
      x1 = x1 + px;
      y1 = y1 + py;
    }
    
    if (targetUseCase) {
      // Adjust target point (ellipse)
      const angle = Math.atan2(y1 - y2, x1 - x2);
      const rx = useCaseWidth/2;
      const ry = useCaseHeight/2;
      const px = rx * Math.cos(angle);
      const py = ry * Math.sin(angle);
      x2 = x2 + px;
      y2 = y2 + py;
    }
    
    // Style relationship line based on type
    let strokeStyle = 'stroke="#333" stroke-width="0.8"';
    let markerEnd = '';
    
    if (type === 'association') {
      // Plain solid line
    } else if (type === 'inheritance') {
      markerEnd = 'marker-end="url(#ucInheritance)"';
    } else if (type === 'include') {
      strokeStyle = 'stroke="#333" stroke-width="0.8" stroke-dasharray="4,3"';
      markerEnd = 'marker-end="url(#ucInclude)"';
    } else if (type === 'extend') {
      strokeStyle = 'stroke="#333" stroke-width="0.8" stroke-dasharray="4,3"';
      markerEnd = 'marker-end="url(#ucExtend)"';
    }
    
    // Draw relationship line
    group.innerHTML += `
      <path d="M${x1},${y1} L${x2},${y2}" 
            fill="none" ${strokeStyle} ${markerEnd}/>
    `;
    
    // Draw label if present
    if (label) {
      const midX = (x1 + x2) / 2;
      const midY = (y1 + y2) / 2;
      const labelWidth = label.length * 7 + 10;
      
      group.innerHTML += `
        <rect x="${midX - labelWidth/2}" y="${midY - 15}" 
              width="${labelWidth}" height="20" 
              fill="white" opacity="0.8" rx="3" ry="3"/>
        <text x="${midX}" y="${midY + 5}" 
              font-size="12" text-anchor="middle" 
              fill="#333">${label}</text>
      `;
    }
  });
  
  // Draw notes (at the bottom)
  notes.forEach(note => {
    const noteWidth = 220;
    const noteHeight = note.text.length > 30 ? 80 : 40;
    
    // Draw note rectangle with folded corner
    group.innerHTML += `
      <path d="M${note.x},${note.y} 
               L${note.x + noteWidth - 15},${note.y} 
               L${note.x + noteWidth},${note.y + 15} 
               L${note.x + noteWidth},${note.y + noteHeight} 
               L${note.x},${note.y + noteHeight} Z" 
            fill="url(#noteGradientUC)" 
            stroke="#66bb6a" stroke-width="1.5" 
            filter="url(#useCaseShadow)"/>
      
      <path d="M${note.x + noteWidth - 15},${note.y} 
               L${note.x + noteWidth - 15},${note.y + 15} 
               L${note.x + noteWidth},${note.y + 15}" 
            fill="none" 
            stroke="#66bb6a" stroke-width="1.5"/>
    `;
    
    // Split text into multiple lines if needed
    if (note.text.length > 30) {
      // Simple word-wrap algorithm
      const words = note.text.split(' ');
      let lines = [];
      let currentLine = '';
      
      words.forEach(word => {
        if ((currentLine + word).length > 28) {
          lines.push(currentLine);
          currentLine = word + ' ';
        } else {
          currentLine += word + ' ';
        }
      });
      
      if (currentLine) {
        lines.push(currentLine);
      }
      
      // Draw each line
      lines.forEach((line, index) => {
        group.innerHTML += `
          <text x="${note.x + 10}" y="${note.y + 25 + index * 20}" 
                font-size="12" 
                text-anchor="start" fill="#333">${line.trim()}</text>
        `;
      });
    } else {
      // Single line text
      group.innerHTML += `
        <text x="${note.x + 10}" y="${note.y + 25}" 
              font-size="12" 
              text-anchor="start" fill="#333">${note.text}</text>
      `;
    }
  });
}

// Helper function to calculate the best connection points between two classes
function calculateConnectionPoints(x1, y1, w1, h1, x2, y2, w2, h2) {
  // Centers of each class
  const cx1 = x1 + w1/2;
  const cy1 = y1 + h1/2;
  const cx2 = x2 + w2/2;
  const cy2 = y2 + h2/2;
  
  // Determine which side of the source to connect from
  const angle = Math.atan2(cy2 - cy1, cx2 - cx1);
  
  // Source connection point
  let sourceX, sourceY;
  if (Math.abs(Math.cos(angle)) > Math.abs(Math.sin(angle))) {
    // Connect horizontally
    sourceX = cx1 + (w1/2) * Math.sign(Math.cos(angle));
    sourceY = cy1;
  } else {
    // Connect vertically
    sourceX = cx1;
    sourceY = cy1 + (h1/2) * Math.sign(Math.sin(angle));
  }
  
  // Target connection point
  let targetX, targetY;
  if (Math.abs(Math.cos(angle)) > Math.abs(Math.sin(angle))) {
    // Connect horizontally
    targetX = cx2 - (w2/2) * Math.sign(Math.cos(angle));
    targetY = cy2;
  } else {
    // Connect vertically
    targetX = cx2;
    targetY = cy2 - (h2/2) * Math.sign(Math.sin(angle));
  }
  
  return [sourceX, sourceY, targetX, targetY];
}

// Function to draw a mind map
function drawMindMap(input, svg, group) {
  // Parse the input
  const lines = input.trim().split('\n');
  const nodes = {};
  const connections = [];
  let rootNode = null;

  // First pass: identify all nodes
  for (const line of lines) {
    const match = line.match(/^(\S+)\s+"([^"]+)"(?:\s+<-\s+(\S+))?$/);
    if (match) {
      const [_, id, label, parentId] = match;
      
      // Create node if it doesn't exist
      if (!nodes[id]) {
        nodes[id] = {
          id,
          label,
          children: [],
          x: 0,
          y: 0,
          width: 0,
          height: 0,
          level: 0
        };
      } else {
        nodes[id].label = label;
      }

      // Set root node or create connection
      if (parentId) {
        connections.push({ from: parentId, to: id });
        
        // Make sure parent node exists
        if (!nodes[parentId]) {
          nodes[parentId] = {
            id: parentId,
            label: parentId,
            children: [],
            x: 0,
            y: 0,
            width: 0,
            height: 0,
            level: 0
          };
        }
        nodes[parentId].children.push(id);
      } else {
        rootNode = id;
      }
    }
  }

  // If no root was explicitly marked, take the first node with no parent
  if (!rootNode) {
    for (const nodeId in nodes) {
      if (!connections.some(conn => conn.to === nodeId)) {
        rootNode = nodeId;
        break;
      }
    }
  }

  // Calculate levels for each node (depth from root)
  function calculateLevels(nodeId, level = 0) {
    const node = nodes[nodeId];
    node.level = level;
    for (const childId of node.children) {
      calculateLevels(childId, level + 1);
    }
  }

  if (rootNode) {
    calculateLevels(rootNode);
  }

  // Calculate node dimensions
  const tempText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  tempText.setAttribute('font-family', 'Arial');
  tempText.setAttribute('font-size', '14px');
  
  for (const nodeId in nodes) {
    const node = nodes[nodeId];
    tempText.textContent = node.label;
    const bbox = { width: node.label.length * 8, height: 20 }; // Approximate if getBBox not available
    
    // Add padding
    node.width = bbox.width + 30;
    node.height = bbox.height + 20;
  }

  // Layout the mind map - horizontal tree layout
  const levelWidth = {}; // Width per level
  const levelNodes = {}; // Nodes per level
  
  // Initialize
  for (const nodeId in nodes) {
    const level = nodes[nodeId].level;
    if (!levelWidth[level]) levelWidth[level] = 0;
    if (!levelNodes[level]) levelNodes[level] = [];
    
    levelWidth[level] += nodes[nodeId].width + 20; // node width + gap
    levelNodes[level].push(nodeId);
  }
  
  // Calculate vertical position for each level
  const levelHeight = 120; // space between levels
  
  // Calculate horizontal positions for nodes at each level
  for (const level in levelNodes) {
    const nodesInLevel = levelNodes[level];
    let totalWidth = nodesInLevel.reduce((sum, nodeId) => sum + nodes[nodeId].width + 20, 0) - 20;
    let startX = 400 - (totalWidth / 2); // Center the level
    
    for (const nodeId of nodesInLevel) {
      const node = nodes[nodeId];
      node.x = startX + node.width / 2;
      node.y = 100 + level * levelHeight;
      startX += node.width + 20;
    }
  }

  // Draw nodes
  const colors = [
    '#e3f2fd', // level 0 - blue lightest
    '#bbdefb', // level 1 - blue lighter
    '#90caf9', // level 2 - blue light
    '#64b5f6', // level 3 - blue
    '#42a5f5', // level 4 - blue darker
    '#2196f3'  // level 5 - blue darkest
  ];

  for (const nodeId in nodes) {
    const node = nodes[nodeId];
    const colorIndex = Math.min(node.level, colors.length - 1);
    
    // Node background
    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', node.x - node.width / 2);
    rect.setAttribute('y', node.y - node.height / 2);
    rect.setAttribute('width', node.width);
    rect.setAttribute('height', node.height);
    rect.setAttribute('rx', 10);
    rect.setAttribute('ry', 10);
    rect.setAttribute('fill', colors[colorIndex]);
    rect.setAttribute('stroke', '#1976D2');
    rect.setAttribute('stroke-width', '1.5');
    rect.setAttribute('filter', 'url(#shadow)');
    
    // Node text
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', node.x);
    text.setAttribute('y', node.y + 5); // slight adjustment for better centering
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('font-family', 'Arial');
    text.setAttribute('font-size', '14px');
    text.setAttribute('font-weight', node.level === 0 ? 'bold' : 'normal');
    text.setAttribute('fill', '#000000');
    text.textContent = node.label;
    
    // Add interactivity data attributes
    rect.setAttribute('data-node-id', node.id);
    text.setAttribute('data-node-id', node.id);
    
    group.appendChild(rect);
    group.appendChild(text);
  }

  // Draw connections
  for (const connection of connections) {
    const fromNode = nodes[connection.from];
    const toNode = nodes[connection.to];
    
    if (!fromNode || !toNode) continue;
    
    // Calculate path points
    const startX = fromNode.x;
    const startY = fromNode.y + fromNode.height / 2;
    const endX = toNode.x;
    const endY = toNode.y - toNode.height / 2;
    
    // Create curved path
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    
    // Create a curved path
    const controlPoint1X = startX;
    const controlPoint1Y = startY + (endY - startY) / 3;
    const controlPoint2X = endX;
    const controlPoint2Y = endY - (endY - startY) / 3;
    
    path.setAttribute('d', `M${startX},${startY} C${controlPoint1X},${controlPoint1Y} ${controlPoint2X},${controlPoint2Y} ${endX},${endY}`);
    path.setAttribute('stroke', '#1976D2');
    path.setAttribute('stroke-width', '1.5');
    path.setAttribute('fill', 'none');
    
    group.appendChild(path);
  }
  
  // Add a legend for mind map
  addLegend(group, [
    { color: colors[0], label: "Root Node" },
    { color: colors[1], label: "Level 1" },
    { color: colors[2], label: "Level 2" },
    { color: colors[3], label: "Level 3+" }
  ]);
}

// Helper function to add a legend to diagrams
function addLegend(group, items) {
  const legend = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  legend.classList.add('diagram-legend');
  
  // Create legend background
  const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  bg.setAttribute('x', 650);
  bg.setAttribute('y', 20);
  bg.setAttribute('width', 160);
  bg.setAttribute('height', 30 + items.length * 25);
  bg.setAttribute('rx', 5);
  bg.setAttribute('ry', 5);
  bg.setAttribute('fill', 'rgba(255, 255, 255, 0.9)');
  bg.setAttribute('stroke', '#ccc');
  bg.setAttribute('stroke-width', '1');
  legend.appendChild(bg);
  
  // Add title
  const title = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  title.setAttribute('x', 730);
  title.setAttribute('y', 40);
  title.setAttribute('text-anchor', 'middle');
  title.setAttribute('font-family', 'Arial');
  title.setAttribute('font-weight', 'bold');
  title.setAttribute('font-size', '14px');
  title.textContent = 'Legend';
  legend.appendChild(title);
  
  // Add legend items
  items.forEach((item, index) => {
    // Color swatch
    const swatch = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    swatch.setAttribute('x', 670);
    swatch.setAttribute('y', 50 + index * 25);
    swatch.setAttribute('width', 15);
    swatch.setAttribute('height', 15);
    swatch.setAttribute('fill', item.color);
    swatch.setAttribute('stroke', '#666');
    swatch.setAttribute('stroke-width', '0.5');
    legend.appendChild(swatch);
    
    // Label
    const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    label.setAttribute('x', 695);
    label.setAttribute('y', 63 + index * 25);
    label.setAttribute('font-family', 'Arial');
    label.setAttribute('font-size', '12px');
    label.textContent = item.label;
    legend.appendChild(label);
  });
  
  group.appendChild(legend);
}
