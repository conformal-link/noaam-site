# Changelog

What changed in each release of Noaam, newest first.

## 0.1.42 — 2026-12-26 {#v0.1.42}

- **FreeCAD no longer quits while an agent builds a big model in it.** During a long build it answered Noaam's own question about its status too late, after Noaam had given up on it, and that ended FreeCAD, with whatever wasn't saved. Nothing to turn on; it holds for each FreeCAD opened from now on.
- **An app opened by Noaam no longer freezes when it has a lot to say.** An app that a tool opens by its command, such as FreeCAD, stopped answering once it had written about 64 KB of messages, as Noaam only read them after the app had ended. Noaam now reads them all along, and its log says whether an app ended by a signal or with an exit code, with its last words. Nothing to turn on.
- **Several apps beside your agent, and each keeps its place.** When an agent opened a second app beside itself, FreeCAD and then ParaView, both lost their place and only said "A docked window goes to the right of the tiles". Now an app that an agent or a helper starts joins the others on the right, below them, and none moves away. When they can't all fit, they lie like cards with the top of each in sight: choose an item in the sidebar and its app comes out in front. An app you drag somewhere it can't dock is the only one that says so. Nothing to turn on.
- **An agent can use FreeCAD, ParaView or Blender without taking over your screen.** An agent working in a Space you aren't looking at can start a model beside itself and ask about it, change it or test it (`noaam ask`). The app opens out of sight: what you have in front stays there, and so does the keyboard. Show the item, and that same window docks, with everything the agent did in it. Apps nobody asked for a while are closed again as set under *When hidden*, never with unsaved changes. Nothing to turn on, except in a Blender you added before: Settings › Tools › Blender › Compared with the default › Reset *Opens out of sight for an agent*. An adapter of your own needs an `unseen` command (`noaam guide`).
- **Your own site beside your agent: pick a button and ask why it looks wrong.** Open your site from this Mac (`localhost`) in a Browser item, click ⌖ in the pane's header (or ⌃⌘I), then the button. The click only picks it; nothing in the page is pressed. Then ask any agent beside it, Claude Code or Codex alike: "why is this off-centre?" It gets the element, the style rules that match it and what is around it, and can look at a picture of the page, its console errors and its failed requests. Nothing to turn on. To let agents also run JavaScript in the page, allow it in Settings › Tools › Browser › What an agent can ask. Other sites stay closed to agents until you name them there, under Sites.
- **An agent's work in the background is no longer cut off when you look elsewhere.** An item out of sight for 30 minutes was unloaded as soon as its turn was over, and a test, a build or a long run it had left going was stopped with it. Now it stays for as long as something runs, for Claude Code, Codex and any other tool, and the 30 minutes start when that ends. *Unload* in its menu, and quitting Noaam, name what still runs before they stop it; so do `noaam item` and `noaam wait`. Nothing to turn on; the time is in Settings › Tools › the tool › When hidden. If you had set that to *Never* because of this, you can set it back to *When quiet*.
- **An agent that wakes itself later is still there when it's time.** A Claude Code session in a `/loop`, or one that asked to be woken later or at set times, looks idle in between; out of sight for 30 minutes it was unloaded, and never woke. Now it stays until nothing is planned any more, and the 30 minutes start then. A job every Monday keeps its session loaded all week; *Unload* in the item's menu closes it, and says first until when it sleeps, as quitting Noaam does. `noaam item` says it too (`sleeping`). Nothing to turn on. If Claude Code's arguments in Settings › Tools have a `--settings` of your own, that one counts and Noaam doesn't hear of the plans: *Preset documentation* (Status › More) says what to add to it. Other tools can say it with `noaam-status sleeping`.
- **A message to another session always arrives, or you hear that it didn't.** `noaam send` could say ok to a session that Noaam was unloading in that same second, and the message was lost. The session now stays for it, or is woken to get it. Each message also starts the time to unload again, and an item a paired iPhone shows stays.
- **Design a part with your agent in FreeCAD, and test whether it holds.** Settings › Tools › + › FreeCAD, under Adapters that come with Noaam; then drop a `.FCStd` file on a folder in the sidebar. Click a face and say "make this 2 mm thicker": your agent changes the dimension behind it, as one undo step. Ask "will this hold at 9,000 rpm?" and it runs a stress test in FreeCAD, which you can go on using meanwhile. Changing and testing are off until you allow them: Settings › Tools › FreeCAD › What an agent can ask. It needs FreeCAD 26.3 (freecad.org), which is free.
- **An app you connect can do long work.** The guide (`noaam guide`) now says how an adapter starts a job of minutes, shows it as working and tells the agent when it is done, and how it gives the agent a picture of its view.
- **OpenFOAM and ParaView are ready-made tools: your agent runs a flow simulation and you watch the flow appear.** Settings › Tools › +, under *Adapters that come with Noaam*. An OpenFOAM item is a case folder: its pane shows how far the run is, the residuals and the forces, and an agent can start it, wait for it, stop it and read forces and torque. The answer says whether the run converged and why, and when it blew up it says that and gives no numbers. When more flows out than in, it calls the flow wrong. A ParaView item is a result file (`.foam`, `.vtu`, `.pvsm`): while the solver writes, the picture moves on by itself, and you can ask about the part you selected, or for a field, a slice, stream lines or a picture. Agents can't start a run or use Python in ParaView until you allow it, in Settings › Tools › OpenFOAM or ParaView › What an agent can ask. Both apps are free and installed by you: OpenFOAM-v2612.app or newer (Apple silicon, github.com/gerlero/openfoam-app) and ParaView 6 or later (paraview.org).
- **An agent with helpers keeps your view clear.** It puts beside itself only what you should look at with it, two or three things at most, such as the app that shows the result. Every other helper, run or log becomes an item of its own in the sidebar, where you see how it is doing. Nothing to turn on: Noaam updates what your agents know about it, if Settings › Overview › Teach your agents Noaam is on.

## 0.1.41 — 2026-12-25 {#v0.1.41}

- **iPhone: your Spaces, whatever folder they are in.** The Folders tab is now Browse, with a Folders | Spaces switch at the top. Spaces has a row for each one, in the Mac's order: what is going on in it and how many items. What needs you sits right under its Space with its question; one tap opens it. When the question is below the screen, "Needs you ↓" beside the title goes there. What is in no Space is under Other items at the end, with closed sessions behind one row. The first time, the phone opens on the view your Mac's sidebar is on; after that it keeps your choice, for each Mac and profile. It needs this version on the iPhone and on the Mac; with an older Mac app you have Folders as before.
- **iPhone: work inside a Space.** Tap a Space in Browse › Spaces, or in its folder: what needs you comes first, then what is to read, what is working and the rest, each with its folder. Items side by side on the Mac are one row, and a tap opens the one that needs you. Swiping left and right goes through all of the Space's items in the Mac's order, those side by side too, which it used to skip. The pencil beside the name starts an item in that Space, in its home folder, also when the Space is empty. Nothing to turn on; it needs this version on the Mac as well, and with an older one the phone works as before.
- **Pairing an iPhone by scanning the code with the Camera app no longer says "This code is expired or used".** It could say so although the pairing had worked, and connect only half a minute later. Nothing to turn on.
- **`noaam spaces` prints your Spaces as JSON.** In a terminal: every open Space in the Mac's order, with its items and splits, also those in a settled folder and the empty ones. An older iPhone app keeps working as it did with this Mac app.
- **A phone gets a third less when it connects or something changes.** The Mac no longer sends it details no phone app reads, so what you click on the Mac doesn't have it fetch everything again. The sidebar also sorts long lists faster. Nothing to turn on (phones are paired in Settings › Phone).
- **`noaam start --space` with the id of a Space that is gone says so.** It used to make a new Space named after the id.

## 0.1.40 — 2026-12-24 {#v0.1.40}

- **Numbers, Pages, Keynote, Preview and TextEdit are ready-made tools.** Settings › Tools › + adds them, those that are installed on your Mac. Their items are files: a spreadsheet, a letter, a PDF opens docked beside your agent, and you can ask about "these cells" or "the paragraph I selected". What an app can't tell your agent is said under the tool's selection command. macOS asks once whether Noaam may control Numbers, and once for Keynote; the others need no permission but Accessibility, which docking has already. TextEdit for text files is a second preset beside the note one; a TextEdit note tool you already have can now tell what you selected too.
- **Your agent can show you a cell.** Ask "show me the cell that's wrong" and the Numbers window beside it goes to that sheet and selects it. It comes with the Numbers tool; there is nothing to turn on (Settings › Tools › Numbers › What an agent can ask).
- **A dropped file that no tool opens is no longer ignored.** Drop one on the sidebar and a line above its buttons says so, with a button that adds the right tool and opens the file.
- **Double-click a file in docked Finder and it opens as the next pane.** A spreadsheet opens in Numbers right beside Finder and your agent, with nothing to arrange. It works for any app macOS opens the file in; select several files and press ⌘O, and each gets its own pane. Files you open from elsewhere stay where they are. It is on for the Finder tool (Settings › Tools › + › Finder); to turn it off, or on for another app that lists files: Settings › Tools › the tool › Own app › Open files as panes.
- **Docked apps that need more width get it.** Beside each other, an app that can't be as narrow as its tile (Preview, Numbers) now takes the room from its neighbour, and beside a terminal from Noaam, where it used to stick out over the screen's edge or the next window. Nothing to turn on.
- **Closing one docked window leaves the others docked.** The rest used to undock with it. The same when its app crashes or is killed, which used to leave an empty place. Select the closed one in the sidebar to open it there again.
- **Blender, Skim and Chrome beside your agent, ready to add.** Settings › Tools › + has them under Adapters that come with Noaam, with a fourth, Page: a page your agent writes, where you pick rows and ask about "these". Nothing of them runs until you add one. Skim tells your agent the passage you selected in a PDF, Blender the object you clicked.
- **Your agent can connect other apps.** Ask Claude Code or Codex in Noaam to "connect <app> to Noaam". It reads how with the new command `noaam guide`, writes a small folder of settings and scripts, and tells you when to add it in Settings › Tools › +. Agents learn of it from Noaam's skill (Settings › Overview › Teach your agents Noaam). The app has to be able to open a file, folder or address from a command.
- **Connect an app by dropping in a folder.** If somebody has made an adapter for an app (a folder with a `tool.json` and scripts), put it in `~/.config/noaam/adapters/`; Settings › Tools › + › Open Adapters Folder shows the place. The app then stands in the same menu, and one click adds it, with nothing to paste into `config.json`. From then on its commands run as you, so add only adapters you trust. It can't allow itself anything: what changes something stays off until you turn it on in the tool's page. One with a mistake is named below the tool list. With a newer version of the folder, "Compared with the default" at the top of the tool's page shows what is new, with Reset to take it. One with the name of an adapter that comes with Noaam is used instead of it.
- **Keep agents out of an app's windows.** For a browser, mail or anything private you dock beside an agent: Settings › Tools › the tool › Remote control › Agents get only what its commands answer. The tool's own selection command and questions still work; nothing else Noaam reads in that app's windows reaches an agent, App control or the journal, not even a title. It is off until you turn it on. It guides agents but isn't a wall: a program in a Noaam terminal shares Noaam's Accessibility permission. Going back to 0.1.39 or older turns it off.
- **A refusal no longer gives the window's title away.** When an app's selection command or question says it can't tell, the answer used to name the window. Noaam's debug log no longer has window titles either.
- **A page docks its own window.** Opening a page in your browser as Docked could take another window you opened in that same moment. In a browser that doesn't say which address a window shows, docking now takes a second longer.
- **Chrome beside your agent, only the sites you name.** Select a paragraph on a page and ask the agent beside it what it says; pages of other sites and private windows are refused without a name. Add it with Settings › Tools › + › Chrome, under Adapters that come with Noaam. Then write your sites into `NOAAM_SITES=""` in its three commands on the tool's page (Own app, and What an agent can ask); until you do, agents get nothing. Agents can open pages in it only after you allow it under What an agent can ask.
- **`noaam selection` prints everything an app says about what you selected.** If you connected an app of your own (Settings › Tools › a tool › Selection) and its script gives a page, an id or anything else beside the text, file or cells, your agent now gets that too. It used to see it only with `--json`. The other keys are one line of JSON. For lines of code in VS Code that line says where the selection starts and ends, to the character. There is nothing to turn on.
- **Closing a pane leaves the keyboard where it was.** With three or more panes in a Space, closing one left the keyboard in none of them until you clicked. Nothing to turn on.
- **New web panes no longer flash white in dark mode.** A VS Code pane, a page or a sign-in window has Noaam's own background until the page has drawn. Nothing to turn on.
- **`noaam selection` answers for every app beside your agent.** With Finder and Numbers both open there, asking about "these cells" made the agent's first try fail, because it had to name one of them. Now it gets what is selected in each, with its id. In `--json` the state is `several`, and each app's answer is in `panes`; the state `choose` is gone here. Nothing to turn on.
- **An app that takes long to start still docks.** Docking gave up after 10 seconds, too soon for the first launch of a big app. Now it waits while the app is starting, up to a minute. Nothing to turn on.
- **Noaam no longer quits when an agent reads a Numbers window.** `noaam surface`, which gives an agent the text and buttons of a docked app, ended Noaam when the app gave an element a position that is no number; Numbers does. Such an element now comes without a position. Nothing to turn on.
- **A file opened at a line in a new VS Code pane lands on that line.** When you had closed a VS Code pane with that file open a few minutes before, the new pane could show the file at its old line, and `noaam open` said it couldn't see the line. Nothing to turn on.

## 0.1.39 — 2026-12-24 {#v0.1.39}

- **Remote machines: add one by typing its ssh name.** Run Claude Code, Codex and shells on a Linux machine and see them in Noaam beside the ones on this Mac. Settings › Remote machines, then what you give ssh: `you@machine` or a name from `~/.ssh/config`. Noaam shows what it will do there and, once you press Set Up, installs its server, starts it with the machine and connects through ssh. No root, and no port is opened there. Then pin a folder in the machine's row and start sessions there from the composer (+). In a terminal: `noaam host add you@machine`. It needs Linux on x86_64 or aarch64 with glibc 2.34 or newer (Ubuntu 22.04, Debian 12, Red Hat 9). This Mac can then run any command there as that user.
- **Remote machines: updates wait for your work.** When the server there is older than something you do needs, Noaam says so, and the machine's row in Settings › Remote machines has Update. The new version takes over once the terminals there have ended. Update Now does it at once, and first names what it ends.
- **Remote machines: sessions come back after a restart.** When the machine or its server restarts, sessions resume their conversation and shells open in their folder. One cut off in the middle of a turn says Interrupted and waits for you. It's on; turn it off per tool in Settings › Tools › Terminal, Come back after its machine restarts. A machine whose server is older than this version needs one update first.
- **Remote machines: drop files and pictures on an item there.** They are copied to the machine and their paths are typed for you; ⌘V pastes copied files and pictures too. Dropped files stay on the machine until you delete them.
- **Remote machines: `localhost` links open on this Mac.** ⌘-click one in an item there: a dev server's page, or a sign-in. Open ports are listed, with Close, in Settings › Remote machines.
- **Remote machines: Codex shows when it works.** On Linux its status stayed idle. Its sessions are also found on a machine without `sqlite3`, so one cut off in its first turn comes back too.
- **Command palette.** Press ⌃⌘P (View › Command Palette…) and type a few letters of any session, terminal, page, Space, repository or folder to go there, whatever the sidebar shows. Each item says what it is doing and when it was last active; settled ones are found too. With nothing typed it lists where you were last, so ⌃⌘P Return goes back and forth between two items. ⌘Return opens an item beside the current pane. Typos are fine: `nmphone` finds "noaam-phone". `"exact phrase"` in quotes finds only that, `@` in front only Spaces, `#` only branches.
- **Start things and tidy up from the command palette (⌃⌘P).** Pick New Session in…, choose a folder, repository, worktree or Space, then the tool. New Terminal in… (and the same for each of your tools) and New Worktree in… work the same way, and typing a web address offers to open it as a page. Press ⇥ on any row to settle, rename, move, remove or reveal it without opening it. ⌫ in an empty field goes back a step.
- **New Worktree works in a repository without a remote** whose main branch is called `main`. It used to look for `master` and fail.
- **A new item in a settled folder shows in the sidebar.** The folder used to stay hidden, and the item with it.
- **Renaming an item from the sidebar's menu leaves the pane you are in.** Renaming another row used to show that row's pane.
- **A click on a card of the Overview (⌃⌘O) opens that card** when the Space behind it shows tiles; it used to go to the tile under the pointer.
- **Items that point to a file.** A spreadsheet, PDF or text file can have its own place in the sidebar and open docked in its app beside your agent. Drop it from Finder on a folder, Space or item in the sidebar, or choose it in the composer (+). It needs a tool for the app first: Settings › Tools › + › Blank tool, An item points to › A file on this Mac, with `{file}` in the arguments of Own app (the README has an example for TextEdit). The file stays where it is; removing the item never touches it, and if the file was moved, the item says so and lets you choose where it went.
- **A docked window you close reads as closed.** Its item used to stay "Open" in the sidebar.
- **Settings Noaam can't read are kept.** If a profile's `config.json` can't be read (written by a newer Noaam, or a slip in an edit by hand), Noaam still starts with fresh settings, but now keeps the old file beside it as `config.unreadable-<time>.json`.
- **Your agent can show you a line in your own editor.** Ask Claude Code or Codex "show me where X is defined" and VS Code goes to that line beside it, in the editor you already have for that repository or worktree; with none open, one opens beside your agent. Your typing stays where it was. It works in the web view, docked and in VS Code's own window. There's nothing to turn on for VS Code; agents learn it from Noaam's skill (Settings › Overview › Teach your agents Noaam), and you can run it yourself: `noaam open src/main.swift:120`. For another editor, say how it opens a file at a line in Settings › Tools › the tool › Own app.
- **A `noaam` command no longer hangs** when VS Code's web server starts while it runs.
- **Docking picks the right window among similar names.** A repository's editor no longer docks the window of a worktree whose name starts the same ("app" and "app-fix").
- **Finder beside your agent.** Settings › Tools › + › Finder adds a tool that shows an item's folder in a Finder window, docked next to Noaam. Then pick Finder in the composer (or an item's + menu) for any folder on this Mac; as a tile it goes on the right. Each item has a Finder window of its own: the ones you opened yourself are never moved or closed, and quitting Noaam closes only its own. Your agent can tell what you selected in it ("the selected file"). The first time, macOS asks whether Noaam may control Finder.
- **A docked window no longer takes over when you've moved on.** Selecting another item while an app's window was still opening used to dock that window anyway, over the item you had gone to. Now it stays with its item until you go back.
- **Codex's questions show, on the Mac and the iPhone.** When Codex asked for permission, its item often stayed idle: nothing in the sidebar, no Yes and No on the iPhone, and `noaam wait` said it was done. There were two reasons. Codex's spinner stops a few milliseconds after its question, and Noaam took that for the answer; and Codex says nothing at all while its terminal has the focus, so Noaam now starts it with `tui.notification_condition=always`. There is nothing to turn on, but the second part needs a Codex started after the update: for a session that is already running, right-click it › Unload, then open it again. It reaches your own copy of the Codex status preset too, unless you changed the arguments of its `codex.notify` source; then add `"-c", "tui.notification_condition=always"` there (Settings › Tools › Codex › Status › Edit preset file).
- **`cd <folder> && codex` in a terminal becomes a Codex item too.** Running one of your tools in a Noaam terminal turns the terminal into that tool's item; with a `cd` in front it used to stay a terminal, so its status and questions never showed. Now the item starts in that folder. Same switch as before: Settings › Tools › a tool › What it is › Take over a terminal. Terminals already open get it when they restart.
- **Your agent can tell what you selected in an app docked beside it.** Ask about "the selected file" or "these cells" and it runs `noaam selection`, which gives files by their full path, cells with their sheet, range and values, or text. Which apps can say is a setting of each tool: Settings › Tools › a tool › Own app › Command that says what is selected. The Finder tool has it set; for the others it is empty until you fill it in. Noaam ships scripts for Finder and Numbers (`/usr/bin/osascript -l JavaScript "$NOAAM_SCRIPTS/finder.js"`, or `numbers.js`). It runs only when an agent asks, and what you selected is never recorded. macOS asks once before Noaam may read Numbers. Agents learn of it from Noaam's skill (Settings › Overview › Teach your agents Noaam).
- **Ask your agent about the code you selected in VS Code.** Select a function, in the web view or in a docked VS Code, and ask Claude Code or Codex beside it "what does this do?": it gets the file, the lines and the text, also before you save. With nothing selected it gets the line your cursor is on. It is off until you turn it on: Settings › Tools › VS Code › Selection › Let agents ask what is selected. That installs a small extension from Noaam in VS Code, because VS Code tells nobody else what is selected. It answers only Noaam on this Mac, only when an agent asks; turn the switch off and it is removed.
- **Your agent can ask the apps and pages beside it more than what is selected.** Give a tool questions in Settings › Tools › a tool › What an agent can ask: a name, a sentence that says what it answers, and a command ("page: which page is shown"). The agent sees the list with `noaam ask` and asks, so "go to page 12" works without explaining the app to it. A question that changes something is off until you turn on "Allow the ones that change something" there. The Finder tool comes with one: ask "show me that file in Finder" and its docked window goes to the file and selects it, leaving your other Finder windows alone. Other tools have none until you add some. Agents learn of the command from Noaam's skill (Settings › Overview › Teach your agents Noaam).
- **Every menu command in the command palette.** Type `>` in the palette to see only commands, each with its shortcut; a few common ones show before you type. A command acts on the pane you were in, and what you had selected there; one that can't run there isn't listed.
- **Choose the command palette's shortcut.** Settings › Shortcuts › Shortcuts you can change › Change, then press the new keys. If they are taken, Settings says by what.
- **⌃⌘] and ⌃⌘[ go forward and back.** Noaam ignored ⇧ when it matched its keys, so ⌃⌘] went to the next row (that is ⌃⌘⇧]), and ⌃⌘R scanned as ⌃⌘⇧R does.
- **Clicking into a terminal is quicker with thousands of items.** Noaam looked at the status of every item each time a terminal got the keyboard; now only at those on screen.
- **Menu commands with nothing to act on are off,** such as Rename with a folder selected or Reload Web View on a terminal.
- **The sidebar search forgives typos.** A search (⌃⌘F) that finds nothing now looks for what you may have meant: `nmphone` finds "noaam-phone", `settigns` finds "Settings". A search that finds something works as before. There is nothing to turn on.
- **Find a session by what was said in it.** Open the command palette (⌃⌘P) and type words from a conversation: under In conversation you get the sessions where you or the agent said them, with the line, for Claude Code, Codex and Agy, also for sessions on a remote machine. Put words in quotes to find them exactly so. ↩ opens the session, but doesn't scroll to the line. Tool output isn't searched. It is on: after the update Noaam reads your sessions once in the background, the latest first, which takes seconds for a few hundred MB of sessions, and an estimated 5 to 15 minutes for 20 GB; you can go on working and searching meanwhile. For this it keeps an index in the profile's folder (`~/.config/noaam/profiles/<name>/search`): which words are in which message, not the messages. The index stays on this Mac, and only your user account can read it. Settings › Storage › Search in conversations turns it off and deletes it.
- **Less memory after a start with very long sessions.** Noaam looked for the title and last prompt of a Claude Code session by loading the whole transcript when its end had none, several GB of memory for one of 600 MB. It now reads it a piece at a time.
- **A session with very deeply nested data no longer quits Noaam.** A line with hundreds of objects in one another is passed over; the rest of the session is read.
- **One setting Noaam can't read no longer costs you all of them.** A slip in an edit of `config.json`, or a value from a newer Noaam, used to put the whole profile back to its defaults. Now everything else loads, and only that setting is left out, or its tool when the tool can't open without it. Settings says which and why: in Settings › Tools, on the tool's page or at the end of the list, and in Settings › Overview for the rest. It stays in the file as you wrote it, so correcting it (quit Noaam first) brings it back. There is nothing to turn on. Going back to 0.1.39 or older, those still start over.
- **Status scripts: `tier` is a number.** The README of the status presets said to write `"tier": "authoritative"`, which Noaam can't read; it is `2` (the tool's own word), `1` (a signal) or `0` (a guess). A preset file that can't be read now says what is wrong with it, in Settings › Tools › a tool › Status.
- **A status script can tell which item is which.** If you wrote a script that says which of a tool's items are working (Settings › Tools › a tool › Status, a source of the kind "A script that runs at intervals"), it now also gets each item's file or page, and the process and id of its open window, in `NOAAM_ITEMS`. So with two files from one folder open, the busy one shows as working and the other doesn't. There is nothing to turn on, and scripts you have keep working. What it gets, and when: Settings › Tools › a tool › Status › More › Read the preset documentation.
- **An item whose app crashed or was killed reads as closed.** With the item docked or shown as Native app, it used to stay "Open" in the sidebar.

## 0.1.38 — 2026-12-22 {#v0.1.38}

- **iPhone: the Screen stays as it was when you come back to Noaam.** Coming back from another app used to show an item's Screen in the old plain rendering until the phone had reconnected and reloaded its lists: a blink at home, several seconds on a slow connection. Now the terminal stays as you left it and goes live again as soon as the phone reconnects. If the Screen ever has to show the plain text instead, the journal says why, once the Mac app is updated too: `noaam journal --ev screen.fallback`.
- **Spaces: a sidebar organized by what you're working on.** The switch at the bottom of the sidebar has a third view between Folders and Recent. Your Spaces are its headings, whatever folder their items are in, and everything in no Space is under Other items. Drag items between headings, drag headings to reorder them, or right-click Other items › New Space…. Folders stays the default and shows the same Spaces; each profile remembers its view.
- **A split is one row.** Dropping an item on the edge of another's pane now puts just those two side by side, as one row ("Fix tax rounding +1"), also inside a Space: its other items stay a list. Before, the drop turned every item of that Space into a tile. Drag the row to move the split whole; Spaces you already show as tiles keep working as they did.
- **Setup asks how far back to go.** On a Mac with hundreds of old Claude Code or Codex sessions, a new profile used to show them all. Setup now shows how many sessions there are for 3 days, a week, two weeks, a month or all, and settles the older ones: hidden, not deleted, with Undo above the sidebar's buttons. Setup is four steps instead of six, and lets you pick Folders or Spaces to start with.
- **Automatic settling.** Settings › Sidebar › Automatic settling hides sessions that haven't been active for a while. Off until you turn it on, and it says how many it would settle first. Sessions that are open, unread, waiting for you, or in a Space or split always stay, and one that is active again comes back.
- **Terminals say what they are.** A terminal you haven't named shows what runs in it and where ("vim · web") instead of "New Terminal".
- **A new Space you haven't used yet is still there after a restart.** It used to be settled when Noaam opened again.
- **iPhone: what Claude Code says between tool calls shows in the conversation.** Claude Code now writes many of its short updates ("Reproduced it, next I'll check…") in a different kind of transcript entry, which Noaam skipped: the phone showed only steps and Working… while the terminal showed Claude talking. Those updates are now messages in the item's Conversation, past ones included; Claude's private reasoning stays out. `noaam read` and what the voice hears of an agent's progress have them too. The fix is in the Mac app, so update that; there is nothing to turn on. If you edited your own copy of the Claude Code status preset (Settings › Tools › Claude Code › Status › Edit preset file), it keeps its old settings: copy `read`, `progress` and the `conversation` turn with `"thinkingDisplay": "updates"` from the shipped preset into it.
- **iPhone: go back to the first message of any conversation.** Scroll to the top of an item's Conversation and tap Earlier messages, as often as you like: it now goes on to the very beginning, however long the session. Before, it stopped after the latest 150 messages, and in long Claude Code sessions sooner, so your own first messages were missing. Update both the iPhone app and the Mac app. `noaam conversation <id> <n>` and `noaam read <id> <n>` on the Mac reach as far back too.

## 0.1.37 — 2026-12-22 {#v0.1.37}

- **See what you changed in a tool, and put it back.** Settings › Tools › a tool now starts with Compared with the default: how many settings differ from what Noaam sets when you add that tool with +. Open it to see your value beside the default, with Reset for each and Reset all; Undo takes the last reset back. Name, icon, Status and Remote control are not compared, and a tool made from Blank tool has no default to compare with.
- **A warning when new sessions can't be resumed.** Noaam picks the id of a new Claude Code session and passes it as `--session-id {id}`. If that got lost from Settings › Tools › Claude Code › Terminal › Arguments to start a new session (while adding `--remote-control`, say), Claude used an id of its own: the item started empty after it unloaded or Noaam restarted, its conversation didn't show on the iPhone, and the real session showed up as a second item. Settings now says so under that field, with a button that adds it back and keeps your other arguments. Sessions started before that keep the wrong id; open the second item to go on with one.
- **Remote machines, an early version.** Settings › Remote machines is a new page for running Claude Code, Codex and shells on another machine (a dev server, a GPU box) and seeing them in Noaam beside the ones on this Mac. It needs `noaam-server` on that machine, which can't be downloaded yet: its Linux build and setup guide come in a later release, so for most people there's nothing to use here for now. With no machine added, Noaam works as before. Once a machine is paired: it has its own row in the sidebar with its folders and items; its tools keep running while the Mac sleeps or Noaam is closed; status and the journal catch up afterwards; and Claude Code conversations are copied to the Mac, so they can still be read when the machine is gone. A paired Mac can run commands on that machine as the user running `noaam-server`.
- **iPhone: items on a remote machine.** They show in the list with the rest. While a conversation is still being copied to the Mac, the phone says so instead of "Nothing to read", and a picture that is only on the other machine says where it is. New items on a remote machine are started from the Mac, not the phone.

## 0.1.36 — 2026-12-20 {#v0.1.36}

- **iPhone: select and copy text on the Screen.** On an item's Screen tab, a long press selects the word under your finger (a whole URL or path stays whole), with iOS's two handles and a Copy menu. Keep holding and drag to take in more, or drag a handle afterwards; Copy puts exactly the selection on the pasteboard, and a tap elsewhere ends it. Works zoomed in, panned and in landscape, on shells, Claude Code and Codex. A plain drag still scrolls, and a held finger never swipes to another item.
- **iPhone: the Screen scrolls with your finger again.** Claude Code and Codex used to trail the finger by about a fifth of a second and jump several rows at a time; scrolling now keeps up (lag over a real connection about halved), and a shell's Screen no longer drops frames while it scrolls. Update the Mac app too: part of the fix is on the Mac.
- **iPhone: the keyboard no longer resizes the agent's terminal.** Opening the keyboard on a Screen used to make the Mac redraw Claude Code or Codex with fewer rows, blank the Screen for a moment and lose your scroll position. Now the keyboard only covers the Screen: the agent's prompt stays in view above the message box, the Mac's pane keeps its size, and closing the keyboard puts everything back. Dragging the Screen down into the keyboard pushes it away, as in the Conversation. The empty band that opened above the rising keyboard is gone from both tabs.
- **iPhone: Face ID and Control Center leave the live Screen alone.** Pulling down Control Center, or passing a Face ID sheet a shell command asked for, no longer tears the Screen down: no blank screen or text fallback when you come back, Claude Code and Codex keep their scroll position, and the Mac pane keeps its size. The live Screen stops only when Noaam goes to the background.
- **iPhone: pinching a zoomed-in Screen back out stays on the Screen.** It used to open the Space overview on top as well. While the Screen is zoomed in, a pinch only zooms it; once it fits again, a pinch opens the overview as before.
- **No more false "needs you" from a reply that mentions a permission.** When a Claude Code turn ended with a reply saying something like "one thing that needs your word" or "everything you approved", Noaam showed the item as needing you, and the iPhone offered a No/Yes sheet whose buttons did nothing. Now only Claude Code's own notices ("Claude needs your permission…", "Claude Code needs your input") count; such a reply is something to read. Codex's rule is tightened the same way. A false needs-you already showing clears the next time that session works.
- **Agy: a permission prompt shows as needs you, and the iPhone can answer it.** When Agy stopped on "Run this command?", Noaam kept showing it as working. Now the item turns to needs you (Why? says "the progress bar paused"), and the phone shows the prompt with No and Yes. Settings › Tools › Agy › Status lists what each progress-bar state means.
- **Fixes to status presets reach your own copy.** Settings › Tools › a tool › Status › Edit preset file makes a copy of the preset in `~/.config/noaam/status-presets/`, and until now that copy hid every later fix, even if you never changed anything in it. Now a copy you never edited follows the shipped preset, and a broken value Noaam later fixes (such as the two above) is put right in your copy too, edited or not; values you wrote yourself stay. Settings › Tools › a tool › Status says when Noaam fixed something in your copy, and why.
- **Codex items resume after a restart again.** A Codex item sometimes took the id of the hidden request Codex makes to title the thread, so after a restart it exited with "No saved session found" and its conversation showed up as a second, closed item. Items started from this release keep their own session.

## 0.1.35 — 2026-12-19 {#v0.1.35}

- **iPhone: the Screen scrolls again.** In 0.1.33 an item's Screen tab on the iPhone couldn't be scrolled at all. Now drag up or down on it to read back. In a shell you move through its history on the phone, up to its last 600 lines. Claude Code and Codex draw their whole screen and keep their history themselves, so for them the drag works like a mouse wheel over their pane on the Mac: they scroll back as they would there, and the pane on the Mac shows the same thing (Claude's "Jump to bottom", Codex's "Back to bottom", or a drag the other way brings it back). A flick keeps going, a tap stops it, and a sideways swipe still goes to the next item. Zoomed in on a screen at the Mac's size, a drag moves the picture first and scrolls once it reaches the top or bottom. Pagers that don't take the mouse (`less` without `--mouse`, `man`) don't scroll from the phone yet. Update both the iPhone app and the Mac app: an older Mac doesn't take the phone's scrolling, and agents then don't scroll.
- **iPhone: no blank screenful at the top of a shell's history.** Opening a Screen used to push a screen of empty lines into its history; scrolling all the way up now ends at the oldest line.
- **iPhone: a Screen that doesn't come up shows the text.** When the live screen doesn't come up within two seconds after a rotation or a change of size (not only the first time), the plain-text screen shows instead, and is read again while it waits.

## 0.1.34 — 2026-12-19 {#v0.1.34}

- **`noaam start --space "<name>"` groups the sessions an agent starts.** An agent that starts several sessions (a review panel, one session per task) can put them all in one Space: the first `noaam start --space "Council · PR 14" …` makes a Space of that name in the session's folder, shown as a list under one sidebar row (not tiles), and every later start with the same name joins it. A Space's id works too. It replaces `--beside`, which can't be given with it. Starting sessions is allowed per tool in Settings › Tools › a tool › Remote control. With Settings › Overview › Teach your agents Noaam on, Noaam updates its skill at launch, so your agents learn this too.

## 0.1.33 — 2026-12-19 {#v0.1.33}

- **iPhone time counts in the journal.** With the journal on (Settings › Journal on the Mac), the iPhone app reports to the Mac it's paired with when it's in front, which item is on its screen, and when you tap, scroll or type, as the Mac records itself. These lines are marked as coming from the phone, so time on the iPhone counts toward time tracking and can be told apart from time at the Mac. Nothing is sent anywhere else, and with the journal off the Mac doesn't keep them. When the phone can't reach the Mac, it keeps them and sends them later with the times they happened. Update the iPhone app and the Mac app; older Macs ignore these lines.
- **`noaam spans --from mac|phone` and `--by from`.** Count only the Mac or only the iPhone, or sum time per device: `noaam spans --ev item.focus --since today --gap 300 --by from`. `--gap` counts each device's time against its own input. With Settings › Overview › Teach your agents Noaam on, Noaam updates its skill at launch, so your agents learn this too.
- **iPhone: the Space map is a glance.** The little map of a tiled Space that shows when you swipe to another item, or open one in a Space, now goes away after about a second instead of two: long enough to see where you landed, short enough not to sit over the item.
- **iPhone: an agent's Screen at the phone's own size.** On the iPhone, an item's Screen tab used to show Claude Code, Codex or Agy laid out for the Mac's pane: rewrapped mid-phrase, or shrunk until it was hard to read. Now, while the phone shows the Screen and nobody is using that pane on the Mac (it's hidden, or the Mac has been untouched for a minute), the agent draws for the phone's screen. The pane on the Mac keeps its last picture, and your first touch on the Mac gives it its size back. Change when this happens in Settings › Phone › Terminal size on the phone (when this Mac is idle, the default; only when hidden here; or always the Mac's size). Per tool: Settings › Tools › a tool › Terminal › Phone-sized on the iPhone, on for Claude Code, Codex and Agy (tools saved before this release included) and off for shells, whose prompt can take a line with it when redrawn at a new width.
- **iPhone: no empty band under the header.** Conversations and terminal screens now start right under the header; the room left by the status line removed in 0.1.31 is gone.

## 0.1.32 — 2026-12-19 {#v0.1.32}

- **The voice no longer opens by itself to read alerts.** The switch Settings › Voice › Alerts › "Also with no conversation open" is gone, along with what it did: when an item finished or needed you and no conversation was open, Noaam opened a paid voice connection just to say so, then closed it. Alerts are now said only during a conversation you started. If you had the switch on, there's nothing to do; it no longer has any effect.
- **A Space with nothing left in it settles.** When the last open item in a Space is moved out, settled or removed, the Space settles too and leaves the sidebar with the rest of what's settled (Show Settled brings it back). It comes back when one of its items is resumed or an item is moved in. A Space you just made with New Space stays until you use it. A Space that was already empty settles the next time Noaam starts. Before, a Space emptied by dragging its items out stayed in the sidebar with "0 items".

## 0.1.31 — 2026-12-19 {#v0.1.31}

- **iPhone: while text is selected, swiping doesn't switch items.** When the blue handles of a selection show (in a reply, your message, a terminal screen or the message box), a sideways drag moves the selection or does nothing; it never goes to another item. In 0.1.30, selecting in a reply or a screen still switched items. Tap anywhere outside the selection to end it, and swiping works again.
- **iPhone: swipe with the keyboard up.** 0.1.30 kept you in the item while the keyboard showed. Now a quick sideways swipe goes to the item beside it with the keyboard up too, unless text is selected or you're moving the cursor.
- **iPhone: every item of a Space by swiping.** In a Space tiled in two directions, an item with no tile on its right was a dead end: the items below it couldn't be reached by swiping. Swiping now goes through the items in the order the header shows them.
- **iPhone: what you send leaves the message box.** Sometimes the message showed in the conversation while its text stayed in the box. Two causes: an item opened from a notification or link while it was also open under Folders was shown twice, each with its own box, so the other one kept what you sent (both show the same text now); and the keyboard could put the text back just after the box was cleared, finishing a correction, prediction or dictation (what you just sent no longer comes back into the box).
- **iPhone: drafts come back whole.** Quitting the app right after typing could bring the draft back cut short; drafts are saved as you type now.
- **iPhone: a message that didn't go comes back to the box.** Sending clears the box at once; if the message then fails (the Mac refuses it, or there's no connection for a minute), its text goes back into the box, unless you've started typing something else, and the line under it says why, with Retry.
- **iPhone: where you are in the Space.** As you open an item of a tiled Space or swipe to another, a small map of the Space shows a moment under the ⋯ button, its tile lit, as the Mac shows one after ⌃⌘ and an arrow.
- **iPhone: no status line under the header.** The line with the item's status and folder under the item icons is gone; the icons' dots show each item's status.
- **iPhone: a slanted swipe doesn't scroll.** A sideways swipe that went a little up or down also scrolled the conversation while the page moved; it holds still now.
- **iPhone: a tap around the text in the message box puts the cursor at its end**, as in Messages; it went back to where it last was (iOS 18 and later).
- **Shortcuts match as in any other Mac app** on every keyboard layout, as in 0.1.29: 0.1.30's remapping for other layouts is gone.

## 0.1.30 — 2026-12-19 {#v0.1.30}

- **iPhone: selecting text no longer switches items.** In an item, a sideways drag went to the next item in its Space or folder even when you were selecting text or moving the cursor in the message box. Now, while the keyboard is up, a sideways drag stays in the item, as do a drag that starts in the message box and one after you hold your finger still (selecting). Hide the keyboard and swipe to go to the item beside it.
- **iPhone: a drag up or down only scrolls.** Pulling past the end or the top of a conversation went to the item below or above it in a tiled Space, and in a short conversation that happened on an ordinary scroll, even from the message box. To go to the item above or below, tap its icon in the header or pinch for the whole Space.
- **iPhone: what you type is kept until you send it.** Text in an item's message box stays when you go back to the list, open another item or quit the app, as a draft in Messages does. The item's row says Draft, and its icon in the header has a pencil.
- **iPhone: Copy on code blocks.** A command or code block in a reply has a copy button on its right; a tick shows it's copied.
- **iPhone: a tap anywhere in the message box brings up the keyboard.** Before, only a tap on its line of text did.
- **iPhone: no white strip under the message box.** The band under it, over the home indicator, is the box's own colour now.
- **A Space can start from items in two folders.** Drop an item onto the edge of an item of another folder (two worktrees of one project, say) and they tile in a new Space, in the folder of the item you dropped it on, as two items of one folder already did. Rows in a Space that come from another folder name their folder ("Idle · beta").
- **Settings › Tools › a tool › Terminal › Settle when it exits.** Exiting a session or terminal (`/exit`, `exit`, ⌃D) settles its item, as before; turn this off for a tool whose items should stay with Resume or Run again instead. It is on unless you turn it off.
- **No × on tiles.** A tile's × only took the item out of the tiles, leaving it running, while ✓ beside it settles it: two ways to be done that meant different things. ✓ is the one now. To take an item out of the tiles, drag its tile bar onto its folder in the sidebar, or right-click it in the sidebar › Remove from Space.
- **Settings › Tools: the − button works.** It took clicks only on its thin line, so most clicks missed it. It and the duplicate button take clicks on their whole square.

## 0.1.29 — 2026-12-18 {#v0.1.29}

- **iPhone: a reply no longer cuts the conversation short.** In 0.1.28, when a reply came in, the conversation could shrink to the newest message or two, so you couldn't scroll back up; going back and opening it again brought it back. The whole conversation now stays when replies come in.
- **iPhone: pictures from any tool show in the conversation.** Screenshots Claude takes through an MCP tool (a browser's, for example) now show in the conversation on the phone, as pictures Claude opens from a file already did. Before, only a file Claude read showed. It works for conversations written before the update too. If you have your own copy of Claude Code's preset (Settings › Tools › Claude Code › Status shows a path in `~/.config/noaam/status-presets`), your copy replaces this one: in its `conversation`, change `"toolUseResult.type": "image"` to `"message.content[].content[].type": "image"`.

## 0.1.28 — 2026-12-18 {#v0.1.28}

- **The iPhone app uses far less battery while your agents work.** Whenever any agent on the Mac wrote to its transcript, Noaam told the phone to fetch everything again (every item, the folders and all the tools) about every 5 seconds, and an open conversation was downloaded whole, 150 messages, every few seconds. Now the Mac tells the phone only what changed, and a conversation sends only its new messages. In a test with one agent working, the phone received about 2 KB a minute on the Inbox instead of 300 KB, and 10–40 KB a minute in an open conversation instead of 600–800 KB. Cards in a group's overview now also update while their agent works. The app also keeps its link to the Mac while it is only covered for a moment (unlocking with Face ID, Control Center), instead of reconnecting and fetching everything again. Update both the Mac and the iPhone app to get all of it; either one alone still works as before.
- **Noaam on the Mac reads its list of Claude Code sessions much faster.** Reading a session that had just changed went one byte at a time through a long line (a picture in the conversation is megabytes), every 5 seconds while it worked.
- **The voice follows you to the iPhone.** After you talk from the iPhone, alerts and the assistant's late replies (one that comes after you hang up) are no longer spoken on the Mac's speakers while nobody uses the Mac. They show as a notification on the iPhone, if the Noaam app is connected, and the voice says them first the next time you talk, on the iPhone or the Mac. Type, click or scroll on the Mac and they're spoken there again, as before. Nothing to turn on: it uses your alert settings in Settings › Voice.
- **"Read it" reads it.** Ask the voice what the assistant said, or to read you its answer, and Noaam reads the reply from the session instead of asking the assistant again, which made it answer anew in other words. It works for your other sessions too ("what did the noaam-site session say?"). It needs only the voice's OpenAI key, with App control on or off; the one quick decision it takes counts toward App control's daily cap (Settings › App control). `noaam do` reads the same way.
- **When the assistant can't take a message, the voice says why.** If the assistant is stuck on something on its screen (a question when it started, such as "Do you trust this folder?"), the voice told you it was busy, after 20 seconds. Now it says within a few seconds that Noaam has heard nothing from the assistant since it started, and reads you what its terminal shows, so you know to answer it on the Mac.
- **A conversation from the iPhone stays open as long as one on the Mac.** The quiet time before it ends (45 seconds unless you changed it in Settings › Voice, or on the iPhone in Macs › Voice) now counts from when the iPhone stops playing the voice, as on the Mac, not from when the voice started a sentence. This needs both the Mac and the iPhone app updated.
- **iPhone: Claude Code's questions show in the conversation.** When Claude asks you to pick from options, the conversation shows each question with its options and their details, then your pick ticked (several for a multi-select), what you typed under You wrote, or Not answered if you cancelled. While it waits, Answer sits below. Multi-select questions on the screen are read too, so you can answer them from the phone. When Noaam can't read the question off the screen, the card says Claude asks you N questions, with Show Screen to answer there, instead of offering No and Yes. Needs Noaam 0.1.28 on the Mac.
- **iPhone: settling an item takes you on, as ⌃⌘K does on the Mac.** You go back to the item you had open before it, else the next item in its Space, else back where you came from; before, you landed on the list. It happens however the item was settled: from the phone, on the Mac, by exiting the session, or with `noaam settle`. Settle on a web or editor item in a group now does the same instead of closing the whole group.
- **iPhone: overview cards are squares.** A Space's or folder's overview shows every item as a square card in two columns, a tiled Space in the order of its tiles, with the title on two lines at most and the latest reply cut where the card ends. Before, a Space tiled in narrow columns drew tall strips one word per line. Pictures Claude reads (a screenshot it opens) show in the conversation on the phone.
- **iPhone: the keyboard behaves as in Messages, Slack or WhatsApp.** Scroll down onto the keyboard and it slides away under your finger; a button in the message box hides it and keeps your text. When it comes up, the last line of the conversation stays just above the message box instead of going under it.
- **Messages to Agy go through while it works.** From the iPhone, `noaam send` or the voice, a message to an Agy session that was busy came back "Not sent: … is working; send needs idle or to-read". Agy keeps the message and takes it at its next step, as Claude Code does, so Noaam now sends it. Not while Agy asks you something. If you edited Agy's preset (Settings › Tools › Agy › Status shows a path in `~/.config/noaam/status-presets`), your copy replaces this one: add `"working"` to `control.send.when` there, or delete your copy if you don't need it.

## 0.1.27 — 2026-12-17 {#v0.1.27}

- **Exiting a session or terminal settles its item.** Type `/exit` in Claude Code, or `exit` or ⌃D in a terminal, and its item settles at once, as ⌃⌘K does: it dims and leaves the sidebar, and Noaam goes back to what you had open before. You no longer have to press a key and then look at an empty "exited" pane. To get it back, show settled items (View › Show Settled, ⌃⌘⇧H, or the View button at the bottom of the sidebar) and open it: Resume session, or anything else that runs it again, unsettles it. A process that stops within 5 seconds of starting doesn't settle: its item stays with the output on screen, so you can read what went wrong.
- **Resume session works on a Claude Code item you never wrote in.** It failed with "No conversation found"; now it starts that session again.

## 0.1.26 — 2026-12-17 {#v0.1.26}

- **Teach your agents Noaam: one switch in Settings › Overview.** It puts Noaam's skill where each agent reads skills and the `noaam` command in `~/.local/bin`, and keeps both up to date: a newer Noaam updates the skill at launch, so agents learn what it can do. Each tool says where its agent reads skills in Settings › Tools › What it is › Skills folder: `~/.claude/skills` for Claude Code, `~/.codex/skills` for Codex, `~/.gemini/config/skills` for Agy. Your Claude Code, Codex and Agy tools get theirs on the first launch of this version, and the switch is on if you had installed the command or the skill before. For another agent, type its folder there. The Command line section, Install Skill and Teach an Agent are gone from Settings › Journal. Turning the switch off removes Noaam's copies of the skill and the command.

## 0.1.25 — 2026-12-17 {#v0.1.25}

- **Fast decisions is now App control, and it has its own key: ⌃Space** (Settings › App control, off until you turn it on). Press ⌃Space and say what to do: “open Chrome, search for flights to Dubai, scroll down”. Each part is done in the app in front as soon as you've said it; press ⌃Space again, or Stop, when you're done (it also stops after 30 s of silence). It no longer takes over the voice: ⌃⌥Space is the voice again, talking to your assistant as before. ⌃Space is the shortcut Skydive uses too; if macOS uses it to switch input sources on your Mac, Settings › App control says so.
  - **The island at the top of the screen has a mute button** (the mic on its left). **Click your words to type instead**: the mic mutes while you type, and Esc or the mic goes back to speaking. ⌃⌥⇧Space is gone.
  - **A pause no longer cuts an instruction in two.** It listens through its own transcriber, so everything you say is one stream. Words that carry on a search or text it already typed change it: “search for flights” … “to Dubai” searches for “flights to Dubai”. Each decision is also told what you said just before.
  - **“Scroll down”, “scroll up”, “to the top”, “to the bottom”** scroll the page or list in front, with a real scroll wheel, so it works in any app: your pointer jumps there for a few milliseconds and comes back.
  - **What it can't do goes to your assistant item, to be done on your screen:** the assistant is told to work through `noaam act "<instruction>"` and `noaam surface front` (both new), not with a browser or extension of its own.
  - **Settings › App control is one switch.** Noaam's cursor always shows where it acts, and before Send, Delete or Buy it always waits 3 seconds (Stop cancels). The daily spending cap is at the bottom of the page, $10 by default. Listening (about $0.017 a minute) counts towards it too.
- **Agents can notify you: `noaam notify <text>`.** An agent running in a Noaam terminal sends a native macOS notification: its item's title, then the tool, folder and profile, then the text. Click it to open that item. If the item is in another profile, Noaam opens that profile's window first, starting it if needed. The first notification makes macOS ask whether Noaam may notify you. If you said no, turn Noaam on in System Settings › Notifications. Agents learn when to use it from Noaam's skill: install or update it with Settings › Journal › Install Skill. Each notification and each click is recorded in the journal (`notify`, `notify.open`).
- **iPhone: notifications from your agents.** While the Noaam app is open, or while you talk to an item with the phone in your pocket, `noaam notify` also shows as an iPhone notification. Tap it to open the item. If it came from another Mac or profile, the app switches to it first. The app asks for permission the first time it connects. You get no banner for the item you are looking at. When the app is closed, notifications don't reach the phone yet. Needs Noaam 0.1.25 on the Mac.
- **iPhone: the item on screen counts as read right after you switch Macs.** An item opened while the phone was still connecting stayed marked To read on the Mac.

## 0.1.24 — 2026-12-17 {#v0.1.24}

- **Fast decisions (new, off until turned on in Settings › Fast decisions).** Noaam can read the window of an item open as Native app or Docked and act in it, without taking it over: it reads the window's elements (not its pixels) and asks OpenAI's Decisions API which state it shows or which button to press, in about 0.2 s. It uses the OpenAI key from Settings › Voice and stops at a daily budget ($1 unless you change it).
  - **Status for apps with no status file:** a tool preset can describe its window's states in words (status source "What its window shows"); the sidebar dot, needs-you questions and `noaam read` then work for it.
  - **Commands in an app's window:** `noaam send`, `answer` and `interrupt` work in the tool's own window when its preset has a `window` block, with your Remote control switches as for terminals. Noaam's own cursor glides to what it presses; yours doesn't move.
  - **`noaam do "<request>"`:** one decision picks the item and the command ("approve it", "tell the reviewer to run the tests", "stop it"), then runs it as that command would. Anything else goes to the voice's assistant item. `--dry-run` says what it would do.
  - **The voice tries fast decisions first:** a quick request is done at once without waiting for the assistant. Turn this off in Settings › Fast decisions.
  - **Act while you speak (off until Settings › Fast decisions › Act while you speak, in any app):** with the voice on, each part of what you say is done as soon as you've said it, in whatever app is in front: “open Chrome and go to google.com then search for flights to Dubai” opens Chrome as you finish “Chrome”, loads google.com, and types the search as you say it. It opens apps, goes to websites, types, presses buttons, links, tabs and sidebar items, uses menu commands (“go to the Downloads folder” in Finder) and presses shortcuts. A search said while a page is open goes into a new tab, so the page stays. Before a press that can't be taken back (Send, Delete, Buy) it waits 3 seconds, its cursor resting on the button, and you can stop it; set the wait, or leave those to the assistant, under Settings › Fast decisions › Before Send, Delete or Buy. What it can't do goes to the assistant, told what is already done. The voice says what it did.
    - **What you said shows at the top of the screen**, hanging from the notch (the middle of the menu bar on a screen without one): words already done in grey, the part being done now in white and underlined. Stop (or Esc twice) ends it; moving your mouse, clicking or typing elsewhere pauses it, and it goes on 1.5 seconds after you stop (or at once with Continue); a Send it was about to press counts down again. Drag it anywhere; drop it near the notch and it goes back. It's gone when nothing is happening.
    - **Type instead of speaking:** ⌃⌥⇧Space, or a click on the words, opens a field in the same place; Return does the line as if you'd said it, and what it can't do goes to your assistant item. Esc closes it.
    - **Noaam's cursor** is a small dark disc with an orange center that glides, with a short faint tail, to what it uses, and sends out one ring when it presses.
  - **`noaam goal <item> "<goal>" --done "<check>"`** presses buttons in the item's window towards the goal; it stops before a press that can't be undone unless given `--yes`. Off until Settings › Tools › Remote control › Press buttons towards a goal.
  - **`noaam surface <item>`** shows what Noaam reads in the window.
  - No shipped preset uses it yet: see `decisions` and `control.window` in the preset documentation (Settings › Tools › Status › More).

## 0.1.23 — 2026-12-17 {#v0.1.23}

- **iPhone: a Space is laid out as on the Mac.** On an item, drag sideways and the tile beside it follows your finger in. Past the end or the top of a conversation, swipe up or down for the tile below or above. The top bar shows the Space's items in order, left to right and top to bottom: the shown item in the middle with its title, the items next to it on each side. The bar moves with your finger. Tap an item beside the title to go there. Tap the title (or pinch) to see the whole layout with each item's latest words. When an item further along needs you, the line under the bar says so: tap it to go there. To start a new item in the same Space, or to switch between conversation and screen, use the ⋯ menu. Settling an item goes back to the one you showed before. A list Space or a folder works the same way, in the sidebar's order. The layout needs Noaam 0.1.23 on the Mac.
- **iPhone: ↓ works while the conversation still slides** after a flick.
- **iPhone: talk to an item.** On an item with an empty message box, the button where Send is becomes Talk: the box turns into the voice while you talk, with Mute and End beside it, and a small bar above the tabs keeps the conversation while you look at other items. The phone carries the sound; your Mac keeps the OpenAI key and passes what you say to the item. Turn it on on the Mac: Settings › Voice › iPhone › Talk from paired phones (OpenAI Live only).
- **iPhone: talk with the phone in your pocket.** A conversation goes on with the screen off or in another app; the lock screen and the Dynamic Island show it, with Mute and End, and Yes and No when the item asks something (answering unlocks the phone first). A phone call pauses it; it picks up after. If the phone loses the Mac for a moment (a network change), the conversation goes on and catches up when it's back, for up to a minute. Pressing an AirPods stem mutes it.
- **iPhone: say "Talk to Noaam"** to Siri, or add Talk to Noaam to Control Center, to talk to the item you talked to last.
- **iPhone: stop listening after a set quiet time**, separately from the Mac: in the app, Macs › Voice › Stop listening after (the Mac's setting unless you pick one).
- **iPhone: continue a conversation on the Mac.** Hold End and pick Continue on the Mac: the Mac takes over, listening, and knows what was said. A conversation the phone opens while the Mac is talking moves to the phone the same way.
- **iPhone: see what the voice says** in the box as it speaks, the words being said brightest.
- **iPhone: what you said to the voice reads as your words** in the conversation, marked Spoken, not as the text Noaam sent the agent. Claude Code's skill text and subagent messages no longer show as messages either.
- **iPhone: pictures in conversations.** Pictures you pasted into Claude Code or Codex show as thumbnails in your message, and pictures Claude Code sends you (its SendUserFile tool) show large in its reply, with their caption. Tap one to see it full screen: pinch or double tap to zoom, swipe between a message's pictures, share one to Photos or Files. A picture file deleted from the Mac since says so. Needs Noaam 0.1.23 on the Mac.
- **iPhone: wide tables and code blocks scroll sideways first.** In a conversation, a sideways swipe on a table or code block wider than the screen scrolls it; once it's at its end, the next swipe goes to the item beside, as anywhere else.
- **`noaam image <id> <ref> [file]`** writes one picture of an item's conversation to a file; `noaam conversation` lists each message's pictures with their refs. Presets say where a transcript keeps its pictures (`images`, `imageMarkers` in a `conversation` turn).

## 0.1.22 — 2026-12-16 {#v0.1.22}

- **iPhone: send to a session that is not running.** The message box stays on a closed session; sending starts it on the Mac, out of sight, and the message goes once it is ready.
- **The Noaam skill for agents** says that `noaam send` reaches closed sessions too, so an agent asked to tell another session something uses it.

## 0.1.21 — 2026-12-16 {#v0.1.21}

- **Drag a tile by its icon or title** onto another tile's edge to move it. This now works in all Spaces, also for items from other folders. To move the window, drag the empty part of a header, the top of the sidebar, or hold ⌘ and drag a title. Double-click there to zoom.
- **Split Right is now ⌃⌘\ and Split Down is ⌃⌘⇧\.** macOS keeps ⌃⌘D for Look Up, so the old keys never reached Noaam.
- **Settle (⌃⌘K) goes back to the item you showed before.** It no longer opens the composer.
- **Holding ⌃⌘ no longer shows numbers in the sidebar.** The ⌃⌘1–9 jumps are removed.
- **Narrow tiles:** each tile keeps at least 120 points, and headers hide the status, then the + and the menu, before they overlap.
- **Noaam no longer asks for Screen Recording.** `noaam snap` draws the windows itself.
- `noaam --profile <name>` talks to that profile, also inside a Noaam terminal of another profile.
- **iPhone:** a ↓ button jumps to the end of a conversation. Messages you send show Sending, Sent or Not sent with Retry. Noaam retries a lost send for up to a minute and never sends a message twice.

## 0.1.20 — 2026-12-15 {#v0.1.20}

- **Split Right (⌃⌘D) and Split Down (⌃⌘⇧D)** add a new item in a tile next to the shown one, as in Ghostty. On a single item, they make a tiled Space. Settle moves to ⌃⌘K.
- **Choose what the new-item keys open.** Settings › Shortcuts › New items: ⌃⌘N opens the composer or a new item of any tool. ⌃⌘T and the splits open the shown item's tool or a tool you choose. The File menu shows the choice.
- **New items go where you are.** In a terminal, that is its current directory after any cd. Running a tool in a terminal of a Space keeps the new item in the same tile, also after cd to another folder.
- **Shorter, plainer text** in Settings, menus, notices, the composer and the iPhone app. Pairing's "Let paired phones in" is now "Allow paired phones".
- **Check Now shows the result in Settings › Updates:** checking, up to date (with the time), a new version with Install or Restart, or the error.

## 0.1.19 — 2026-12-15 {#v0.1.19}

- **A terminal turns into whichever of your tools you run in it, however you run it.** It goes by the program that would start, not the words typed: an alias (`code` for `code-insiders`), a link, and any arguments count. `claude --resume …`, `claude --continue`, `agy`, `codex resume --last` or `nvim notes.md` turn the terminal into that tool's item running exactly that line, in the same tile; Noaam learns the session id from the line or from what the tool reports, so the item resumes it later. Resuming a session that already has an item brings that item into the tile. Folder tools like Neovim take over too. Same switch per tool: Settings › Tools › What it is › Take over a terminal.

## 0.1.18 — 2026-12-15 {#v0.1.18}

- **A terminal turns into what you run in it.** In a Noaam terminal, type `claude` (or `claude "a first message"`), `codex`, `code .` or `open https://…` and press Return: the terminal becomes that Claude Code, Codex, VS Code or Browser item, in the same tile and folder, instead of running it there. Other commands, and those commands with flags (`claude --resume`, `code --version`), run as usual. On by default; each tool has its own switch in Settings › Tools › What it is › Take over a terminal. Works in zsh; terminals already open get it when they restart.
- `noaam` run inside a Noaam terminal always talks to the Noaam that started it, even when your PATH finds another copy of the command.

## 0.1.17 — 2026-12-15 {#v0.1.17}

- **Overview: View › Overview (⌃⌘O)** lays out every item of the Space you're in (or of the folder, for items outside Spaces) as cards over the panel. Each card shows the item's terminal screen as it runs, its web page, or an agent's last reply, with its status. Type to narrow the cards, use the arrows and Return (or click) to go to one, Escape or ⌃⌘O to leave.

## 0.1.16 — 2026-12-15 {#v0.1.16}

- **New… (the composer) is ⌃⌘N** instead of ⌃⌘⇧T. ⌃⌘T still starts another session beside the one you're on. New Claude Code, New VS Code and New Browser stay in the File menu without shortcuts (they were ⌃⌘N, ⌃⌘⇧N and ⌃⌘⌥N); pick them in the composer with ⌃⌘N.

## 0.1.15 — 2026-12-15 {#v0.1.15}

- **On the phone, a session's conversation shows the messages you sent while it was busy.** Claude Code records a message typed while it's working as queued rather than as a message, and the conversation left those out (the terminal view had them). They show in their place now; Claude Code's own background notices stay hidden.
- **iPhone: reading further up a conversation, a new message no longer pulls you to the bottom.** You stay where you are while replies come in; scroll back to the end and it follows them again. (iPhone 0.1.15, in TestFlight.)

## 0.1.14 — 2026-12-15 {#v0.1.14}

- **Settings › Shortcuts shows the arrow keys** of Tile on the Left, Right, Above and Below as ⌃⌘← → ↑ ↓ (they printed as boxes with a question mark), and any Return, Tab, Delete or Escape shortcut by its symbol. macOS's own Start Dictation and Emoji & Symbols rows are no longer listed: their keys are set in System Settings › Keyboard, and the list showed the wrong ones.

## 0.1.13 — 2026-12-15 {#v0.1.13}

- **Dragging a tile by its header moves the tile, wherever you grab it.** The strip along the bottom of a tile's header, the margins and the gaps between its buttons moved the whole window instead; now anywhere on the header but a button picks up the tile to drop it elsewhere in the Space (beside, above or below another tile).

## 0.1.12 — 2026-12-14 {#v0.1.12}

- **⌃⌘ and an arrow key move between the items of a group**: in a tiled Space, to the tile on that side (←, →, and ↑ ↓ for tiles stacked one above another); in a list (a Space's, or a folder's own items), to the item above or below. A small map of the group appears in the middle of the panel for a moment, the highlight gliding from where you were to where you went, with that item's name under it. At an edge nothing moves and the map just shows where you are. They're also in the View menu.

## 0.1.11 — 2026-12-14 {#v0.1.11}

- **The Find bar (⌘F in a terminal or web page) is drawn properly**: the magnifying glass no longer sits on top of "Find" and what you type, and the blue outline goes all the way round the field instead of showing only at its sides.

## 0.1.10 — 2026-12-14 {#v0.1.10}

- **⌃⌘T starts another session right beside the one you're on**, like a new tab in a browser: same tool, same folder, same Space (a new tile to its right when the Space is tiled). With a folder or nothing selected it opens the composer. The composer (File › New…) moved to **⌃⌘⇧T**; the + at the bottom of the sidebar still opens it.
- **Settings › Phone tells you when a phone can't find the Mac away from home.** "Away from home" turns orange with "<phone> doesn't know Tailscale yet" when the phone last connected before Tailscale was on; click **New Code** there and scan it with the phone. Phones that connect after updating are tracked from then on, so it may show once for phones that already work.

## 0.1.9 — 2026-12-14 {#v0.1.9}

- **The auto-hide sidebar leaves in one piece.** Since 0.1.8 its folder rows vanished the moment it started sliding away, while the bottom bar's buttons and the chevrons slid out on their own. Now the whole panel slides in and out together.

## 0.1.8 — 2026-12-14 {#v0.1.8}

- **Sidebar headings read again.** A root folder holding several repositories (a worktrees folder, say) showed its name one letter per line. Names now stay on one line and truncate; folder paths keep their last part ("~/Git/plat…monorepo.wiki"), and a heading's location on the right shows only when it fits.
- **Auto-hide sidebar slides in more cheaply.** The panel no longer blurs the terminal or page behind it on every frame (the sidebar's own background covered the blur anyway), and nothing that updates the sidebar mid-slide can move it.
- **Tiled Spaces named in the top bar like in the sidebar:** the first tile's title and "+1", not "Apache Pulsar… + Second tile…". Same in the New… composer's places.
- Settings: "1 worktree" and "1 shown repository" (not "1 worktrees"); Tools no longer shows an internal icon id; Web's Search URL label in the normal font; Journal shows its folder once; Updates without the design notes.

## 0.1.7 — 2026-12-14 {#v0.1.7}

- **Noaam opens again.** 0.1.5 and 0.1.6 crashed at launch on every Mac but the one that built them, and were pulled from updates within hours. 0.1.7 has everything from both (below). If you installed either, download Noaam again from noaam.dev or wait for this update.

## 0.1.6 — 2026-12-14 {#v0.1.6}

- **Settings › Phone shows a light for each way the phone reaches the Mac.** "At home" is green when phones can reach it over Wi‑Fi; "Away from home" is green when Tailscale is connected on this Mac, and red with a **Set up Tailscale** link (to noaam.dev/docs/phone) when it isn't. The long explanations moved to that page.
- **No pairing again after turning on Tailscale.** The Mac tells a paired phone its current addresses each time it connects, so a phone paired before Tailscale was on (or before the Mac's address changed) finds it away from home after one connection at home. Needs Noaam 0.1.6 on the iPhone too.

## 0.1.5 — 2026-12-14 {#v0.1.5}

- **The sidebar shows only sessions from your folders again.** Since 0.1.1, if Noaam had ever started one item in a folder outside your profile's folders (your home folder, say), every session ever run in that folder showed up in the sidebar. Now only the items Noaam started there are listed. Sessions a scan added that way leave on their own after updating; anything you started, named, opened in Noaam or put in a Space stays. The folders are in Settings › Folders.
- **Agents running in Noaam's terminals use their own profile's Noaam.** `noaam` commands run inside a Noaam terminal (an agent sending to another session, say) talked to the profile you had opened last, which showed as "no item" for a session open in the other profile. They now talk to the Noaam that runs them. Sessions started before updating get this when they're next opened.
- **Sending to an Agy session works after it's been idle a while.** Noaam took Agy's "idle since its last reply" as out of date after ten minutes and refused to send ("send needs idle or to-read"). It now counts from when Agy last said so.
- **On the iPhone, a conversation follows what comes in.** A message you type on the Mac, and the reply as it's written, come into view while you're at the end; scrolled up, you stay where you are. It no longer goes blank at the bottom. Earlier messages are a tap away at the top (Earlier messages).
- **On the iPhone, your message for what you're reading stays at the top**, one line. Tap it to go back to it, so you can move through your own messages without scrolling through every reply.
- **VS Code on the iPhone opens its links.** A sign-in ("continue in your browser") or any link VS Code opens shows in a sheet over it, with Done and a Safari button. The sign-in comes back to VS Code by itself.
- **The iPhone app has a theme setting**: Macs › Appearance, System, Light or Dark. System follows the iPhone (Settings › Display & Brightness).

## 0.1.4 — 2026-12-13 {#v0.1.4}

- **Noaam is signed and notarized by Apple.** It opens like any other app: no more "Noaam can't be verified" and System Settings › Open Anyway. Updating from an earlier version, macOS asks once more for what Noaam had before (Accessibility, the microphone for the voice assistant, controlling Terminal or Ghostty, the Keychain); allow it again.
- **The iPhone app's version is the Mac's.** Each release ships both under the same number: Noaam 0.1.4 on the Mac is Noaam 0.1.4 on the iPhone.

## 0.1.3 — 2026-12-13 {#v0.1.3}

- **The iPhone keeps its link to the Mac while VS Code loads.** The phone dropped the link when a big transfer (VS Code, a long terminal) held up its check that the Mac was still there, which showed as "the editor failed to load" and as a terminal that jumped back to the bottom while you scrolled up. The link now closes only after 25 seconds with nothing at all from the Mac.
- **VS Code loads faster on the iPhone, and says it's loading.** The Mac compresses what it sends the phone's VS Code (about 16 MB instead of 38 MB the first time). While it loads, the phone shows how much has come instead of a blank page; after the first time it's kept on the phone.
- **Opening a session on the iPhone** shows its latest message in place, without scrolling down from the top.
- **Long messages on the iPhone** you sent (a pasted log, say) show their first lines with Show all. On the Mac side, a very long message is cut at its end, not its start, so its formatting stays intact.
- **Tables on the iPhone** with long cells show as one block per row, each value under its column's name. Tables of short cells stay a grid.
- **Closed items on the iPhone** keep their full colour; Closed shows in the hollow dot and the word.
- **A brighter Claude Code icon** on the Mac and the iPhone. If you set your own icon for Claude Code (Settings › Tools › Claude Code › Icon), yours stays.
- **The iPhone** no longer shows "HEAD" as the branch of a worktree checked out without one, says once why it can't reach the Mac ("nothing answers there: is Noaam running…"), and shows a closed terminal as "Closed on the Mac" rather than an empty screen.

## 0.1.2 — 2026-12-13 {#v0.1.2}

- **The iPhone app no longer crashes on Screen.** Opening a terminal's Screen ended the app on a real iPhone (TestFlight 0.1 (1)); it now shows the terminal live.
- **VS Code on the iPhone.** A VS Code item on the phone now has Open VS Code Here: VS Code itself, full screen, with the files, the editor, the iPhone keyboard and the terminal. It runs on the Mac and travels through the phone's encrypted link to Noaam, so nothing new is opened to the network. It is off until you allow it, because VS Code reaches everything on the Mac: Settings › Tools › VS Code › Remote control › Open on a paired phone. On the phone, VS Code opens with its side bars closed; the Explorer icon shows the files. Going back to it returns where you left it.
- **Folders on the iPhone** lists the folders in the order of the Mac's sidebar, in one list. A folder that holds other repositories no longer gets a section of its own above the rest.
- **The iPhone says how it reaches the Mac.** Macs shows "Connected over the local network" or "Connected over Tailscale". On the Mac, Settings › Phone says when Tailscale isn't connected, which means the phone can't reach the Mac away from home.
- **Pairing the iPhone again** with the same Mac and profile replaces the old pairing instead of listing the Mac twice.
- **More room for the session on the iPhone.** An open item has one bar at the top: its name, its status and folder, the button that switches between Conversation and Screen, and the ⋯ menu. The tabs at the bottom are hidden while an item is open, and the terminal runs edge to edge. In landscape the whole screen is the conversation or the terminal. Over a terminal the bar keeps its light background, so the name stays readable.
- **Answering Claude Code's questions from the iPhone.** When Claude Code asks with its question tool, the item shows the question with Claude's own options and their explanations; tap one to answer. "None of these" is there when Claude offers to take your own words. With several questions, it goes one at a time, then shows the review to submit. Answering has to be allowed for Claude Code: Settings › Tools › Claude Code › Remote control. On the Mac, `noaam questions <id>` prints the same question and options, and `noaam answer <id> pick:<n>` picks one. In the conversation, the step shows as "Asked" with the question, not as the tool's name. If you keep your own copy of the Claude Code status preset (`~/.config/noaam/status-presets/claude.json`), it replaces the shipped one; delete it to get this.
- **Settling an item on the iPhone** (⋯ › Settle) takes you back to the list it was in.
- **VS Code started from the iPhone opens right away.** New › VS Code › Start opens VS Code on the phone, without stopping at the item's details first. The details page names the item once, in the bar.
- **The iPhone's Inbox** says "Nothing needs you" under its title when nothing does. The counts it used to show there already sit on each section's heading.
- **A folder on the iPhone** lists what is going on first: what needs you, then what's to read, what's working and what's open, then what's closed, newest first in each group. Its name is in the bar only, so the items start higher on the screen.
- **Updating with two profiles open** no longer asks to quit the other profile when you close one. When an update is ready and more than one profile is open, Noaam waits for you: the notice's Restart installs it and reopens every profile that was open.

## 0.1.1 — 2026-12-13 {#v0.1.1}

- Noaam on iPhone: a terminal's live Screen view starts clean (no "Ghostty
  failed to launch" line at the top) and follows the Mac's cursor, so what you
  type or run from the phone lands on the prompt line, also on Retina Macs and
  after zsh's "%" marks. Open an item, then Screen.
- Agy has a preset: Settings › Tools › + › Agy (Antigravity CLI). Its
  items show working, idle and to-read as Agy works (from Agy's transcript), learn their
  conversation within seconds of starting, resume where they left off,
  and take `noaam send`, `answer`, `interrupt`, `read` and
  `conversation` (Noaam on iPhone shows both sides of the conversation).
  It finds Agy conversations started elsewhere too, open while an Agy
  holds them and closed otherwise. Already have an Agy tool? Its own
  settings stay as they are. To get the new status, delete your own copy
  of its status preset, `~/.config/noaam/status-presets/agy.json` (it
  replaces the shipped one; Settings › Tools › Agy › Status › More › Open
  the presets folder), and copy the discovery command from a freshly
  added Agy tool into yours.
- An item made in Noaam for a tool whose session ids it learns (Agy,
  opencode) in a folder outside your roots now learns its id; it never
  did when Settings › Overview › Which found items to keep wasn't
  Everywhere, so it had no status and couldn't resume.
- Reopening a session right after closing it no longer says it is open
  in another terminal (pid 0): the terminal Noaam had just closed counted
  as another one until the next scan.
- An item made in Noaam for such a tool resumes even when discovery
  can't list it at the moment; it started a new conversation instead.
- An item keeps the title it was given while its session has none yet;
  it showed "(no title)".
- Claude Code, Codex and Agy added from Settings › Tools › + get their
  own icons (Claude's and Antigravity's ship with Noaam, Codex uses
  OpenAI's); Claude Code borrowed the Claude desktop app's icon. Tools
  you already have keep theirs: change one with Settings › Tools › Icon ›
  Change.

## 0.1.0 — 2026-12-13 {#v0.1.0}

- **A calmer window that matches the iPhone app.** Navy in dark mode and
  ivory in light, with the phone's status colours: coral for what needs
  you, cobalt for working, amber for to read. Nothing to turn on. Light
  or dark follows Settings › Terminal › Theme, as before: a dark terminal
  theme keeps the window dark, a light one follows macOS (System Settings
  › Appearance). It changes at Noaam's next launch.
  - The header above an item is one slim bar: icon, title, status and
    place. Hover over the title for the full path, where it runs and the
    session id.
  - The header buttons are icons: Terminal, Native app, Docked, + and
    Settle. Hover over one to see its name and shortcut.
  - Every sidebar row says its status in words ("Needs your permission",
    "Working", "Idle"), and what needs you has a coral tint and bar.
  - Under PROJECTS, a line counts what needs you, what is working and
    what is to read. Click "needs you" to jump to that item.
  - A selected Space has its own bar with its tile count and Settle Space.
  - The sidebar's bottom bar keeps +, Scan and Search. Collapse, Hide
    Settled, Show Tools and Order moved into its View menu, with the same
    shortcuts.
  - Settings, the place picker and the question cards use the same
    colours and fields.
- **No more dialogs.** Every question Noaam asked in a dialog now appears
  as a card at the bottom of the window, and the rest of the window keeps
  working while it is open. That covers quitting with busy terminals,
  Remove, Rename…, New Space, New Worktree, Unload anyway, Why This Status?
  and a web page's alert or confirm. Return answers with the main button
  and Escape cancels. In Settings › Profiles, naming, renaming and deleting
  a profile happen in the list itself.
- **Noaam on your iPhone (in progress).** Settings › Phone › Let paired
  phones in, then Pair a Phone… shows a code to scan with Noaam on the
  iPhone (`noaam phone pair` prints it in the terminal). The phone shows
  the same items, folders and Spaces, what needs you first, each
  conversation (both sides) or its terminal's screen, and can reply,
  answer yes or no, stop a turn and start new items, as far as Settings ›
  Tools › Remote control allows. Each phone has its own key; Unpair in
  Settings › Phone cuts it off. On the local network it finds the Mac by
  name; away from home, use Tailscale on both. Viewing an item on the
  phone reads it, as looking at it on the Mac does. When an agent needs
  you, the phone shows what it asks as its terminal shows it (the file it
  wants to write, the command it wants to run) above No and Yes.
  - The phone's Screen view is in colour, the way the Mac's terminal
    draws it: the same theme, background and diff colours, bold and
    underline. Nothing to turn on; a phone paired with an older Noaam
    still gets plain text. Moving from one item to another on the phone
    no longer shows the previous item's screen, and an item with nothing
    to send or answer has no empty bar under its screen.
  - The phone's Screen view is live: what the terminal prints shows
    on the phone as it happens, wrapped to the phone's width, for
    agents too (the phone runs its own copy of the Mac's terminal, so
    an agent redrawing its last lines leaves nothing behind). Scrolled
    up, it stays where you are and shows an arrow to go back down.
    Nothing to turn on: open an item's Screen on the phone. A phone
    paired with an older Noaam still sees the screen every few
    seconds, now wrapped too.
  - The phone's Folders tab and New Session list your projects even
    when the Mac's sidebar is set to Recent (they were a flat list of
    items then).
- `noaam conversation <id>` (both sides of a conversation), `noaam screen
  <id>` (its terminal as text; `--ansi` for its last 600 lines in colour,
  as escape codes) and `noaam tools`. The Claude Code and
  Codex presets gained a `conversation` block, with the agent's steps
  (commands, edits) as `step` turns the phone folds between replies;
  tools set up before this
  release pick it up from the preset unless they have a control block of
  their own.
- **Terminals take commands from outside.** The shell preset gained a
  control block: `noaam send <id> <command>` (and the phone's "Run a
  command" box) types a command at the prompt and presses Return, but not
  while a command runs or something half typed waits there; `noaam
  interrupt <id>` (the phone's stop button) sends ⌃C while one runs. A
  command sent to a terminal that is starting, or not running, waits for
  its first prompt (up to a minute) instead of being typed into a shell
  still reading its startup files. Both
  are off until you allow them in Settings › Tools › Terminal › Remote
  control. Presets can now rule a status out with `unless` (a shell is
  `open` at its prompt and while it runs a command).
- `noaam start <tool> <folder> <text>` gives a terminal its name and a
  page its address, as the composer does, instead of refusing the text.
- On the phone, a Space has Show on the Mac (in its ⋯ menu) and New,
  which starts the item beside the Space's first one so it joins it.
- **The phone link, made safer.** Each phone now makes its own key and
  keeps it on the phone; this Mac's key is in its keychain, and
  `phone.json` holds only public keys, so nothing on the Mac lets anyone
  drive it. A pairing code works once, within ten minutes (Settings ›
  Phone › Pair a Phone, or `noaam phone pair`); New Code beside a paired
  phone pairs it again. Every connection uses fresh keys (a recording stays
  unreadable even if a key leaks later), nothing about the Mac is said to a
  phone before it proves its key, the local network sees only an opaque
  name, and an address that keeps failing is turned away for a minute.
  Phones paired before this release must pair again. On the iPhone, Noaam
  asks for Face ID when it opens or comes back after two minutes and before
  it sends a command to a terminal (Macs › Require Face ID turns it off).
- **VS Code's server now needs a secret.** It ran with
  `--without-connection-token`, and it accepts connections from any web
  origin, so any web page open in a browser on this Mac could connect to it
  and run code through it. It now runs with a secret per port
  (`--connection-token-file {tokenFile}`, and `tkn={token}` in its page's
  address); tools set up before this release are changed on first launch.
  A VS Code server already running keeps working until Noaam restarts it.
- A preset whose control block left out `presentations` was skipped as
  unreadable; it now means Noaam's own terminal, as documented.
- Agy sessions started in Noaam resume when you open them again. They
  started a new conversation every time, because Agy's discovery names no
  transcript and Noaam took that as "nothing said yet". Nothing to change
  in your Agy tool.

## 0.0.17 — 2026-12-11 {#v0.0.17}

- **Agents can run other agents and wait for their answers.** For an agent
  that drives other sessions from a Noaam terminal (an orchestrator sending a
  plan to one and a review to another). Each command still needs Remote
  control allowed for that tool (Settings › Tools › the tool › Remote
  control; sending is off until you turn it on). `noaam --help` has the
  details:
  - `--wait` on `noaam send`, `start` and `answer`, and `noaam wait <id>`,
    return once the turn is over, with the whole reply (no 6000-character
    cut), or the question it stopped on. The exit status says which: 0
    done, 2 needs you, 3 timed out (`--timeout S`; `noaam wait` picks up the
    same turn), 4 closed. `--json` gives it all as one object.
  - `noaam start --beside <id>` puts the new item in that item's Space (a
    tiled one is made when it has none), tiled beside it (`--split
    right|below|left|above`). `--title` names it.
  - `noaam start` no longer changes what you're looking at: the item starts
    out of sight, and a new tile in the Space you're viewing appears
    without taking the keyboard. `--select` shows it as before.
  - A message sent to an item whose terminal isn't running (unloaded while
    out of sight, or not opened since Noaam started) starts it out of sight
    and is sent once it's ready, instead of being refused.
  - `-` as the message reads it from stdin: `noaam send <id> - < plan.md`.
  - `noaam settle <id>` settles an item (`--undo` brings it back).
  - `noaam read --full` gives replies whole.
  - Agents with no transcript Noaam can read (such as Agy, whose
    conversations aren't stored as text) can be read too: `noaam read` and
    `--wait` take the reply from Noaam's own terminal, the text after your
    message up to the agent's input box, and say it came from there
    (`source: terminal`; in plain output, "read from its terminal's
    screen"). Only the latest reply, after a message Noaam sent since the
    item opened. Nothing to turn on: it's used for any agent that keeps no
    transcript Noaam can read.
- **Pick the model per item.** `noaam start --set model=opus claude …`
  starts Claude Code (or Codex) on that model, and the item keeps it every
  time it resumes; without `--set` the tool's own default applies. Nothing to
  set up, also for the Claude Code and Codex tools you already have: Noaam
  passes it as `--model=…` before the tool's own arguments. Noaam keeps no list of models, so new ones work the day they
  come out and the tool itself rejects a wrong name. To allow only some, add
  `"variables": {"model": {"values": ["opus", "sonnet"]}}` to the tool in
  `config.json`. Any tool can have variables of its own (README,
  "Variables").
- **Noaam keeps its agent skill up to date.** Settings › Journal › Install
  Skill puts the skill that teaches agents to use `noaam` in
  `~/.claude/skills`, `~/.codex/skills` and `~/.agents/skills`. Noaam replaces
  copies there that are older than its own when it starts, so agents learn
  new commands without asking (the skill is at version 6 now). A copy that a
  session put somewhere else with Teach an Agent isn't updated.
- **Fixed: a session started out of sight never started.** The voice's
  assistant (and now `noaam start`) could start a session that had never been
  shown; its terminal had no size, so the program didn't run until you
  opened it, and its empty pane could lie over the tiles you were looking
  at.
- **`noaam items --settled` marks the settled ones.** The flag lists settled
  items along with the rest; each settled one now ends in `settled` (after
  its status), so you and your agents can tell them apart. `--json` already
  had a `settled` field.

## 0.0.16 — 2026-11-14 {#v0.0.16}

- **Settling a tile closes up its Space.** Settle a tile (its Settle
  button, or ⌃⌘⇧D) and, when only one tile is left, the Space ends its
  tiling the way the tile's × does: a Space made by dropping one Item beside
  another, or by **New Beside This**, goes away, and a named one goes back to
  a list. So a terminal opened beside a session for a quick check goes with
  one click, and the session is back on its own. The settled terminal is
  hidden, not deleted: show settled entries (⌃⌘⇧H) to bring it back.
- **The Browser tool shows Safari's icon**, not your default browser's.
  Pages still open in your default browser. A Browser tool already set up
  switches over unless you picked its icon yourself.

## 0.0.15 — 2026-11-06 {#v0.0.15}

- **The voice no longer goes silent or crackles at the start over
  AirPods.** When AirPods switch to their microphone mode, macOS's audio
  for them stumbles for the first second or two (often in the first
  conversation after Noaam starts): the voice crackled, it heard you
  garbled or not at all, and sometimes the AirPods' microphone dropped
  out altogether, so the voice never answered. Noaam now waits for the
  audio to run steadily before listening and speaking (under a second
  with the Mac's own speakers, at most 4 s), and if the microphone or
  speaker goes dead mid-conversation it sets the audio up again by
  itself. Nothing to turn on.
- **If the voice hears itself on the Mac's speakers,** check Settings ›
  Voice › Microphone › Echo cancellation: it should be Automatic (on for
  speakers, off for headphones). Set to Off, the voice hears its own
  replies through the speakers and keeps cutting itself off.

## 0.0.14 — 2026-11-06 {#v0.0.14}

- **The voice works over AirPods and other headphones.** It used to hear
  next to nothing through AirPods and never answer. Apple's echo
  cancellation made your voice too quiet for it, and kept the AirPods in
  their low-quality headset mode. Settings › Voice › Microphone › Echo
  cancellation is new: Automatic (the default) turns it off while the sound
  goes to headphones (Bluetooth or the headphone jack), which don't echo,
  and noise suppression takes over the background noise. On and Off force
  it either way. Nothing to turn on.
- **The voice keeps going when your audio changes.** Connecting or taking
  off AirPods mid-conversation used to leave the voice silent; it now
  picks up the new microphone and speakers.

## 0.0.13 — 2026-11-06 {#v0.0.13}

- **Unload hidden sessions after hours or days.** Settings › Tools › (a
  tool) › When hidden › "After … hidden" now goes past 8 hours: every 5
  minutes up to an hour, then hourly up to a day, then daily up to two
  weeks. Set it to 1 day to stop sessions left idle overnight.

## 0.0.12 — 2026-11-06 {#v0.0.12}

- **The voice sounds like ChatGPT's.** OpenAI Live now connects over
  WebRTC, as ChatGPT's voice does: no more crackles or gaps. Noaam runs
  the same speech detector as ChatGPT (Silero) on your Mac, so the voice
  stops the moment you talk over it, and traffic or wind don't. Nothing to
  turn on; Settings › Voice keeps working as before.
- **Pick a voice by name.** Settings › Voice › Voice is now a menu of the
  voices OpenAI offers, grouped Female, Male and In between, with each
  accent or language noted (British, Irish, German, Japanese…). ChatGPT's
  own voices, such as Maple, aren't offered to API keys; choosing one by
  hand now says so.
- **See which key is in use.** Settings › Voice shows the key in use
  (masked, with where it comes from) with Change and Remove, instead of an
  empty field.

## 0.0.11 — 2026-11-05 {#v0.0.11}

- **Talk to Noaam.** Turn it on in Settings › Voice › Talk to Noaam, then
  press ⌃⌥Space to start talking and again to stop (a quiet spell ends it
  too). A speech-to-speech model is the voice of one of your agent
  sessions, your assistant: what you say goes to it as a message and its
  reply is read back, so the conversation stays in that session's
  transcript and the voice can do whatever it can (its tools, your
  connected accounts, your other items through the `noaam` command). What
  it hears and says is in the journal (`noaam journal --ev voice`).
- **Pick the voice's assistant** with **Use as Voice Assistant** in a
  Claude Code or Codex item's right-click menu, or under Settings › Voice
  › Assistant; otherwise it's the item selected when you press the key.
  It needn't be open: Noaam starts it in the background.
- **A voice that keeps you company.** The default voice is OpenAI Live
  (GPT-Live): it talks and listens at once, says "on it" and stays with
  you while the assistant works, knows what it's doing step by step,
  reacts while you talk ("mm-hmm") and stops when you talk over it.
  OpenAI Realtime and Gemini Live are in Settings › Voice › Provider too.
  Paste your own API key there; it's kept in Noaam's app files, readable
  only by you.
- **Permissions and follow-ups by voice.** When the assistant asks to run
  something, the voice reads you the command: say "yes" or "no". What you
  say while it's busy goes in right away, and Claude Code takes it before
  its next step.
- **Spoken alerts.** The voice tells you when another item needs you or
  finishes, with what it asked or said, also when no conversation is open
  (Settings › Voice › Alerts).
- **Remote control for agents.** `noaam send`, `answer`, `interrupt`,
  `start` and `read` act on items from a terminal or another agent, and are
  what the voice uses. Claude Code and Codex know how (their presets have a
  new `control` block, which reaches tools set up before this release too),
  but sending, answering and interrupting are off until you turn them on in
  Settings › Tools › (the tool) › Remote control. Only items running in
  Noaam's own terminal can be reached. A prompt you're halfway through
  typing in Claude Code is set aside (its ⌃S stash) and comes back once
  the message is sent.
- **A new session that never got a message reopens.** One made in Noaam
  and closed before its first message used to show "No conversation
  found" and crash when reopened; it now starts again under its id.

## 0.0.10 — 2026-11-02 {#v0.0.10}

- **Opening an item no longer moves it up.** In the sidebar's Recent view,
  and in the tree when Settings › Sidebar › Order is set to Recent
  activity, an item now moves up only when it has something new for you:
  an agent session when it finishes a reply, a terminal when it rings its
  bell or sends a notification. Selecting, resuming or loading an item,
  or browsing in a page, leaves it where it is.

## 0.0.9 — 2026-10-22 {#v0.0.9}

- **⌃⌘W closes the window** (File › Close), like Noaam's other ⌃⌘
  commands. ⌘W now goes to the focused pane, so it closes a tab in VS Code
  or a browser, or a terminal split, instead of the whole Noaam window.

## 0.0.8 — 2026-10-15 {#v0.0.8}

- **Move to…** now shows for tools you set up before 0.0.7 too: Claude
  Code, Codex, opencode, VS Code, Neovim, Terminal and browser items get it
  in their right-click menu in the sidebar. A tool you made yourself keeps
  its setting (Settings › Tools › *the tool* › **Items can move to another
  folder**).
- **What's new**: the update strip above the sidebar's bottom bar has a
  What's new button that opens that version's changes on noaam.dev. After
  an update, the strip says which version you are on, with What's new too;
  close it with ×.
- **Help menu**: Help › Noaam Guide opens the guide, Help › What's New in
  Noaam this version's changes, and Help › Send Feedback… the discussions
  on GitHub, where you can post ideas and bug reports. Each opens in your
  default browser. The menu's search field finds any menu command.

## 0.0.7 — 2026-10-14 {#v0.0.7}

- **Move to…**: right-click an item in the sidebar and choose **Move to…**
  to put it in another folder or Space. It picks the place the way the
  composer does, and the item starts there from then on (a running one
  keeps its directory until it restarts).
- Move to… is there for Claude Code, Codex, opencode, VS Code, Neovim,
  Terminal and browser items. A tool you added before 0.0.7 has it off: turn
  on Settings › Tools › *the tool* › **Items can move to another folder**.
  A new session shows it once it has started and Noaam knows its id.
- The **Move to Space** submenu in the same menu no longer lists settled
  Spaces.
- An auto-hidden sidebar no longer comes back by itself and shrinks the
  content beside it.

## 0.0.6 — 2026-10-13 {#v0.0.6}

- A restored terminal says *starting…* until its command shows something.
- Keys typed while a terminal's history is replayed no longer echo.

## 0.0.5 — 2026-10-13 {#v0.0.5}

- ⌘⌫ clears to the start of the line (⌃U) in Noaam's terminals.

## 0.0.4 — 2026-10-13 {#v0.0.4}

- A long tile title truncates instead of running under the header buttons.

## 0.0.3 — 2026-10-07 {#v0.0.3}

- **Journal**: each profile can keep a journal of raw signals with times
  (Noaam active, the app in front, items shown and focused, windows, screen
  lock and sleep, input seen per interval but never which keys, web
  navigation, git branch and commit activity, window titles if you allow
  them). Kept forever by default; Settings › Journal. The setup panel asks
  whether to keep one.
- **`noaam` command line tool**: lists and selects items, and reads the
  journal, also with Noaam closed. Install it from Settings › Journal ›
  Command line (it is linked as `~/.local/bin/noaam`).
- **Teach an Agent**, next to Install there, opens a session of the agent you
  pick and asks it to install Noaam's skill, so your agents can answer what
  you worked on and which sessions need you.
- Agents (Claude Code, Codex, opencode) keep no terminal recording, since
  resuming prints the conversation again. Terminal history now survives
  docking and reopening.
- A multi-line first prompt reaches the tool whole instead of only its first
  line.
- `noaam` typed in Noaam's terminals finds the command line tool.
- After replaying a terminal, mouse reporting is switched off, so clicks no
  longer reach the new shell as text (seen after htop).
- Lower CPU use with many sessions: a transcript is read whole only once, and
  the sidebar rebuilds only when sessions changed.
- Smoother divider dragging.
- A root folder itself can be the place for a new item: in the composer's
  place picker, open the root and choose **Here**.
- The Claude preset finds `claude` on your PATH when it isn't in one of the
  usual places.

## 0.0.2 — 2026-10-06 {#v0.0.2}

- **Updates**: Noaam checks for updates once a day and shows them in a strip
  in the sidebar, never a dialog. Settings › Updates picks Automatic
  (download quietly, then Restart, or install on quit), Notify only or Off;
  Noaam › Check for Updates… checks now. About shows the build number.
  Copies of 0.0.1 have to be updated to 0.0.2 by hand once.
- Settling a Space or Folder settles everything in it, and unsettling it
  brings back just that.
- TextEdit items are note files in their folder, so ⌘S saves there and
  reopening an item opens the same file.

## 0.0.1 — 2026-10-06 {#v0.0.1}

First release.

- A sidebar of your repositories, worktrees and folders, following the disk,
  with the agent sessions, terminals, editors and web pages that belong to
  each. Search it fzf-style; drag items and Spaces to rearrange them.
- Status dots for what each tool is doing (working, to read, needs you,
  crashed), from per-tool status presets you can extend.
- Spaces tile items side by side; drag from the sidebar onto a pane edge, or
  "+" in a pane header to open a new item beside it.
- Apps docked into the window or kept as native windows, with one click back
  to the sidebar; quitting closes the docked windows Noaam opened.
- Terminals and web panes built in: find, a URL bar with history, ⇧⌘R
  reload ignoring the cache, the Passwords panel on login fields.
- Profiles, each its own Noaam with its own settings, tree and web sign-ins,
  and a setup panel on first launch.
- The composer (⌃⌘T) starts a new session of any tool in any place.
- Noaam's commands on ⌃⌘ work in every pane; back and forward through
  visited items.
- Hidden items unload their terminals and pages when quiet.
