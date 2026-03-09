import { createInterface } from "readline";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
});






rl.on("line", (line) => {
  if (line === "exit") {
    rl.close();
    return;
  }
  else if (line.startsWith("echo ")) {
    console.log(`${line.slice(5)}`);
    rl.prompt();
    return;
  }
  else {
    console.log(`${line}: command not found`);
  }
  rl.prompt();
});

rl.prompt();

