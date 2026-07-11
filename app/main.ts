import { createInterface } from "readline";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
});

rl.prompt();

rl.on("line", (line) => {
  if (line.includes("exit")) {
    process.stdin.unref();
    return;
  }

  console.log(`${line}: command not found`);
  rl.prompt();
});
