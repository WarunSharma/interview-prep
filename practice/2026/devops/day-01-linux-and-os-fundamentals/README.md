# Day 1: Linux and Operating System Fundamentals

## Goal

Understand the environment where applications execute: the shell, filesystem, users,
permissions, processes, and environment variables.

## Lab files

- `server.js` is a small local HTTP server for the process and environment-variable
  exercises. It uses only Node.js built-ins.

## 1. Explore the shell and filesystem

From this directory, try:

```bash
pwd
ls -la
whoami
mkdir -p scratch
touch scratch/permissions.txt
cat scratch/permissions.txt
find . -maxdepth 2 -type f
```

Use `less` to inspect a file and `grep` to find text in it. The shell reads commands
and starts programs; the terminal is the interface where you interact with the shell.

## 2. Inspect file permissions

```bash
ls -l scratch/permissions.txt
chmod 600 scratch/permissions.txt
ls -l scratch/permissions.txt
chmod 644 scratch/permissions.txt
```

The first `chmod` gives the owner read/write access and removes access for other users;
the second restores owner read/write and group/other read access. `chown` changes
ownership and often requires elevated privileges. Do not use `sudo chown` for this lab.

## 3. Start, inspect, and stop a process

In one terminal:

```bash
node server.js
```

The server prints its PID and listens only on `127.0.0.1`. In a second terminal, from
this directory:

```bash
ps aux | grep '[n]ode server.js'
pgrep -f 'node server.js'
curl http://127.0.0.1:3000
```
You can use `ps` or `pgrep` to find the PID of the server process.
Compare the PID from the server with the process listing. Stop only that process using
the PID printed by the server:

```bash
kill <PID>
ps -p <PID> -o pid=,command=
```

`kill` sends a signal (SIGTERM by default); it does not mean the process is forcibly
terminated in every case. A process is a running program with its own PID and resources.
Threads are execution paths within a process that share its memory.

## 4. Try environment variables

Stop any server still running before changing the port.

An inline assignment is passed to just that command:

```bash
PORT=4000 node server.js
```

In another terminal, confirm it responds on port 4000:

```bash
curl http://127.0.0.1:4000
```

You can also export a variable for commands started from the current shell:

```bash
export PORT=4000
echo "$PORT"
printenv PORT
node server.js
```

A shell variable that has not been exported is not inherited by child processes.
An `.env` file is just a file; Node.js does not automatically load it without
additional runtime support or code.

## Reference commands

```bash
ps aux                 # inspect processes
top                    # monitor processes (press q to quit)
df -h                  # inspect filesystem space
free -m                # Linux: inspect memory
```

`free -m` is Linux-specific; on macOS, use `vm_stat` to inspect memory statistics.

## Check Your Understanding

1. **What is the difference between the kernel, an operating system, a shell, and a terminal?**

   **Answer:**
   - **Kernel:** The core part of the operating system that manages hardware resources and system calls.
   - **Operating system:** The software that manages computer hardware and software resources, providing services for computer programs.
   - **Shell:** A command-line interface that allows users to interact with the operating system by executing commands.
   - **Terminal:** A program that provides a text-based interface to the shell, allowing users to input commands and view output.

2. **What is a PID, and how did you verify you stopped the correct process?**

   **Answer:** A PID (Process ID) is a unique identifier assigned to each running process in the operating system. I verified I stopped the correct process by comparing the PID printed by the server with the PID listed in the process listing obtained using `ps` or `pgrep`. After sending the kill signal, I checked if the process was still running using `ps -p <PID> -o pid=,command=` to confirm it had exited.

3. **What is the difference between a shell variable and an exported environment variable?**

   **Answer:** A shell variable is a variable that is defined within the shell and is only accessible within that shell session. An exported environment variable, on the other hand, is a variable that has been marked for export, making it available to child processes started from that shell. Exported variables can be accessed by any program or script executed from the shell, while shell variables cannot.

4. **What do `chmod` and `chown` change?**

   **Answer:** `chmod` changes the permissions of a file or directory, while `chown` changes the ownership of a file or directory.

5. **What happens to a process when it exits or crashes?**

   **Answer:** When a process exits normally, it releases its resources and terminates. If a process crashes, it may terminate unexpectedly, potentially leaving resources allocated or in an inconsistent state. In both cases, the operating system cleans up the process's resources, but a crash may require additional handling to ensure system stability.

## Completion

- [x] I can explain the basic Linux concepts above.
- [x] I started the Node server, found its PID, and stopped that exact process.
- [x] I ran the server with a different `PORT` and explained how it received the value.
- [x] I can describe what I observed without relying on the commands as a script.

### Notes

Record confusing output, corrections, and answers to the check-your-understanding
questions here.
