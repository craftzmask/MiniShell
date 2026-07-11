import { createInterface } from "readline";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
});

rl.prompt();

rl.on("line", (line) => {
  const [command, ...args] = line.split(" ");

  switch (command) {
    case "exit": {
      process.stdin.unref();
      return;
    }
    case "echo": {
      console.log(args.join(" "));
      break;
    }
    default:
      console.log(`${line}: command not found`);
  }

  rl.prompt();
});
