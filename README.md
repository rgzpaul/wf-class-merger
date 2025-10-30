# Class Merger

A powerful Webflow Designer extension that automatically detects and merges multiple CSS classes into a single, unified class while preserving all responsive and interactive styles.

![Version](https://img.shields.io/badge/version-1.0.0-green)
![Webflow API](https://img.shields.io/badge/Webflow%20API-v2-blue)
![License](https://img.shields.io/badge/license-MIT-blue)

## Features

- **Auto-detection** - Displays all classes currently applied to selected elements
- **Full Responsive Merge** - Preserves styles across all 7 breakpoints (xxl, xl, large, main, medium, small, tiny)
- **Pseudo-state Support** - Maintains all 14 pseudo-states (hover, focus, active, pressed, visited, etc.)
- **One-click Merge** - Combines all class properties into a single class
- **Custom Naming** - Name your merged class anything you want
- **Duplicate Prevention** - Validates against existing class names
- **Property Count** - Shows total properties merged across all contexts

## Use Cases

Perfect for:
- Consolidating multiple utility classes into semantic classes
- Simplifying component styling during refactoring
- Merging inherited styles from multiple sources
- Creating standalone classes from complex class combinations
- Cleaning up legacy multi-class patterns

## Installation

### Manual Installation

1. Download `class-merger.zip`
2. Extract the files:
   - `index.html`
   - `style.css`
   - `functionality.js`
   - `webflow.json`
3. Follow [Webflow's Designer Extension installation guide](https://developers.webflow.com/docs/getting-started)

### File Structure

```
class-merger/
├── index.html          # Main app interface
├── style.css           # App styling
├── functionality.js    # Core logic and API calls
└── webflow.json        # Extension configuration
```

## How to Use

1. **Select an Element** - Click any element in the Webflow Designer
2. **View Classes** - The app displays all classes applied to that element
3. **Enter New Name** - Type a name for your merged class
4. **Click Merge** - The app creates a new class with all combined properties
5. **Done!** - The new merged class is automatically applied to your element

## Technical Details

### API Integration

- Uses Webflow Designer API v2
- Leverages `getStyles()` and `getProperties()` methods
- Processes 98 unique breakpoint/pseudo-state combinations per class
- Creates styles via `createStyle()` and applies with `setProperties()`

### Merge Process

The extension:
1. Extracts all CSS properties from each class
2. Iterates through all breakpoints (7) and pseudo-states (14)
3. Merges properties (later classes override earlier ones)
4. Creates a new style with all combined properties
5. Applies the merged class to the selected element

### Properties Merged

All CSS properties are merged including:
- Colors (background, text, borders)
- Typography (font-family, size, weight, line-height)
- Spacing (padding, margin)
- Layout (display, position, flexbox, grid)
- Effects (opacity, transforms, transitions)
- And many more...

## Browser Compatibility

Works in all modern browsers that support:
- Webflow Designer
- ES6+ JavaScript
- CSS Variables

## Performance

- Efficient batch processing of breakpoint/pseudo combinations
- Non-blocking async operations
- Element tracking prevents unnecessary UI rebuilds
- Typical merge time: 2-5 seconds depending on class complexity

## Limitations

- Processing time increases with number of classes (98 context checks per class)
- Combo classes are not specially handled
- Only creates new classes (does not modify existing classes)
- Requires manual property inspection if debugging is needed

## Version History

### Version 1.0.0 (Current)
- Initial release
- Full responsive merge across all breakpoints
- All pseudo-state support
- Custom class naming
- Duplicate name validation
- Loading state indicators
- Real-time element monitoring

## Support

For issues, questions, or feature requests:
- Check [Webflow Designer API Documentation](https://developers.webflow.com/designer/reference)
- Review the code in `functionality.js` for implementation details

## Development

### Requirements
- Webflow Designer access
- Text editor
- Basic understanding of JavaScript and Webflow Designer API

### Local Development
1. Clone/download the repository
2. Edit files as needed
3. Test in Webflow Designer
4. Package and deploy

### Key Files
- **index.html** - UI structure and layout
- **style.css** - Dark theme styling matching Webflow Designer
- **functionality.js** - All API interactions and merge logic
- **webflow.json** - Extension metadata and configuration

## Credits

Built for the Webflow community to simplify class management and improve workflow efficiency.
MIT License - Feel free to modify and use in your projects.

---

**Made with ❤️ for Webflow Designers**
