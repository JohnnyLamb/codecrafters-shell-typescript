import { createInterface } from "readline";
import * as fs from "fs";
import * as path from "path";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
});

rl.prompt();
rl.on("line", (command: string) => {
  if (command === "exit") {
    rl.close();
    return;
  }
  else if (command.startsWith("echo ")) {
    console.log(`${command.slice(5)}`);
    rl.prompt();
    return;
  }
  else if (command.startsWith("type ")) {
    const cmd = command.slice(5);
    const builtins = ["type", "echo", "exit"];
    
    if (builtins.includes(cmd)) {
      console.log(`${cmd} is a shell builtin`);
    } else {
      const paths = process.env.PATH ? process.env.PATH.split(path.delimiter) : [];
      let found = false;
      
      for (const dir of paths) {
        const fullPath = path.join(dir, cmd);
        if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
          try {
            fs.accessSync(fullPath, fs.constants.X_OK);
            console.log(`${cmd} is ${fullPath}`);
            found = true;
            break;
          } catch (e) {
            // Ignore if not executable
          }
        }
      }
      
      if (!found) {
        console.log(`${cmd}: not found`);
      }
    }
  }
  else {
    console.log(`${command}: command not found`);
  }
  rl.prompt();
});



