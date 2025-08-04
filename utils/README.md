# Input Utils

This folder contains utility functions for handling user input in Advent of Code solutions.

## Usage Examples

```javascript
import { getUserInput, getMultiLineInput, askYesNo, getNumber } from '../utils/input.js';

// Simple input with default value
const name = await getUserInput("Enter your name:", "Anonymous");

// Multi-line input (like day_02 style with double-enter)
const data = await getUserInput("Enter data:", defaultData, true);

// Multi-line input (alternative method)
const multiLineData = await getMultiLineInput("Enter data:", defaultData);

// Yes/No questions
const shouldContinue = await askYesNo("Continue processing?", true);

// Number input with validation
const count = await getNumber("How many items?", 10, 1, 100);
```

## Available Functions

- `getUserInput(prompt, defaultValue, useDoubleEnter)` - General input with optional double-enter behavior
- `getMultiLineInput(prompt, defaultValue)` - Multi-line input collection
- `askYesNo(question, defaultAnswer)` - Yes/no questions
- `getNumber(prompt, defaultValue, min, max)` - Number input with validation

This eliminates the need to reimplement stdin handling in each day's solution.