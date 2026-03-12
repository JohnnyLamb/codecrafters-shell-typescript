import { createInterface } from "readline";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
});

rl.prompt();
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
  else if (line.startsWith("type")) {
    line.split(' ')
    if (line.split(' ')[1] === "type" || line.split(' ')[1] === "echo" || line.split(' ')[1] === "exit") {
      console.log(`${line.split(' ')[1]} is a shell builtin`);
    }
    else {
      console.log(`${line.split(' ')[1]}: not found`);
    }

    console.log(`${line}: command not found`);
  }
  else {
    console.log(`${line}: command not found`);
  }
  rl.prompt();
});



