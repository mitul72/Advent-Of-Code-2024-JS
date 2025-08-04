import fs from "fs";
import path from "path";
import readline from "readline";

// Create readline interface for user input
let rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Function to get available days
function getAvailableDays() {
  const days = [];
  const entries = fs.readdirSync(".", { withFileTypes: true });

  for (const entry of entries) {
    if (entry.isDirectory() && entry.name.startsWith("day_")) {
      const dayNumber = entry.name.replace("day_", "");
      const dayPath = path.join(entry.name, `day_${dayNumber}.js`);

      // Check if the day's solution file exists
      if (fs.existsSync(dayPath)) {
        days.push(parseInt(dayNumber, 10));
      }
    }
  }

  return days.sort((a, b) => a - b);
}

// Function to run a specific day's solution
async function runDay(day) {
  const dayDir = `day_${day.toString().padStart(2, "0")}`;
  const dayFile = path.join(
    dayDir,
    `day_${day.toString().padStart(2, "0")}.js`
  );

  try {
    console.log(`\n<� Running Advent of Code 2024 - Day ${day} <�\n`);

    // Import and run the day's solution
    const solution = await import(`./${dayFile}`);

    // Try to run the solution (assuming it exports a main function or runs immediately)
    if (typeof solution.default === "function") {
      await solution.default();
    } else if (solution.main && typeof solution.main === "function") {
      await solution.main();
    } else if (solution.run && typeof solution.run === "function") {
      await solution.run();
    } else {
      console.log("Solution loaded successfully!");
    }
  } catch (error) {
    console.error(`L Error running day ${day}:`, error.message);
  }
}

// Main function to display menu and handle user input
async function main() {
  console.log("<� Advent of Code 2024 <�");
  console.log("========================\n");

  const availableDays = getAvailableDays();

  if (availableDays.length === 0) {
    console.log(
      "No solution files found. Create day_XX/day_XX.js files to get started!"
    );
    rl.close();
    return;
  }

  console.log("Available days:");
  availableDays.forEach((day) => {
    console.log(`  ${day}. Day ${day}`);
  });

  console.log("\nCommands:");
  console.log("  - Enter a day number to run that day's solution");
  console.log('  - Type "exit" or "quit" to exit');
  console.log('  - Type "list" to show available days again\n');

  const askForInput = () => {
    rl.question("Select a day to run: ", async (answer) => {
      const input = answer.trim().toLowerCase();

      if (input === "exit" || input === "quit") {
        console.log("\n<� Happy coding! <�");
        rl.close();
        return;
      }

      if (input === "list") {
        console.log("\nAvailable days:");
        availableDays.forEach((day) => {
          console.log(`  ${day}. Day ${day}`);
        });
        console.log("");
        askForInput();
        return;
      }

      const dayNumber = parseInt(input, 10);

      if (isNaN(dayNumber)) {
        console.log('L Please enter a valid day number, "list", or "exit".\n');
        askForInput();
        return;
      }

      if (!availableDays.includes(dayNumber)) {
        console.log(
          `L Day ${dayNumber} is not available. Available days: ${availableDays.join(
            ", "
          )}\n`
        );
        askForInput();
        return;
      }

      rl.close();
      await runDay(dayNumber);
      
      // Small delay to ensure stdin settles
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Recreate readline interface after day solution completes
      rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
      });
      console.log("\n" + "=".repeat(40) + "\n");
      askForInput();
    });
  };

  askForInput();
}

// Run the main function
main().catch(console.error);

export { main, runDay, getAvailableDays };
