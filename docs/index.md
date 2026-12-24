# Guide

Noaam is the layer between your agents and the apps, files and machines you
work with. It keeps everything for one job together, lets agents work with each
other and with your apps, and remembers what was done. This guide shows how to
use each part. The [vision](/vision/) says where it's going.

It's free and needs macOS 14 or later on Apple silicon:
[download the latest version](/download). The iPhone app is
[on the App Store](https://apps.apple.com/app/noaam/id6846743918).

1. [Get started](#get-started)
2. [See what needs you](#see-what-needs-you)
3. [Find anything with ⌃⌘P](#command-palette)
4. [Run agents on another machine](#remote-machines)
5. [Connect your own apps](#connect-your-apps)
6. [Answer from your phone](#noaam-on-iphone)
7. [Let agents run agents](#agents-running-agents)
8. [Organize your work](#organize-your-work)
9. [Know what you did](#the-journal)
10. [Talk to it](#voice)
11. [Let it use other apps](#app-control)
12. [Settings and shortcuts](#reference)

## Get started

### Installing

Open `Noaam.dmg` and drag Noaam into Applications. Noaam is signed and
notarized by Apple, so it opens like any other app.

On first launch a setup panel asks where your code is, which of the
repositories found there to show, which sessions belong in Noaam (under
those folders, only in the chosen repositories, or everywhere), which
tools you use and whether to keep a [journal](#the-journal). The tools found
on your Mac start ticked. Nothing is scanned or started until you finish.

### Words this guide uses

| | |
|---|---|
| **Folder** | A real directory, nested as on disk. Its kind is *Repository* (main checkout of a repository you show), *Worktree* (one of its linked worktrees) or *Directory* (anything else holding items). |
| **Item** | One thing you work on inside a Folder: a Claude Code or Codex session, a VS Code workspace, a shell, a page. The session or file stays where its tool keeps it; Noaam only remembers where that is. |
| **Tool** | A kind of Item: Claude Code, Codex, Agy, opencode, Pi, VS Code, Neovim, Ghostty, TextEdit, your browsers. Each says what its Items point to, how they can be shown and how existing ones are found. |
| **Presentation** | How an Item is shown: an embedded terminal, an embedded web view, the tool's own app, or docked beside Noaam. |
| **Discovery** | How Noaam finds the Items a tool already has, so you don't import anything. |
| **Space** | The Items of one task, whatever folders they are in: a session, its browser page, its editor. Shown as a list or as tiles side by side. |
| **Settled** | Hidden from the sidebar. Nothing is deleted. |

## See what needs you

### The sidebar

The sidebar shows your work in one of three ways. Pick one with the switch at the
bottom:

- **Spaces** groups it by what you're working on. Your [Spaces](#spaces-and-tiles)
  are the headings, whatever folders their Items are in, and everything else is
  under Other items. Drag Items between them.
- **Folders** is what's on disk: the folders you pointed Noaam at, with your
  repositories, their worktrees and the Items that ran in each. Right-click a
  folder to create a worktree there. A new profile starts here unless you chose
  Spaces during setup.
- **Recent** is one flat list of every Item, newest activity first, with its folder
  under the title: the view for following agent runs.

The rest works in all three:

- **Order.** Stable (folders by name, Items in the order you made them;
  drag Items and Spaces to rearrange) or by recent activity, in the View
  menu at the bottom of the sidebar. That menu also holds Collapse, Hide
  Settled and Show Tools; the bar itself keeps **+**, Scan and Search.
- **Search** (⌃⌘F, or the search icon at the bottom). Filters what the
  sidebar shows, fzf-style: titles count most, then the folder path and
  Space, then status, URL, branch and a session's first prompt. When nothing
  matches, it looks for what you may have meant. ↑↓ move through matches,
  Return opens one, Esc clears and closes. To find something the sidebar
  doesn't show, use the [command palette](#command-palette).
- **Filter by tool.** Show only some tools, for example only VS Code.
- **Jump around.** ⌃⌘[ and ⌃⌘] go back and forward through every row you
  visited.
- **Settle** what is done (⌃⌘K). A Folder goes quiet when its last Item is
  settled; ⌃⌘⇧H shows everything again. Settings › Sidebar › Automatic
  settling does it for sessions that haven't been active for a while. It's
  off until you turn it on.
- **Remove from Noaam** takes an Item out of the tree. It never deletes the
  session, transcript, worktree, files or page it pointed at.
- **Auto-hide** (⌃⌘S) gives the content the full width; touch the window's
  left edge and the sidebar slides in over it.

### Status

Every row says what its tool is doing, in words and in colour:

| Mark | Meaning |
|---|---|
| coral, on a coral row | needs you: "Needs your permission", or a question |
| amber | to read: it finished while you were looking elsewhere; looking at it clears it |
| blue ring | working ("Probably working" when Noaam is guessing) |
| grey | open and idle |
| hollow | closed |
| red | crashed |

Under each root folder's heading (PROJECTS, say), a line counts what needs you,
what is working and what is to read. Click "needs you" to jump to that
item. A selected Space has its own bar with its tile count and Settle Space.

Claude Code, Codex, Agy, shells and editors come set up. For any other
tool, one JSON file teaches Noaam where to listen: a window title, a
status file, a hook, or a script in any language. **Why This Status?** in
an Item's menu shows which source decided, and **Mark as Read** clears it.
When you quit, Noaam asks only if a terminal is busy, and says why.
[How status works, and how to add a tool →](status.md)

### Questions in the window

Noaam has no dialogs. When it needs to ask something, a card appears at
the bottom of the window and the rest of the window keeps working. Return
answers with the main button, Escape cancels. That covers quitting with
busy terminals, Remove, Rename…, New Space, New Worktree, Unload anyway,
Why This Status? and a web page's alert or confirm. In Settings ›
Profiles, naming, renaming and deleting a profile happen in the list itself.

## Find anything with ⌃⌘P {#command-palette}

Press ⌃⌘P and type a few letters of a session, folder, repository or Space.
You'll find settled items too, whatever the sidebar shows. ↑↓ move through the
results, Return opens one, ⌘Return opens it beside the current pane.

With nothing typed, ⌃⌘P Return takes you back to the previous item. Do it again
to come back.

**Find a conversation.** Type something you or the agent said. Under In
conversation you'll see the matching sessions, each with the line. Return opens
the session. It doesn't scroll to the match.

- Type at least three letters. `trans` finds "transcript". All the words have
  to be in the same message. Put `"an exact phrase"` in quotes.
- A typo in a name is fine: `invocie` finds "Investigate the invoice timeout".
  When you search conversations, spell the words as they appeared. Commands and
  tool output are left out.
- It searches Claude Code, Codex and Agy. On remote machines it searches the
  Claude Code conversations copied to your Mac.

**Commands.** Type `>` for the menu commands you can use in the pane you came
from, each with its shortcut. `@` finds Spaces and `#` finds branches.

**Start something.** New Session in… asks where, then which tool. New Terminal
in… asks where. New Worktree in… asks for a repository and a branch name. A web
address opens as a page.

Press ⇥ on a result to see what you can do with it without opening it. ⌫ in an
empty field goes back a step.

Settings › Shortcuts › Shortcuts you can change gives the palette another key.
Conversation search is on by default. The first time, Noaam indexes your
sessions in the background, newest first. You can search while it works. The
index stays on your Mac and records which words are in which message. Turning
off Settings › Storage › **Search in conversations** deletes it.

## Run agents on another machine {#remote-machines}

Run Claude Code, Codex or a shell on a Linux machine over ssh. The machine gets
its own row in the sidebar, and what runs there keeps working while your Mac
sleeps.

In Settings › Remote machines, type `you@machine` or a name from
`~/.ssh/config`. Noaam shows what it will install. Press **Set Up**, pin a
folder on that machine and choose it in the composer.

[Requirements, permissions and what works there →](remote.md)

## Connect your own apps {#connect-your-apps}

Noaam doesn't replace your editor, file browser or spreadsheet. It puts the real
app beside your agent and gives the agent a list of what it can ask that app.
It's the idea behind MCP, applied to the app you have open, without a server to
write.

Turn on Settings › Overview › **Teach your agents Noaam** first, so your agents
know to look for the list.

### Apps that are ready to connect

- **"What does this do?"** In Settings › Tools › VS Code › Selection, turn on
  **Let agents ask what is selected**. Select a function in VS Code and ask the
  agent beside it. It gets the file, the line numbers and the text, unsaved
  changes included. With nothing selected it gets the line your cursor is on.
  The switch installs a small VS Code extension. It answers only Noaam on this
  Mac, only when an agent asks. Turning it off removes it.
- **"Show me where X is defined."** The agent opens that line in the VS Code
  you have for that repository or worktree. Your typing stays where it was, and
  this works with the switch above off. An editor in another Space stays there.
  With none open, Noaam opens one beside the agent if Settings › Tools › VS Code
  › Remote control › **Start new items** is on. Try it yourself: `noaam open
  src/main.swift:120`. For another editor, set **Arguments to open a file at a
  line** under Own app.
- **"Tell me about the selected file."** Select a file in
  [Finder docked beside the agent](#items), and the agent gets its full path. To
  see what an agent would get, run `noaam selection` in the terminal beside it.
  For another app, set Settings › Tools › *the tool* › Own app › **Command that
  says what is selected**. For Numbers, that's `/usr/bin/osascript -l JavaScript
  "$NOAAM_SCRIPTS/numbers.js"`: the agent gets the sheet, the range and the
  values.
- **"Show me that file in Finder."** The docked Finder window can go to a file
  and select it. Allow it in Settings › Tools › Finder › What an agent can ask ›
  **Allow the ones that change something**.

What you selected is never written to the journal.

### Connect another app

If a script or a command line can reach the app, you can connect it:

1. Add the app in Settings › Tools › + if it isn't there yet, and open it beside
   your agent.
2. In Settings › Tools › *the tool* › **What an agent can ask**, add a question: a
   short name (`page`), a sentence that says what it answers ("which page is
   shown"), and the command that answers it.
3. If the question takes something, such as a page number, the command gets it as
   `"$1"` and on standard input.
4. If it changes something in the app, mark it so. It stays off until you turn on
   **Allow the ones that change something**.

Then ask your agent in your own words. It runs `noaam ask` to read the list and
`noaam ask page` to ask. Run them yourself in the terminal beside the app to see
what it gets. This works for apps on this Mac, not for items on a remote machine
or from the iPhone.

## Answer from your phone {#noaam-on-iphone}


The iPhone app shows the items, folders and Spaces from Noaam on your Mac,
with what needs you at the top, and lets you answer from the phone. Get it [on the App Store](https://apps.apple.com/app/noaam/id6846743918). To try new versions early, join the
[TestFlight beta](https://testflight.apple.com/join/c5WV6Duc).

**Pairing.** On the Mac, Settings › Phone › **Allow paired phones**, then
**Pair a Phone…** shows a code; scan it with Noaam on the iPhone (`noaam
phone pair` prints the same code in a terminal). A code works once, within
ten minutes. **New Code** beside a paired phone pairs it again, and pairing
again with the same Mac and profile replaces the old pairing. **Unpair**
cuts a phone off.

**Reaching the Mac.** On the same network the phone finds the Mac by
name. Away from home, use [Tailscale](https://tailscale.com) on both; the
phone's Macs tab says whether it's connected over the local network or
over Tailscale, and Settings › Phone on the Mac says when Tailscale isn't
connected.

What the phone shows:

- **Inbox**: what needs you, then what's working, what's to read and the
  rest of today. "Nothing needs you" under its title when nothing does.
- **Folders**: your folders in the order of the Mac's sidebar, each with
  what needs you first, then the rest, newest first.
- **A Space as on the Mac**: on an item, swipe sideways and the tile beside
  it follows your finger in. The bar at the top shows the
  Space's items in order, with the shown one in the middle; tap one to go
  there, or tap the title (or pinch) to see the whole layout with each
  item's latest words. When an item further along needs you, the line under
  the bar says so. A folder or a list Space works the same way, in the
  sidebar's order. This needs Noaam 0.1.23 or later on the Mac.
- **An item**: its **Conversation** (both sides, with the agent's steps
  folded between replies) or its terminal's **Screen**, live and in the
  same colours as on the Mac. Pictures you pasted into Claude Code or Codex
  show as thumbnails in your message, and pictures Claude Code sends you
  show large in its reply; tap one to see it full screen, zoom, swipe to the
  next or share it. Wide tables and code blocks scroll sideways. Looking at an item on the phone marks it
  read, as looking at it on the Mac does. **↓** jumps to the end of a
  conversation, and a message you send shows Sending, Sent, or Not sent
  with **Retry**. A session that is not running keeps its message box:
  sending starts it on the Mac, and the message goes once it is ready.

What it can do, as far as each tool's **Remote control** allows (Settings
› Tools › *the tool* › Remote control on the Mac, each switch off until
you turn it on):

- **Reply** to a session, **stop** a turn, and answer **yes or no** to a
  permission prompt. The phone shows what the agent asks the way its
  terminal shows it: the file it wants to write, the command it wants to run.
- **Answer Claude Code's questions.** When Claude Code asks with its
  question tool, the phone shows the question with Claude's own options and
  their explanations; tap one. **None of these** lets you answer in your own
  words when Claude offers it. Several questions go one at a time, then a
  review to submit.
- **Start** a new session, terminal or VS Code in any folder on your Mac, or next to
  the shown item with ⋯ › **New item beside this one**. **Show on the Mac** (⋯)
  brings a Space up on the Mac.
- **Run a command** in a terminal (Remote control for the Terminal tool).
- **Open VS Code Here** on a VS Code item: the VS Code running on your Mac,
  full screen, with the files, the editor, the iPhone keyboard and the
  terminal. It's off until you turn on Settings › Tools › VS Code › Remote
  control › **Open on a paired phone**, because VS Code reaches everything on
  the Mac. It opens with its side bars closed; the Explorer icon shows the
  files.
- **Settle** an item (⋯ › Settle). It goes back to the item you showed
  before.
- **Talk** to an item: on an item with an empty message box, the button
  where Send is becomes **Talk**. See [Talk to it](#voice).

**Security.** Each phone makes its own key and keeps it on the phone; the
Mac's key is in its keychain, and `phone.json` holds only public keys.
Every connection uses fresh keys, so a recording stays unreadable even if a
key leaks later, and nothing about the Mac is said to a phone before it
proves its key. The phone asks for Face ID when it opens or comes back after
two minutes, and before it sends a command to a terminal (Macs › Require
Face ID turns it off).

## Let agents run agents {#agents-running-agents}


An agent in a Noaam terminal can start other sessions, send them work and
wait for their replies, through the `noaam` command. Inside a terminal
Noaam started, `$NOAAM_ITEM` is that item's own id. Each command needs
Remote control allowed for the tool it acts on (Settings › Tools › *the
tool* › Remote control).

```
noaam start --beside "$NOAAM_ITEM" --title "Builder" --set model=sonnet --wait claude . - < plan.md
noaam start --beside <builder id> --split below --set model=opus --wait claude . "Review the uncommitted diff"
noaam send --wait <builder id> - < review.md
```

- `--wait` on `start`, `send` and `answer`, and `noaam wait <id>`, return
  once the turn is over, with the whole reply on stdout. The exit status
  says how it ended: 0 done, 2 needs you (it prints the question), 3 timed
  out (`--timeout S`; `noaam wait` picks up the same turn), 4 closed. `--json` gives everything as one object.
- `--beside <id>` puts the new item in that item's Space, tiled beside it
  (`--split right|below|left|above`); a tiled Space is made when it has
  none. `--title` names it.
- `noaam start` doesn't change what you're looking at: the item starts out
  of sight, and a tile added to the Space you're viewing doesn't take the
  keyboard. `--select` shows it.
- A message sent to an item whose terminal isn't running starts it out of
  sight and is sent once it's ready.
- `-` as the message reads it from stdin. `noaam read --full` gives
  replies whole, `noaam settle <id>` settles an item.
- Agents that keep no transcript Noaam can read (such as Agy) can be read
  too: the reply comes from Noaam's own terminal.

**A model per item.** `noaam start --set model=opus claude …` starts Claude
Code (or Codex) on that model, and the item keeps it every time it resumes.
Without `--set` the tool's own default applies. Noaam keeps no list of
models, so a new one works the day it comes out. To allow only some, add
`"variables": {"model": {"values": ["opus", "sonnet"]}}` to the tool in
`config.json`.

To start several sessions as one group, give each `noaam start` the same
`--space "<name>"`. The first makes the Space and the others join it. It
can't be combined with `--beside`.

**Teach your agents Noaam** in Settings › Overview puts the skill that
explains these commands where Claude Code, Codex and Agy read their skills,
and the `noaam` command in `~/.local/bin`. Noaam keeps both up to date. For
another agent, set its folder in Settings › Tools › *the tool* › What it is
› Skills folder.

## Organize your work

### Items

- **The header** above an item is one slim bar: icon, title, status and
  place. Hover over the title for the full path, where it runs and the
  session id. Its buttons are icons (Terminal, Native app, Docked, + and
  Settle); hover over one for its name and shortcut.
- **Claude Code, Codex, Agy and opencode sessions** appear on their own, from
  each tool's own session index, filed under the folder they ran in (for
  Claude Code, the folder it last moved to with `/cd`). Selecting one
  resumes it in an embedded terminal.
- **New items.** ⌃⌘N (or **+** at the bottom of the sidebar) opens the
  composer: type, pick the tool and where it lives, ⌘↵. An agent starts in
  its own terminal with your text as its first message; a terminal takes it
  as its name, a browser as its address. Where browses the disk, so any
  directory can take an Item, and can make a new worktree or Space on the
  way. Clicking a folder opens it; **Here** at the top picks the folder
  itself, also one of your root folders (with a single root, Here is
  already at the top). File › New *tool* makes an Item of that tool right away.
  Settings › Shortcuts › New items sets what ⌃⌘N opens (the composer or a
  tool) and what ⌃⌘T, ⌃⌘\ and ⌃⌘⇧\ open (the shown item's tool or a chosen
  one). A new item starts in the shown terminal's current directory, after
  any `cd`.
- **Start from a terminal.** A Noaam terminal (zsh) turns into the tool you
  run in it. Press Return on a command whose program is one of your tools
  and the terminal becomes that tool's item in its place (its tile, its
  Space), in the directory you were in. A terminal tool (Claude Code, Codex,
  Agy, opencode, Neovim…) runs exactly what you typed, flags and all:
  `claude --resume …`, `claude --continue`, `agy`, `nvim notes.md`; Noaam
  picks up the session's id from the line or once the tool reports it, so the
  item resumes it later, and resuming a session that already has an item
  brings that item here. A workspace tool opens on the folder named or here
  (`code .`, `code ~/Git/app`), a page tool on its address
  (`open https://…`). The program is compared as a file, so an alias (`code`
  for `code-insiders`) or a link counts. `cd ~/Git/app && codex` starts a Codex Item in that
  folder. Pipes, other lists, redirections and
  anything that isn't one of your tools run in the terminal as usual. Each
  tool decides in Settings › Tools › What it is › **Take over a terminal**,
  on by default. Your zsh setup loads first, unchanged; terminals already
  running get it when they restart, and other shells (bash, fish) run
  everything themselves.
- **Real terminals.** Embedded terminals are Ghostty's own engine: your
  theme, GPU rendering, native scrollback. ⌘F finds in the terminal. Drop a
  file or a screenshot thumbnail onto one to paste its path; Claude Code
  turns an image path into an attachment.
- **Terminal history survives.** Terminals keep what they printed. Reopen
  one after the process died, Noaam quit or the Mac restarted, and the old
  output comes back before the tool starts again, embedded or in Ghostty.
  Docking and undocking keep it too. Claude Code, Codex and opencode start
  with it off, since resuming a session prints the conversation again; turn
  it on per tool with Settings › Tools › Keep terminal history.
- **Terminals take commands.** `noaam send <id> <command>` (and the
  phone's Run a command box) types a command at a shell's prompt and
  presses Return, but not while a command runs or something half typed
  waits there. A terminal that is still starting gets it at its first
  prompt. `noaam interrupt <id>` sends ⌃C. Both are off until you allow them
  in Settings › Tools › Terminal › Remote control.
- **VS Code** opens embedded (VS Code's own local web server) or as your
  desktop VS Code. The embedded one starts bare: turn on Backup and Sync
  Settings once from its account menu to bring your extensions and settings
  along.
- **Pages** open embedded with a URL bar that loads addresses, searches
  everything else and suggests pages you visited (⌘L focuses it, ⇧⌘C copies
  the address, ⌘F finds), or in a specific browser. Clicking into a login
  field opens the macOS Passwords panel; Noaam stores nothing.
- **Docked** puts the tool's real window beside Noaam: Noaam narrows to its
  sidebar, the app fills the rest, and the two move together. Undock gives
  Noaam its width back. Needs Accessibility permission the first time.
- **Finder beside your agent.** Add it in Settings › Tools › + › Finder. Then
  pick Finder from a session's **+** menu to open its folder beside it, or
  choose Finder and a folder in the composer. Each Item gets a Finder window of
  its own. Noaam leaves yours alone, and closes only its own when it quits.
  macOS asks once whether Noaam may control Finder.
- **Files.** A spreadsheet, PDF or text file can have its own row in the sidebar
  and open beside your agent. It needs a tool for its app. For TextEdit:

  1. Settings › Tools › + › **Blank tool**. Set **An item points to** to *A file
     on this Mac*.
  2. Under Own app, use the command `/usr/bin/open` with the arguments
     `-a TextEdit {file}`.
  3. Turn on **Offer Docked**, put TextEdit under **App to dock**, and set **New
     items open as** to *Docked*.
  4. Set **File types it opens** to `txt md`, or leave it empty for any file.

  Then drop a file from Finder on a folder, Space or Item in the sidebar, or
  choose one in the composer. The file stays where it is. If you move or rename
  it, **Choose File…** tells Noaam where it went. Removing the Item leaves the
  file alone.
- **Open elsewhere.** ⌃⌘E hands the current pane to its own app: Ghostty,
  the VS Code app, your browser.
- **Move to…** (right-click an Item) puts it in another folder or Space,
  with the composer's place picker; it starts there from then on (a
  running Item keeps its directory until it restarts). On for the Claude
  Code, Codex, opencode, VS Code, Neovim, Terminal and browser tools; turn
  it on for your own in Settings › Tools.
- **Hidden items unload when quiet.** Terminals and pages you aren't looking
  at stop after a while, or past a number kept loaded, and come back when
  shown: the session resumes with its history, the page reloads. Anything
  typed and not yet sent is kept, and so are shells. Set per tool in
  Settings › Tools › When hidden.

### Spaces and tiles

A Space groups the Items of one task under a named row.

- **New Next to This.** Looking at a session and want a browser next to it?
  Click **+** in the pane header (or right-click the row) › New Next to This
  › Browser. The two share a new Space, split side by side. **Add to Space
  Only** adds an Item without splitting.
- **Drag to tile.** Drag an Item from the sidebar onto the right panel: near
  an edge, a highlight shows the half it will take; drop to split. The two
  become one row in the sidebar ("Fix tax rounding +1"), also inside a Space
  whose other Items stay a list. Drag a
  tile by its icon or title to another edge to move it, drag the dividers
  to resize. The empty part of a header and the top of the sidebar move
  the window, as does ⌘-dragging a title. The layout is saved.
- **List or tiles.** Show as List keeps the group without tiles; Show as
  Tiles puts its Items side by side. To take an Item out of the tiles, drag
  its tile bar onto its folder in the sidebar, or right-click its row › Remove
  from Space. It keeps running.
- ⌃⌘⇧G makes a named Space around the selected Item. Items move between
  Spaces by drag and drop or Move to…

### Profiles

A profile is a whole set of folders, repositories, tools and sidebar
settings with its own tree, for keeping work and personal apart. Each
profile opens as a Noaam of its own, with its own window, Dock icon and
⌘-Tab entry (the icon carries its name), so several run side by side. Web
views are not shared: each profile has its own cookies and sign-ins, so a
work login never shows in the personal one. A new profile starts with the
setup panel; a duplicate starts with the original's settings. Manage them in
Settings › Profiles or App menu › Profile.

## Know what you did {#the-journal}


Each profile keeps a journal, one file per day, so you and your agents can
look up what you worked on and for how long. It records:

- which Items were shown and focused, and when
- the app in front, and optionally its window's title (a page or a
  document name; uses the Accessibility permission docking asks for)
- whether you were typing or clicking (not the keystrokes, it's not a
  keylogger)
- screen lock, display and system sleep
- commits and branch switches in your repositories and worktrees, also those
  made while Noaam was closed
- when each agent's turns start and end, and pages visited in web panes

For agent sessions it keeps a pointer into the files your agents already
write (Claude Code's session file, Codex's rollout) at each turn, so a
reader can look up what was said there.

The journal stays on your Mac, in the profile's folder. Finished days are
compressed. Settings › Journal turns it off, sets how long it's kept
(forever by default) and how finely input is sampled.

#### Asking it

The `noaam` command reads the journal, even with Noaam closed, and asks the
running Noaam about its Items. It's on the path of Noaam's own terminals.
Settings › Overview › **Teach your agents Noaam** also puts it in
`~/.local/bin`, for your other terminals.

```
noaam spans --ev item.focus --since monday --by repo --gap 300
```

sums the time each repository had focus this week, counting only time
within five minutes of input. `noaam --help` lists every command, and
`noaam events` explains every journal line.

You rarely need to type it yourself. With **Teach your agents Noaam** on,
your agents know how to use it, so ask them in plain words: *"make me a timesheet of my hours
this week, by project"*, *"what did I do yesterday?"*, *"write my standup"*.

## Talk to it {#voice}


Talk to Noaam is a voice for one of your agent sessions. Press ⌃⌥Space,
say what you want, and it goes to that session as an ordinary message; its
reply is read back to you. The conversation stays in the session's own
transcript, so you can scroll it, type into it or resume it later. The
voice can do whatever the session can: its tools, the accounts you
connected to it (mail, calendar…), and your other items through the
`noaam` command.

To set it up:

1. Settings › Voice: turn on **Talk to Noaam**.
2. Under Provider, paste an OpenAI API key and press Save. It's kept in
   Noaam's app files, readable only by you. The default provider, OpenAI
   Live (GPT-Live), costs about $0.05 a minute, billed by OpenAI. OpenAI
   Realtime and Gemini Live are there too.
3. Pick the session to talk to: right-click a Claude Code or Codex item ›
   **Use as Voice Assistant**, or choose it under Settings › Voice › Talk
   to. Otherwise it's the item selected when you press the key. It needn't
   be open; Noaam starts it in the background.
4. Press ⌃⌥Space, wait for the pop, and talk. Press it again to stop; a
   quiet spell ends it too.

While it works:

- The voice says it's on it and keeps you posted: it hears the agent's
  steps, so "how's it going?" gets a real answer. It stops the moment you
  talk over it.
- When the agent asks to run something, the voice reads you the command.
  Say "yes" or "no"; anything else and it asks again.
- What you say while the agent is busy goes in right away.
- If you were halfway through typing in the session, Noaam sets your draft
  aside (Claude Code's ⌃S stash) and puts it back after.
- With Settings › Voice › Alerts on, the voice tells you during a
  conversation when another item needs you or finishes, and what it asked
  or said. It says nothing when no conversation is open.

Answering prompts and sending to items other than the assistant need
Settings › Tools › *the tool* › Remote control, where each command is off
until you allow it. The same commands are on the command line: `noaam
send`, `answer`, `interrupt`, `start` and `read`.

What the voice heard and said is in the journal (`noaam journal --ev
voice`). Audio goes to the provider only while a conversation is open.

**From the iPhone.** Turn on Settings › Voice › iPhone › **Talk from
paired phones** on the Mac (OpenAI Live only). On an item with an empty
message box, tap **Talk**: the box turns into the voice, with **Mute** and
**End** beside it, and a small bar above the tabs keeps the conversation
while you look at other items. The phone carries the sound; your Mac keeps
the key and passes what you say to the item.

- It goes on with the screen off or in another app. The lock screen and
  the Dynamic Island show it, with Mute and End, and Yes and No when the
  item asks something. A phone call pauses it; pressing an AirPods stem
  mutes it.
- Say "Talk to Noaam" to Siri, or add Talk to Noaam to Control Center, to
  talk to the item you talked to last.
- Hold **End** and pick **Continue on the Mac**: the Mac takes over,
  listening, and knows what was said.
- What you said shows in the conversation as your words, marked Spoken.
- The phone's own quiet time: Macs › Voice › **Stop listening after**.

Limits: the session must run in Noaam's own terminal, not a docked
window; only one profile gets ⌃⌥Space at a time; and Gemini Live is less
tested than OpenAI Live.

## Let it use other apps {#app-control}

App control does what you say in whatever app is in front. Turn it on in
Settings › App control, press ⌃Space and say something like "open Chrome,
search for flights to Dubai, scroll down". It does each part as soon as
you've said it, with a cursor of its own, so yours stays where it is.

- Moving your mouse pauses it. Stop, or Esc twice, ends it.
- Before it presses Send, Delete or Buy it waits three seconds, so you can
  stop it.
- Click your words at the top of the screen to type instead.
- What it can't do goes to your voice assistant's session.

It needs the OpenAI key from Settings › Voice and the Accessibility
permission. OpenAI gets what you say and the text and buttons of the window
it's working in, and bills your key. Settings › App control has a daily
spending cap.

## Settings and shortcuts {#reference}

### Settings

⌘, opens Settings. It edits the profile's `config.json`, which stays
readable and hand-editable.

| Page | What it holds |
|---|---|
| Profiles | every profile, Switch, Duplicate, Rename, Delete, New profile |
| Overview | Teach your agents Noaam, the scan interval, every source a scan uses and what it found last time, which found items to keep |
| Repositories | where to look for repositories, and which ones show |
| Sidebar | per folder kind its icon and when it stays visible, pinned folders, order, sidebar mode, automatic settling |
| Tools | add ready-made tools from **+** (Claude Code, Codex, Agy, opencode, Pi, VS Code, Neovim, Terminal, TextEdit, Finder, browsers) or define your own: commands, how existing items are found, how they open, status, remote control, what an agent can ask, when hidden, keep terminal history, ask before quitting, whether items can move to another folder, icon |
| Terminal | theme and font size of embedded terminals; a dark theme keeps the window navy, a light one follows macOS |
| Web | default page zoom, search engine, URL bar history |
| Shortcuts | every keyboard shortcut, and the command palette's own key |
| Storage | every path, what it holds and its size on disk, Search in conversations, Check storage |
| Phone | let paired phones in, Pair a Phone…, the paired phones with New Code and Unpair, whether Tailscale is connected |
| Voice | Talk to Noaam, the provider, its voice and API key, which item to talk to, spoken alerts, talking from paired phones |
| App control | the switch, what it needs, and a daily spending cap |
| Remote machines | add a Linux machine over ssh, its folders, open ports, updates |
| Journal | keep a journal, how long, window titles, input sampling |
| Updates | Automatic, Notify only or Off, and Check Now; the same for every profile |

Noaam checks for updates once a day. With Automatic it downloads them in
the background and installs when you quit, or right away if you click
Restart in the strip above the sidebar's bottom bar. Notify only says an
update is out and waits for you to click Install. Off only checks when you
pick Noaam › Check for Updates… What's new in the strip, or Help › What's
New in Noaam, opens the [changelog](changelog.md).

Noaam keeps a small JSON file for each Folder and Item under
`~/.config/noaam`.

### Keys

Noaam's own commands are ⌃⌘ plus a key, the same wherever the focus is.
Plain ⌘ keys belong to the focused pane, so a terminal or web page keeps its
own shortcuts.

| Key | Action |
|---|---|
| ⌃⌘N | New…: the composer (also the + at the bottom of the sidebar), or a new item of the tool set in Settings › Shortcuts › New items |
| ⌃⌘T | New Session Here: a new item of the shown item's tool (or the tool set in Settings › Shortcuts), right of it when the Space is tiled |
| ⌃⌘\ | Split Right: the same new item, in a tile right of the shown one |
| ⌃⌘⇧\ | Split Down: the same new item, in a tile below the shown one |
| ⌃⌘⌥R | rename |
| ⌃⌘K | settle or unsettle; settling goes back to the item shown before |
| ⌃⌘⇧H | show or hide settled entries |
| ⌃⌘P | command palette: go to anything, run any command, find what was said |
| ⌃⌘F | search the sidebar |
| ⌃⌘⇧R | scan now |
| ⌃⌘⇧- | collapse or expand all |
| ⌃⌘⇧G | new Space around the selected Item |
| ⌃⌘⇧] / ⌃⌘⇧[ | next / previous row |
| ⌃⌘← → ↑ ↓ | the tile on that side in a tiled Space, or the item above or below in a list; a small map of the group shows where you went |
| ⌃⌘[ / ⌃⌘] | back / forward through the rows you visited |
| ⌃⌘E | open the current pane in its own app |
| ⌃⌘O | Overview: every item in the shown item's Space (or its folder) as a card with a live look at its screen or page; type to narrow, arrows and Return to open, Escape to leave |
| ⌃⌘S | sidebar always shown or auto-hide |
| ⌃⌥Space | start or stop talking to Noaam |
| ⌃Space | start or stop App control, when it's on |
| ⌘, | Settings |
| ⌘+, ⌘-, ⌘0 | zoom the terminal font or the page |
| ⌘F, ⌘G | find in the terminal or page |
| ⌘L, ⇧⌘C | focus the URL bar, copy the page address |
| ⌘R | reload the page |

---

Made by Conformal Link. Feedback, ideas and bug reports:
[start a discussion](https://github.com/conformal-link/noaam-site/discussions),
or pick Help › Send Feedback… in Noaam. Help › Noaam Guide opens this page.
