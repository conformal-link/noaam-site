# Run agents on another machine

Run Claude Code, Codex or a shell on a Linux machine and see it in Noaam
beside the sessions on your Mac.

Close your laptop halfway through a turn and the agent keeps working. When you
open it again, Noaam catches up on what happened.

## What you need

- Linux on x86_64 or aarch64, with glibc 2.34 or newer: Ubuntu 22.04,
  Debian 12, Red Hat 9 or later.
- A login there with ssh. You don't need root, and the machine needs no
  internet access for Noaam itself.
- To run Claude Code or Codex there, install it and sign in on the machine
  first. Noaam doesn't copy your credentials.

## Add a machine

**This Mac will be able to run any command on the Linux machine as the user you
log in as.** Use your own account. There's no need for root.

1. Settings › Remote machines: type what you give ssh, `you@machine` or a name
   from `~/.ssh/config`.
2. Noaam logs in and shows what it will do. Press **Set Up**. Your Mac
   downloads `noaam-server`, checks its checksum and copies it to
   `~/.local/share/noaam-server` on the machine. Noaam connects through ssh and
   opens no port there.
3. In the machine's row, pin a folder.
4. Start a session there from the composer (⌃⌘N): pick the tool, then that
   folder.

You can also add the machine from a terminal with
`noaam host add you@machine`.

The server starts with the machine, as a systemd user service. If there's no
systemd, or your account can't run a service while logged out, Noaam starts it
when it connects. The machine's row tells you which.

Noaam uses your Mac's own ssh, with your keys, agent and jump hosts. If ssh
asks something (a new host key, a password, a code), the question shows in
Settings and your answer is never kept.

If Noaam can't find a tool, check that it's on your login `PATH` there. You can
set another command or environment variables for that machine in Settings ›
Remote machines.

## What works there

- **Status and journal.** Items show working, needs you and to read like the
  others. What happened while the Mac was away comes in when it's back.
- **Restarts.** When the machine or `noaam-server` restarts, your sessions
  reopen and wait for you once Noaam reconnects. A turn cut short
  says **Interrupted**. Shells reopen in their old folder, below their old
  output. Settings › Tools › Terminal › **Come back after its machine
  restarts** turns this off per tool. Servers older than 0.1.39 need
  one update first.
- **Files, folders and pictures.** Drop them on an item, or paste copied ones
  with ⌘V. Noaam copies them to the machine and types their new paths. You
  press Return. They stay in `~/.local/state/noaam-server/drops/` there until
  you delete them.
- **`localhost` links.** ⌘-click one in a remote terminal. Noaam forwards the
  port to `127.0.0.1` on your Mac and opens the page. Sign-ins that come back to
  `localhost` work too, if the port is free on your Mac. Settings › Remote
  machines lists the open ports, with Close.
- **Conversations.** Noaam copies Claude Code's transcripts to
  `~/.claude/projects` on your Mac as they grow, so you can still read and
  search them when the machine is gone. Codex's stay on the machine for now.
- **iPhone.** Remote items show on your iPhone too. The phone still goes
  through your Mac, so leave it awake. Start new ones on the Mac.

## Updates

If a feature needs a newer server, Noaam tells you. Choose **Update** in
Settings › Remote machines. The new version takes over
once the terminals there have ended. **Update Now** doesn't wait, and first
names what it ends.

## Stopping and removing

Quitting Noaam or unloading an item leaves its tool running on the machine.
To end it, pick **Stop on** *the machine* in the item's menu. **Remove** in
Settings › Remote machines takes the machine out of Noaam and asks whether
`noaam-server` should go from it too.

To take a Mac's access away from the other end, run
`~/.local/share/noaam-server/current/noaam-server forget <mac>` on the machine.

## Without ssh from this Mac

On the machine, download the file for its processor from
[the latest release](https://github.com/conformal-link/noaam-site/releases/latest)
(its name starts with `noaam-server-linux-x86_64` or
`noaam-server-linux-aarch64`) and unpack it. Run `./noaam-server install --listen <address>`
and then `./noaam-server pair`, and paste the link it prints in Settings ›
Remote machines. The link works once, for ten minutes. To update a server
added this way, install the new one there, or add the machine again over ssh.

## Not yet

- Web pages, VS Code and docked apps on the machine.
- Showing its Git repositories and worktrees as such. You can pin their folders.
- Moving a session between the machine and your Mac.
