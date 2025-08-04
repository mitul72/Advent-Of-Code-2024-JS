import readline from 'readline';

/**
 * Gets user input with optional default value and custom prompt
 * @param {string} prompt - The prompt message to display
 * @param {string} defaultValue - Default value to use if user provides no input
 * @param {boolean} useDoubleEnter - If true, requires double enter to use default (like original day_02 logic)
 * @returns {Promise<string>} - The user input or default value
 */
export async function getUserInput(prompt = "Enter input:", defaultValue = "", useDoubleEnter = false) {
  console.log(prompt);
  
  if (useDoubleEnter && defaultValue) {
    console.log("(press Enter twice to use default input)");
  }
  
  if (useDoubleEnter) {
    // Use the original day_02 logic for double-enter input
    let userInput = "";
    let blankCount = 0;

    for await (const chunk of process.stdin) {
      const line = chunk.toString().trim();
      if (line === "") {
        blankCount++;
        if (blankCount === 2) break;
      } else {
        userInput += line + "\n";
        blankCount = 0;
      }
    }

    return userInput.trim() === "" ? defaultValue : userInput.trim();
  } else {
    // Simple single-line input
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    return new Promise((resolve) => {
      rl.question("", (answer) => {
        rl.close();
        resolve(answer.trim() === "" ? defaultValue : answer.trim());
      });
    });
  }
}

/**
 * Gets multi-line input from user
 * @param {string} prompt - The prompt message to display
 * @param {string} defaultValue - Default value to use if no input provided
 * @param {string} endMarker - String that signals end of input (default: double enter)
 * @returns {Promise<string>} - The multi-line input
 */
export async function getMultiLineInput(prompt = "Enter multi-line input:", defaultValue = "", endMarker = "double-enter") {
  console.log(prompt);
  
  if (defaultValue) {
    console.log("(press Enter twice to use default input)");
  }
  
  let userInput = "";
  let blankCount = 0;

  for await (const chunk of process.stdin) {
    const line = chunk.toString().trim();
    if (line === "") {
      blankCount++;
      if (blankCount === 2) break;
    } else {
      userInput += line + "\n";
      blankCount = 0;
    }
  }

  return userInput.trim() === "" ? defaultValue : userInput.trim();
}

/**
 * Asks a yes/no question
 * @param {string} question - The question to ask
 * @param {boolean} defaultAnswer - Default answer if user just presses enter
 * @returns {Promise<boolean>} - True for yes, false for no
 */
export async function askYesNo(question, defaultAnswer = false) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  const defaultText = defaultAnswer ? "[Y/n]" : "[y/N]";
  
  return new Promise((resolve) => {
    rl.question(`${question} ${defaultText}: `, (answer) => {
      rl.close();
      const response = answer.trim().toLowerCase();
      
      if (response === "") {
        resolve(defaultAnswer);
      } else if (response === "y" || response === "yes") {
        resolve(true);
      } else if (response === "n" || response === "no") {
        resolve(false);
      } else {
        resolve(defaultAnswer);
      }
    });
  });
}

/**
 * Gets a number from user input
 * @param {string} prompt - The prompt message
 * @param {number} defaultValue - Default number if no input provided
 * @param {number} min - Minimum allowed value
 * @param {number} max - Maximum allowed value
 * @returns {Promise<number>} - The number input
 */
export async function getNumber(prompt = "Enter a number:", defaultValue = 0, min = -Infinity, max = Infinity) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return new Promise((resolve) => {
    const askNumber = () => {
      rl.question(`${prompt} `, (answer) => {
        if (answer.trim() === "") {
          rl.close();
          resolve(defaultValue);
          return;
        }
        
        const num = parseFloat(answer);
        if (isNaN(num)) {
          console.log("Please enter a valid number.");
          askNumber();
        } else if (num < min || num > max) {
          console.log(`Please enter a number between ${min} and ${max}.`);
          askNumber();
        } else {
          rl.close();
          resolve(num);
        }
      });
    };
    
    askNumber();
  });
}