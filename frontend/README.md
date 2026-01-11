# Frontend Structure

This directory contains the organized frontend files for the FitTrack application.

## Directory Structure

```
frontend/
├── css/
│   ├── main.css          # Main stylesheet
│   ├── components.css    # Component-specific styles
│   └── dark-mode.css     # Dark mode styles
├── js/
│   ├── api.js            # API service layer
│   ├── auth.js           # Authentication logic
│   ├── dashboard.js      # Dashboard functionality
│   ├── food.js           # Food logging
│   ├── exercise.js       # Exercise logging
│   ├── water.js          # Water tracking
│   ├── profile.js        # Profile management
│   ├── modals.js         # Modal system
│   ├── utils.js          # Utility functions
│   └── app.js            # Main application entry point
└── index.html            # Main HTML file
```

## Setup

1. The frontend is currently embedded in the root `index.html` file
2. To use this organized structure, extract the CSS and JS from `index.html` into these files
3. Update `index.html` to reference these external files

## Benefits of This Structure

- **Better Organization**: Separated concerns make code easier to maintain
- **Performance**: Files can be cached separately by browsers
- **Collaboration**: Multiple developers can work on different files
- **Debugging**: Easier to locate and fix issues
- **Scalability**: Easy to add new features and modules

