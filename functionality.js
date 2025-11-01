let currentStyles = [];
let lastElementId = null;

async function showClassMerger() {
  const selectedElement = await webflow.getSelectedElement();
  const merger = document.getElementById('class-merger');
  
  if (!selectedElement || !selectedElement.styles) {
    merger.innerHTML = '<div class="empty-state">Select an element with classes</div>';
    lastElementId = null;
    return;
  }

  // Check if it's the same element to avoid unnecessary updates
  const currentElementId = selectedElement.id.element;
  if (currentElementId === lastElementId) {
    return;
  }
  lastElementId = currentElementId;

  try {
    const styles = await selectedElement.getStyles();
    currentStyles = styles;
    
    if (styles.length === 0) {
      merger.innerHTML = '<div class="empty-state">No classes on this element</div>';
    } else {
      // Build the full UI
      let classListHTML = '';
      for (const style of styles) {
        const styleName = await style.getName();
        classListHTML += `<div class="class-item">${styleName}</div>`;
      }
      
      merger.innerHTML = `
        <h3 class="panel-title">Element Classes</h3>
        <div class="class-list">${classListHTML}</div>
        <input type="text" id="new-class-name" class="class-input" placeholder="New class name">
        <label class="checkbox-label">
          <input type="checkbox" id="remove-original" class="checkbox-input">
          <span>Remove original classes</span>
        </label>
        <button id="merge-btn" class="merge-button">
          <span id="merge-text">Merge Classes</span>
        </button>
        <div id="merge-status" class="merge-status">Merging properties...</div>
      `;
      
      // Re-attach event listener
      document.getElementById('merge-btn').addEventListener('click', mergeClasses);
    }
    
  } catch (err) {
    console.error(err);
    merger.innerHTML = '<div class="empty-state">Error loading classes</div>';
  }
}

async function mergeClasses() {
  const selectedElement = await webflow.getSelectedElement();
  const newClassName = document.getElementById('new-class-name').value.trim();
  const removeOriginal = document.getElementById('remove-original').checked;
  const mergeBtn = document.getElementById('merge-btn');
  const mergeText = document.getElementById('merge-text');
  const mergeStatus = document.getElementById('merge-status');
  
  if (!newClassName) {
    webflow.notify({ type: 'Error', message: 'Enter a class name.' });
    return;
  }

  // Validate class name format
  if (!/^[a-zA-Z_-][a-zA-Z0-9_-]*$/.test(newClassName)) {
    webflow.notify({ type: 'Error', message: 'Invalid class name format.' });
    return;
  }
  
  if (!selectedElement || !selectedElement.styles) {
    webflow.notify({ type: 'Error', message: 'No valid element selected.' });
    return;
  }

  if (currentStyles.length === 0) {
    webflow.notify({ type: 'Error', message: 'No classes to merge.' });
    return;
  }

  try {
    // Check if style name already exists
    const existingStyle = await webflow.getStyleByName(newClassName);
    if (existingStyle) {
      webflow.notify({ type: 'Error', message: `Class "${newClassName}" already exists.` });
      return;
    }

    // Show loading state
    mergeBtn.disabled = true;
    mergeText.textContent = 'Merging...';
    mergeStatus.style.display = 'block';

    const breakpoints = ["xxl", "xl", "large", "main", "medium", "small", "tiny"];
    const pseudoStates = ["noPseudo", "hover", "active", "pressed", "visited", "focus", "focus-visible", "focus-within", "placeholder", "first-child", "last-child", "before", "after"];
    
    let totalProperties = 0;

    // Create new style first
    const newStyle = await webflow.createStyle(newClassName);
    
    // Iterate through all breakpoints and pseudo-states
    for (let i = 0; i < breakpoints.length; i++) {
      const breakpoint = breakpoints[i];
      
      // Update progress indicator
      mergeStatus.textContent = `Processing ${breakpoint}... (${i + 1}/${breakpoints.length})`;
      
      for (const pseudo of pseudoStates) {
        const mergedProperties = {};
        
        // Get properties from each class for this breakpoint/pseudo combination
        for (const style of currentStyles) {
          try {
            const properties = await style.getProperties({ breakpoint, pseudo });
            if (properties && Object.keys(properties).length > 0) {
              Object.assign(mergedProperties, properties);
            }
          } catch (e) {
            // Style might not have properties for this breakpoint/pseudo, continue
          }
        }
        
        // Apply merged properties for this breakpoint/pseudo combination
        if (Object.keys(mergedProperties).length > 0) {
          await newStyle.setProperties(mergedProperties, { breakpoint, pseudo });
          totalProperties += Object.keys(mergedProperties).length;
        }
      }
    }
    
    // Apply new style to element
    if (removeOriginal) {
      await selectedElement.setStyles([newStyle]);
    } else {
      await selectedElement.setStyles([...currentStyles, newStyle]);
    }
    
    webflow.notify({ 
      type: 'Success', 
      message: `Created "${newClassName}" with ${totalProperties} properties across all breakpoints` 
    });
    
    document.getElementById('new-class-name').value = '';
    document.getElementById('remove-original').checked = false;
    
    // Refresh the UI to show updated classes
    await showClassMerger();
    
  } catch (err) {
    webflow.notify({ type: 'Error', message: `Error: ${err.message}` });
  } finally {
    // Reset loading state
    mergeBtn.disabled = false;
    mergeText.textContent = 'Merge Classes';
    mergeStatus.style.display = 'none';
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Initial load
  showClassMerger();
  
  // Subscribe to element selection changes instead of polling
  webflow.subscribe('selectedelement', showClassMerger);
});