---
layout: post
date: 2026-12-17 16:00:00 +0100
title: Every coding agent wants to move in
seo_title: "Every coding agent wants to move in: Claude Code, Codex and Agy side by side on Mac and iPhone"
description: "AI coding tools keep shipping their own terminal, editor and chat box. Noaam 0.1 runs Claude Code, Codex and Agy in your own terminal, side by side with your editor, filed by repo and worktree, on your Mac and your iPhone."
lede: Each one shows up with its own terminal, its own editor and a chat box, and asks you to work inside it. We kept our tools and built the part that was missing.
keywords: ["Claude Code", "Codex", "Agy", "AI coding agents", "agentic coding", "multi-agent orchestration", "parallel coding agents", "git worktrees", "terminal", "Claude Code on iPhone", "agent manager", "macOS", "Noaam"]
image: /assets/blog/rw-loop.webp
---

Open a new AI coding tool and count what comes in the box. A terminal. An
editor, often a fork of one you already use. A diff viewer, a browser pane,
a task board, and a chat window on top of all of it. Each piece is a fair
attempt at something you already own, and the whole thing would like to be
the app you spend your day in.

We've tried a lot of them. A week in, we're always back in our own
terminal and our own editor, the ones we've spent years setting up, and the
new tool has become one more window to keep track of.

## Three ways to move in

**The AI IDE.** Fork an editor, glue a chat panel to it, call it a
workflow. It's a decent editor right up until you want an agent it doesn't
ship with.

**The wrapper.** A web UI that runs your coding CLI behind the curtain and
redraws its chat in a window of its own. Every new feature of the CLI
reaches you whenever the wrapper gets around to supporting it.

**The vendor remote.** Your agent's maker lets you check on it from your
phone. That's great until your work is split across Claude Code, Codex and
Agy, and finding the one that's waiting for you takes three apps.

## What was actually broken

The tools were fine. Claude Code is good, Codex is good, Agy is good. VS
Code, Neovim and Ghostty are good. What broke was keeping track of them.

By lunch a repo has sessions from two or three agents, a worktree with a
review running in it, an editor, a terminal tailing logs and a handful of
browser tabs. Nothing on the Mac knows which of them belong together, or
which one has been sitting on a permission prompt for twenty minutes.

Noaam is that missing layer, and it stays out of the rest. Your agents run
in their own CLIs, on your Mac, on your own subscriptions. There's no
account and no telemetry, and everything Noaam knows sits in small JSON
files in `~/.config/noaam`. Delete it and your sessions, worktrees and
files are exactly where they were.

## What's in 0.1

We shipped Noaam 0.1 over the last few days, twenty-eight releases of it
between 0.1.0 and 0.1.27. Here's what came out of it.

### Everything side by side, live

Every agent session, terminal, editor and web page is filed under the
folder, repository or worktree it belongs to. Put the ones that go
together in a Space and they sit side by side as tiles: Claude Code on the
left, the page it's building on the right, VS Code below. Each tile is the
real tool, running.

<figure>
  <a href="{{ '/assets/shots/hero.webp' | relative_url }}"><img src="{{ '/assets/shots/hero.webp' | relative_url }}" width="2400" height="1572" alt="Noaam on the Mac: a Space with Claude Code adding a tooltip to Tidepool's tide chart, the live page and VS Code." loading="lazy"></a>
  <figcaption>One task, one Space. Every tile is the real app.</figcaption>
</figure>

<kbd>⌃⌘\</kbd> splits right and <kbd>⌃⌘⇧\</kbd> splits down, with a new
session of the same tool in the folder you're in. Drag a tile by its icon
or title to move it. <kbd>⌃⌘</kbd> and an arrow jump between tiles, and
<kbd>⌃⌘O</kbd> lays out the whole Space as live cards when you want to see
which agent is stuck without opening any of them.

When you're done with something, <kbd>⌃⌘K</kbd> settles it. It drops out of
sight, you land back on what you were looking at before, and nothing is
deleted.

### A terminal that turns into the tool

Most of our lost agent sessions started as "let me just open a terminal".
So now a Noaam terminal becomes whatever you run in it. Type `claude` and
press Return, and the terminal turns into a Claude Code session, in the
same tile, filed under the folder you were in. Same with `codex`, `agy`,
`code .` and `nvim notes.md`.

<figure>
  <video src="{{ '/assets/blog/rw-terminal.mp4' | relative_url }}" poster="{{ '/assets/blog/rw-terminal-poster.webp' | relative_url }}" width="1920" height="1080" autoplay muted loop playsinline></video>
  <figcaption>Type <code>claude</code>, get a Claude Code session in the same tile.</figcaption>
</figure>

Noaam goes by the program that would actually run, so aliases count, and
arguments too: `claude --resume …` turns into that session, and Noaam
remembers it so the item resumes it next time. Pipes, redirects and
everything else run in the terminal as usual. It works in zsh, and each
tool has its switch under Settings › Tools › Take over a terminal.

### Agents from different vendors, running each other

Multi-agent, as the vendors sell it, means more copies of their own agent.
In Noaam, any agent in a Noaam terminal can start other agents next to it,
send them work and wait for their answer through the `noaam` command, and
it doesn't care who made them.

We gave Agy, Google's Antigravity CLI, one sentence: read the design doc
and run a build-and-review loop, Claude Code on Opus builds it, Codex
reviews the diff, three rounds at most. Agy opened Opus in a tile beside
itself, handed it the design and waited. Eight minutes later Opus was done,
and Agy opened Codex below it. Codex approved the diff in round one, Agy
ran the tests itself, 36 of 36 passing, and told us what changed in each
file. Nobody touched the mouse.

<figure>
  <a href="{{ '/assets/blog/rw-loop.webp' | relative_url }}"><img src="{{ '/assets/blog/rw-loop.webp' | relative_url }}" width="2400" height="1350" alt="Three tiles: Agy top left with its summary of the loop, Claude Code on Opus on the right with what it built, Codex below Agy with its review and verdict." loading="lazy"></a>
  <figcaption>Agy runs the loop, Opus builds, Codex reviews.</figcaption>
</figure>

Agy did all of that itself: `noaam start --beside` to open each tile,
`--wait` to get each reply, `noaam send` to pass a review back when there is one. You can
pick the model per session with `--set model=opus`, and it sticks every
time the session resumes. An agent can drive the others only after you
allow it for the tool it drives, in Settings › Tools › Remote control.
One switch in Settings › Overview teaches all of them the `noaam` command:
it puts Noaam's skill where Claude Code, Codex and Agy read their skills,
and keeps it up to date.

### Your Spaces on your phone

Noaam on iPhone shows your Spaces laid out as on the Mac. Swipe from the
Claude Code session to VS Code to the page it's building, open VS Code full
screen, or tap the title to see the whole layout. Every session on the Mac
is in one inbox too, Claude Code, Codex and Agy alike, with what needs you
on top. When Claude Code asks a question, you get the options Claude wrote
and tap one.

<figure class="phones">
  <div>
    <video src="{{ '/assets/shots/phone-space.mp4' | relative_url }}" poster="{{ '/assets/shots/phone-space-poster.webp' | relative_url }}" width="600" height="1304" data-css-width="300" autoplay muted loop playsinline aria-label="A Space on the iPhone: swiping from the tooltip session to VS Code full screen, to the Tidepool page, then the whole layout."></video>
    <a href="{{ '/assets/shots/phone-reply.webp' | relative_url }}"><img src="{{ '/assets/shots/phone-reply.webp' | relative_url }}" width="1206" height="2622" data-css-width="300" alt="Talking to the tooltip session from the phone: the spoken question, marked Spoken, and Claude's answer." loading="lazy"></a>
  </div>
  <figcaption>Your Space as on the Mac, and a session you talked to from the phone.</figcaption>
</figure>

Press Talk on a session and talk to it, then lock the phone and put it in
your pocket. The lock screen and the Dynamic Island keep the conversation,
with Yes and No when the agent asks something, and "Talk to Noaam" to Siri
picks it up again. You can also write to a session that isn't running:
Noaam starts it on the Mac and delivers the message once it's ready.

The phone talks straight to Noaam on your Mac, over your Wi-Fi at home and
over Tailscale when you're out, encrypted, with its own key. Answering,
sending and starting are each off until you allow them on the Mac. The
iPhone app is in beta: [join it on TestFlight](https://testflight.apple.com/join/c5WV6Duc).

### Talk to all of them

Press <kbd>⌃⌥Space</kbd> and you're talking to one of your Claude Code or
Codex sessions, and that session can reach all the others. "What are my
sessions up to?" gets you where each one stands. "Tell ledgerline yes"
answers the prompt over there. When another session asks for permission
or finishes, the voice tells you. It's optional, and it needs your own
OpenAI or Gemini key.

## Get it

Noaam is free, for macOS 14 and later on Apple silicon, signed and
notarized by Apple. [Download it](/download), and if it saves you time,
[buy us a coffee](https://github.com/sponsors/conformal-link). The
[changelog](/docs/changelog.html) has every one of the twenty-eight
releases.
