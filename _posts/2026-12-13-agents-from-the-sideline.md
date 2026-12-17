---
layout: post
date: 2026-12-13 18:00:00 +0100
title: Answering Claude from the side of a football pitch
seo_title: "Answering Claude Code from an iPhone, on the side of a football pitch"
description: "Noaam's iPhone app, in beta, puts your coding agents on your phone. Ana answers Claude Code's questions between corner kicks, and one Claude Code session runs two other agents for her."
lede: Ana's agents used to spend Saturday mornings waiting for her. Now they wait about a minute.
keywords: ["Claude Code on iPhone", "Claude Code mobile", "remote control coding agents", "multi-agent", "AI coding agents", "Codex", "Agy", "iPhone app", "Noaam"]
image: /assets/shots/phone-inbox.webp
---

Ana is a contract frontend developer in Lisbon. On weekdays she works for
clients. On Saturdays she works on two side projects: `quill`, a small
static blog generator she maintains, and `tidepool`, the tide and surf
forecast her surf club uses. Her son plays football from nine to twelve,
and she spends most of that time on the side of the pitch.

## The questions were the problem

She starts agents before she leaves the house. For a while that worked
badly. Claude Code is good at asking before it guesses: which RSS
version, how many posts in the feed, full text or a summary. Those are
good questions, and each one stops the session until somebody answers.
She would get home at half past twelve to three sessions that had done
ten minutes of work and then asked something.

She tried answering over SSH from her phone. Claude Code's question is a
menu drawn in a terminal, and on a phone keyboard, with a ball flying past,
picking option two was harder than it sounds.

## How it's set up

Noaam on the Mac has a new page, **Settings › Phone**. She turned on
**Allow paired phones**, pressed **Pair a Phone…** and scanned the code
with Noaam on her iPhone. At home the phone finds the Mac on the Wi-Fi by
itself. At the pitch it goes through Tailscale, which she already had on
both.

Then she chose what the phone may do, per tool, under **Settings › Tools ›
Claude Code › Remote control**: answer questions, send messages, start new
sessions. Each switch starts off.

## Saturday

At ten past nine the phone shows one session that needs her, in coral at
the top of the Inbox. Under it, five that are working and one that
finished.

<figure class="phones">
  <div>
    <a href="{{ '/assets/shots/phone-inbox.webp' | relative_url }}"><img src="{{ '/assets/shots/phone-inbox.webp' | relative_url }}" width="1206" height="2622" data-css-width="300" alt="The Inbox on the iPhone: RSS feed in quill needs you; five sessions are working, among them Swell arrow: build and Tide chart tooltip; one is to read." loading="lazy"></a>
    <a href="{{ '/assets/shots/phone-question.webp' | relative_url }}"><img src="{{ '/assets/shots/phone-question.webp' | relative_url }}" width="1206" height="2622" data-css-width="300" alt="Claude Code asks which RSS version quill should write, with three options and an explanation under each, and None of these below." loading="lazy"></a>
  </div>
  <figcaption>The Inbox, and the question it was waiting on, with Claude's own options.</figcaption>
</figure>

The RSS session in `quill` is asking the first of three questions. The
phone shows them the way Claude wrote them: the question, the options and
the explanation under each. She taps RSS 2.0. The second question comes
up (twenty posts), then the third (full text), then a summary of all three
to submit. The session carries on before the kick-off whistle.

On the Mac she'd see the same session tinted coral in the sidebar, under
a line at the top that counts what needs her.

## One agent running the other two

The `tidepool` change that morning is the swell arrow on each spot card.
It pointed the wrong way and had no test. Before leaving she started one
Claude Code session, the planner, and gave it the job of getting it built and reviewed
by two others:

> Get the swell direction arrow on the spot cards built and reviewed by
> two other agents, through Noaam's `noaam` command. Don't write the code
> yourself.

That session ran `noaam start --beside "$NOAAM_ITEM" --set model=sonnet --wait`
to start a builder in a tile next to itself, and waited for its reply.
When the builder was done, it started a reviewer below it on Opus with
the diff, waited again, and sent the review back to the builder
with `noaam send --wait`: six things to fix, and one it said needed no
change.

<figure>
  <a href="{{ '/assets/blog/ana-agents.webp' | relative_url }}"><img src="{{ '/assets/blog/ana-agents.webp' | relative_url }}" width="2480" height="1560" alt="On the Mac: a Space in tidepool with three Claude Code tiles. On the left the planner's summary of what the builder and the reviewer said; top right the builder's reply with its tests; bottom right the reviewer's numbered findings." loading="lazy"></a>
  <figcaption>What she'd have seen on the Mac: the planner on the left, the builder and the reviewer it started on the right.</figcaption>
</figure>

At half time she opens the planner on the phone and reads its summary:
what the builder did, what the reviewer found, and what the builder fixed
after the review. The steps each agent took are folded between the
replies, so the reply is what she reads first.

<figure class="phones">
  <div>
    <a href="{{ '/assets/shots/phone-conversation.webp' | relative_url }}"><img src="{{ '/assets/shots/phone-conversation.webp' | relative_url }}" width="1206" height="2622" data-css-width="300" alt="The planner's conversation on the phone: the reviewer's points, then what the builder fixed after the review." loading="lazy"></a>
    <a href="{{ '/assets/shots/phone-screen.webp' | relative_url }}"><img src="{{ '/assets/shots/phone-screen.webp' | relative_url }}" width="1206" height="2622" data-css-width="300" alt="A terminal's Screen on the phone: the git log of tidepool and a clean type check, with npm run build typed in the Run a command box." loading="lazy"></a>
  </div>
  <figcaption>The planner's summary, and a terminal in tidepool with the next command typed in.</figcaption>
</figure>

She doesn't take an agent's word for a green build, so she opens a plain
terminal in `tidepool` and switches to its **Screen**. It's the Mac's
terminal, live and in her theme's colours. She runs the type check from
the phone's **Run a command** box, then the build. Face ID asks first,
because it's a command going to her Mac.

One line in the arrow's tooltip reads oddly to her. She opens VS Code
from the phone. It's the VS Code running on her Mac, full screen on the
phone, with the files, the editor and the terminal, through the same
encrypted link. She fixes the word and goes back to the match.

## What she changed

She used to start fewer agents on Saturdays, to keep the questions down.
Now they ask what they need to, and she answers from wherever she is. The
review step she used to skip, because it meant another session to babysit,
now runs on its own.

## Also in 0.1

The phone came with a redesign of the Mac app, and a few other things:

- **A calmer window.** Navy in dark mode, ivory in light. Every row says
  its status in words, coral for what needs you, blue for working and amber
  for what's to read.
- **No more dialogs.** Rename, New Space, Remove and quitting with a busy
  terminal ask in a card at the bottom of the window. The rest of the
  window keeps working.
- **Terminals take commands.** `noaam send` types a command at a shell's
  prompt, and only when the prompt is free. The phone uses the same thing.
- **Agents that run agents.** `noaam start --beside … --wait`, `noaam wait`
  and `noaam send --wait` return the whole reply once the turn is over.
- **A model per session.** `--set model=opus` sticks to that session
  every time it resumes.
- **Agy** has a preset in Settings › Tools › +, and Claude Code, Codex and
  Agy get their own icons.
- **0.1.3** makes VS Code on the phone load faster: about 16 MB the first
  time instead of 38, kept on the phone after that.

The iPhone app is in beta: [join it on TestFlight](https://testflight.apple.com/join/c5WV6Duc). The Mac app
is [free to download](/download); the [changelog](/docs/changelog.html) has
every change.
