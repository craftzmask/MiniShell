import { createInterface } from "readline";

const builtInCommands = ["exit", "echo", "type"];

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
    case "type": {
      if (builtInCommands.includes(args[0])) {
        console.log(`${args[0]} is a shell builtin`);
      } else {
        console.log(`${args[0]}: not found`);
      }
      break;
    }
    default:
      console.log(`${line}: command not found`);
  }

  rl.prompt();
});
