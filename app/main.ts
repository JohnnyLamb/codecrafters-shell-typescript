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
  if (line.startsWith("echo ")) {
    console.log(`echo ${line}`);

    rl.prompt();
    return;
  }
  console.log(`${line}: command not found`);
  rl.prompt();
});

rl.prompt();

