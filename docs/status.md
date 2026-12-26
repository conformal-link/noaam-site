# Status: how Noaam knows what a tool is doing

The dot on each item in the sidebar says what that tool is up to. This is
where it comes from, and how to teach Noaam a tool it has never heard of.

## What the dot says

| Dot | Meaning |
|---|---|
| orange with ? | needs you: a permission prompt or a question. Stays until it's answered |
| orange | to read: a turn finished (or a notification came) while you were looking elsewhere. Looking at the item clears it |
| orange ring | maybe unread: it finished while Noaam couldn't tell whether you were looking |
| blue | working |
| dashed blue | probably working: only a guess says so (a program running in a terminal) |
| faded blue | last heard working, but that report is old |
| green | open and idle |
| dashed green | open, but nothing reports its activity in this presentation |
| red | crashed: exited with an error or a signal, or its session's process died |
| none | closed |

**Why This Status?** in an item's menu says which source decided each part,
how long ago, from what. **Mark as Read** clears a dot by hand.

## Where it comes from

Three kinds of source, in order of how much they count:

1. **The tool's own word.** A status file it keeps per session (Claude Code
   writes one), or the tool telling Noaam through a hook or notify setting
   (Codex does). Also a script you write.
2. **What it shows in its terminal.** The window title (most tools put a
   spinner there while working), a progress bar, desktop notifications,
   the bell.
3. **A guess.** A program other than the tool holding the terminal (a build
   in a shell).

A fresher report from a higher kind wins; a report tied to a process is
dropped when the process dies; one with nothing behind it goes stale.

**Free, for every tool in a terminal.** Noaam runs the tool inside its own
terminal recorder, both in the embedded terminal and in whatever terminal
app the tool's Own app command opens through `{terminal}`. From there it
always sees the tool start and exit (an exit code says closed or crashed)
and whether that window has focus, and it reads everything the tool prints
to the terminal. A tool started some other way gives Noaam only its files,
its hooks and your scripts.

**Looking, and "to read".** A turn that ends while you are not looking at
the item leaves something to read. Looking means: the item's pane is shown
(selected, or a visible tile) with Noaam in front; its docked window is
shown; its own window is the focused one; or its terminal reports focus. A
locked screen counts as not looking. When Noaam can't tell, the dot is a
hollow ring (or whatever you chose in Settings).

## Presets

Where Noaam listens for a tool, and what it hears there means, is a
**preset**: one JSON file per tool.

- Shipped: `Noaam.app/Contents/Resources/status-presets/*.json` (Claude
  Code, Codex, a shell, an editor, generic).
- Yours: `~/.config/noaam/status-presets/*.json`. A file here with the same
  `id` as a shipped one replaces it once you've changed something in it.
  Settings › Tools › Status › **Edit preset file** makes the copy and opens
  it; **More › New preset for this tool** starts one for a tool with no
  preset. A copy still equal to a version Noaam shipped (only its `help`
  line may differ) is one you never edited: the shipped preset stays in
  effect, so a newer Noaam's fixes reach it, and Edit starts again from the
  shipped one as it is now. Noaam knows every shipped version (the app's
  `status-presets/shipped/`, written at build time from git history).

**`fixes`** — in a shipped preset: values it once shipped that turned out
broken, put right in your copy too, even one you edited. The rest of your
copy stays yours, and so does any value you wrote yourself (it's never one
of the broken ones). Settings › Tools › Status says what was fixed; Edit
writes the fix into your file.
```json
"fixes": [
  {"at": "status.adapters[claude.notify].rules",
   "was": [[{"match": "waiting for your input", "emit": "ignore"},
            {"match": "permission|needs your|approv", "emit": "needs-you"},
            {"match": ".", "emit": "attention"}]],
   "why": "A reply that mentioned a permission showed as a question with No and Yes."}
]
```
`at` is a path into the preset (`name[id]` picks the element of a list
with that `id`), `was` the broken values as shipped (`null`: missing, as
for a source the preset lacked), `why` one sentence. The shipped value at
`at` replaces a broken one. `scripts/preset-fixes.py` (in `scripts/test.sh`)
checks them and lists preset changes on a branch that no fix covers.

A tool uses the preset whose `commands` names the command it runs
(`claude`, `codex`, `zsh`…), or the one picked by hand in Settings › Tools ›
Status › More, else `generic` (the free basics). Changes to a file apply
within a second or two; no restart. Settings shows each source and the last
thing it heard, so you see your edit take.

## The file

```json
{
  "id": "mytool",
  "name": "My Tool",
  "commands": ["mytool"],
  "status": {
    "adapters": [ …sources, see below… ],
    "minWorkSeconds": 0,
    "whenViewingUnknown": "soft",
    "staleAfterSeconds": 600
  }
}
```

- `commands`: command names (the last path component) this preset is for.
- `minWorkSeconds`: work shorter than this leaves nothing to read (3 for a
  shell, so `ls` never lights up).
- `whenViewingUnknown`: when something finishes and Noaam can't tell whether
  you were looking: `soft` (hollow ring), `flag`, `skip`.
- `staleAfterSeconds`: how long to believe "working" from a source with no
  process behind it.
- `background`: which processes are work the tool left running, for a tool
  that never says `background` itself. Whatever it started after its first
  `after` seconds (10) counts, and before that whatever has a terminal of its
  own. With `detached`, for a tool whose own helpers share its terminal
  (Codex), what has another terminal or none counts, and nothing else. The
  programs in `ignore` don't count, nor their process group or anything they
  started: helpers it keeps for itself. While something counts, the item isn't
  unloaded, however long it is hidden; `noaam item` names it.
  `{"after": 10, "ignore": ["mytool-helper"], "detached": false}`. For a tool
  whose jobs run in a server and not under its window, `command` prints what a
  session (`$NOAAM_SESSION`) left running there, one command a line; it is run when
  a turn has ended, and every 15 seconds while something runs (Codex's is
  `codex-jobs.pl`, in `{presets}`, Noaam's own folder of presets). A tool with a
  source that can say `background` (Claude Code's status file does) is taken at
  its word.

These three can also be set per tool in Settings, over the preset.

Every source has these, and what its kind needs:
```json
{"id": "<unique name>", "kind": "command", "enabled": true, "tier": 1}
```
`tier` is a number, how much its word counts: `2` the tool's own word, `1` a
signal that usually means it, `0` a guess. Leave it out for the kind's own:
2 for `jsonFile`, `hookEvents`, `command` and `stream`, 0 for
`foregroundJob`, 1 for the rest. It can lower that, never raise it.

A preset file with a value Noaam can't read isn't used, and Settings › Tools
› a tool › Status says what is wrong with it. The same `status` block written
into a tool in `config.json` costs only that block: the tool goes on with
its preset, and its page in Settings names the value.

### The words

What a source may say about an item:

| Word | Meaning |
|---|---|
| `working` | mid-turn |
| `idle` | between turns |
| `background` | idle, but work it started goes on (a build, a long run). Shows as idle; the item isn't unloaded while hidden, and `message` says what runs |
| `sleeping` | idle, but it wakes itself later (a wake-up it asked for, a loop, a job at set times). Shows as idle; the item isn't unloaded while hidden until that time has passed, `until` says when and `message` what for |
| `ended` | a turn finished: something to read if you were elsewhere |
| `ended:quiet` | stopped (an interrupt): nothing to read |
| `needs-you` | a question or permission prompt; stays until answered |
| `answered` | the question was answered |
| `attention` | something to show you; clears when you look |
| `open`, `closed`, `crashed` | running or not |
| `ignore` | means nothing |

### Kinds

**`terminalTitle`** — rules over the window title the tool sets.
```json
{"id": "mytool.title", "kind": "terminalTitle", "rules": [
  {"match": "^[⠋⠙⠹] |Thinking", "emit": "working"},
  {"match": ".", "emit": "idle"}
]}
```
First match wins; patterns are POSIX extended regular expressions (`[0-9]`,
not `\d`). Noaam reports only when the meaning changes, so a spinner
cycling through frames is one "working". Codex: a braille spinner
(`⠋ title`) while working, the bare title when idle. Claude Code: `◐ `/`◑ `
while working, `✳ ` when idle.

**`terminalProgress`** — the progress bar (OSC 9;4) some tools show in the
title bar or tab: shown means working; removed means a turn ended. No
fields: `{"id": "mytool.progress", "kind": "terminalProgress"}`.
A tool that uses the bar for something else says what each bar state means
in `states` (0 removed, 1 set, 2 error, 3 indeterminate, 4 paused); states
it leaves out mean nothing. Agy shows a paused bar only while a permission
prompt is open, and removes it once you answer:
```json
{"id": "agy.progress", "kind": "terminalProgress", "states": {"4": "needs-you", "0": "answered"}}
```

**`terminalNotify`** — rules over the text of desktop notifications the
tool sends through the terminal (OSC 9, 777, 99).
```json
{"id": "mytool.notify", "kind": "terminalNotify", "rules": [
  {"match": "^MyTool needs your permission", "emit": "needs-you"},
  {"match": ".", "emit": "attention"}
]}
```
Anchor a needs-you rule to the tool's own wording (`^…`). Claude Code and
Codex also send their whole reply as a notification when a turn ends, so a
loose pattern (`permission|approve`) marks any reply that mentions a
permission as a question, and the phone offers No and Yes for a prompt
that isn't there.

**`terminalBell`** — `{"id": "…", "kind": "terminalBell", "emit": "attention"}`
(or `needs-you`, `ignore`).

**`foregroundJob`** — something other than the tool itself running in its
terminal (a build in a shell). A guess.
`{"id": "…", "kind": "foregroundJob", "seconds": 3, "ignore": ["less", "man"]}`

**`jsonFile`** — a file the tool keeps about each running session.
```json
{"id": "mytool.sessionFile", "kind": "jsonFile",
 "path": "{home}/.mytool/sessions/*.json",
 "fields": {"id": "sessionId", "state": "status", "message": "waitingFor", "pid": "pid", "at": "updatedAt", "atUnit": "ms"},
 "states": {"busy": "working", "idle": "idle", "waiting": "needs-you", "waiting/dialog open": "attention"},
 "skip": {"kind": "bg"}}
```
`fields` says where things are in the JSON (dotted paths; numbers index
arrays). `states` maps the raw state, or `state/message`, to a word. `pid`
ties the report to a process: when it dies, the report goes. `skip`
ignores files where a field's whole value matches a pattern. Placeholders:
`{home}`, `{claudeHome}`, `{codexHome}`.

**`hookEvents`** — the tool tells Noaam itself. Its hook or notify setting
runs `noaam-status hook <id>` with the tool's JSON (last argument or stdin);
`arguments` are added to the tool's command line each time Noaam starts it,
and `environment` (`{"NAME": "value"}`) to its environment, so the hook is set up without touching the tool's own config.
```json
{"id": "mytool.hooks", "kind": "hookEvents",
 "arguments": ["--on-event", "{noaamStatus} hook mytool.hooks"],
 "fields": {"event": "type", "subtype": "notification_type", "session": "session_id", "message": "text"},
 "states": {"turn-start": "working", "turn-end": "ended", "ask": "needs-you", "Notification:idle": "ignore"},
 "skip": {"input.0": "Generate a title.*"}}
```
`states` keys are event names, or `event:subtype`. Events naming a session
other than the item's are ignored. An item started here that doesn't know
its session yet learns it from the first event, except a skipped one: a
tool may run side requests in threads of its own (Codex names each new
thread in a throwaway one), and `skip` is how a preset tells them apart. `turn` (optional) is where the payload
names its turn or message: the journal keeps that id, never the payload's
text, so a reader finds the turn in the tool's own transcript.

**`sleeping` in a status file or a hook** takes its times from `fields`:
`until` where the times are, `message` what each is for, `untilClosed` whether
that one ends with the tool's process (`true`) or comes back when its session
is resumed. A path may walk a list with `[]`. Each such record says all that is
planned: one where `until` finds nothing says that nothing is, and an element of
a list without its time counts as a wake-up at an unknown time. Leave out `untilClosed` and
all end with the process. Claude Code gives its Stop hook what it has planned:
```json
{"id": "claude.wakeups", "kind": "hookEvents", "tier": 1,
 "fields": {"event": "hook_event_name", "session": "session_id", "until": "session_crons[].next_fire_at",
            "untilClosed": "session_crons[].loop", "message": "session_crons[].prompt"},
 "states": {"Stop": "sleeping"},
 "arguments": ["--settings", "{\"hooks\": …\"'{noaamStatus}' hook claude.wakeups --keep hook_event_name,session_id,session_crons\"…}"]}
```
Half a minute after a time has passed without a new word, the item no longer
waits for it, and its usual time to unload starts. Your own hooks run as well. `--keep`
passes on only these members of the payload: Noaam's inbox keeps every line, and
this one also holds the whole reply.
Claude Code uses only the last `--settings` on its command line: with one of
your own in the tool's arguments, put this hook into that file.

**`transcriptId`** (next to `adapters`, optional) — where each JSON line of
the tool's transcript keeps its id (Claude Code `uuid`, Codex
`payload.turn_id`). At each turn's start and end the journal records the
latest one, so a reader can go straight to that point in the transcript. `{noaamStatus}` is Noaam's helper; from
inside any Noaam terminal a script can also just run
`noaam-status needs-you "approve?"` (also `working`, `idle`,
`background`, `ended`, `attention`), and
`noaam-status sleeping "check the build" 1700000000` for a tool that wakes
itself then (the time can be left out).

**`discovery`** — whatever the tool's Finding existing items source
reports about a session (mid-turn or not, when its last turn ended).
`{"id": "mytool.index", "kind": "discovery"}`

**`command`** — a script of yours, run every so often.
```json
{"id": "mytool.script", "kind": "command", "run": "python3 {home}/.config/noaam/status-presets/mytool-status.py", "every": 5}
```
Any command line, run in your login shell (bash, Python, anything on your
PATH). It gets this tool's items in `NOAAM_ITEMS`, a JSON array, new on
every run:
```json
[{"item": "…", "folder": "/full/path", "session": "…"},
 {"item": "…", "folder": "/full/path", "file": "/full/path/Stool.blend", "pid": 4711, "window": 982}]
```
| | |
|---|---|
| `item`, `folder` | Always there. |
| `session` | A session's id. |
| `file` | The file, for a tool whose items point to one. |
| `url` | The page, for a tool whose items point to one: where it last was, after any links followed in it. |
| `pid`, `window` | The process and the window server's id of its open window, also while its app is too busy to answer. Two windows of one app share a `pid`; `window` tells them apart. |

Compare files with something like Python's `os.path.samefile`, not as text: an
accent or a link can be written in two ways.

What an item doesn't have is missing, not empty. `pid` and `window` are only
there while a window Noaam opened or docked for the item is open: not before,
not after, and never for a terminal or a web view. Items on a remote machine
aren't listed. macOS limits what a script can be given to 1 MB, so when the
list passes 700 KB (thousands of items) `file` and `url` are left out.

It prints one JSON object per line, or an array:
```json
{"id": "<session>", "state": "working", "message": "…", "at": 1700000000}
{"item": "<item>", "state": "needs-you", "message": "approve?"}
```
`at` is epoch seconds, milliseconds or ISO 8601; with `sleeping`, `until` is
the same, or a list of them. Printing the same line
again is not a new event. Exit code and stderr show in Settings.

**`stream`** — the same, but started once and left running; it prints a
line the moment something happens (a log tail, an event stream). Restarted
with a growing pause if it exits. It gets `NOAAM_ITEMS` once, when it starts:
usually as Noaam starts, before any window is open, so without `pid` and
`window`, and without items made later. If you need those, use `command`; or
report by session, which needs no list.
`{"id": "mytool.events", "kind": "stream", "run": "mytool events --json"}`

**`decisions`** — what the item's own window shows, for an app with no
status file, hook or log (a chat in a browser, a desktop app). Needs
Settings › App control on, and the item open as Native app or Docked.
When the window changes (at most every `every` seconds, 2), Noaam reads
its elements through Accessibility (text, buttons, fields; never pixels)
and asks OpenAI's Decisions API which of `states` it shows. Each state is
described in words, by what can be seen in the window, and maps to a
status word. An answer below the confidence bar (0.75) changes
nothing; the window is asked about again a little
later. Signal tier at most: a tool's own word always wins.
`fields` name texts to pick out: `message` is what a needs-you asks,
`reply` the latest reply (for `noaam read` and `--wait`). `mode`: `page`
reads only the web page in the window, not a browser's tabs and toolbar.
```json
{"id": "decisions", "kind": "decisions", "mode": "page",
 "states": {
   "Busy: a Stop button or Thinking… is shown, and no request with Allow and Deny buttons": "working",
   "Waiting for the user: a request with Allow and Deny buttons is shown": "needs-you",
   "Done: a Send button is shown, with no Stop button and no request to allow": "idle"},
 "fields": {"message": "the text that says what the agent asks to be allowed to do",
            "reply": "the agent's most recent reply (not the user's message)"}}
```
Describe states by elements (buttons, labels) rather than looks: the
Decisions API sees the window's elements as text. Make them exclusive: if
a Stop button also shows while a request waits, say so in the busy state. `noaam surface <id>`
shows exactly what it sees.

## Control: sending, answering, interrupting

A preset can also say how Noaam acts on the tool's items when the control
socket asks (`noaam send`, `answer`, `interrupt`, `read`, and the voice,
which uses them). Without a `control` block none of that exists for the
tool; with one, each command still stays off until you allow it in
Settings › Tools › Remote control.

```json
"control": {
  "presentations": ["terminal"],
  "send":      {"when": ["idle", "to-read"], "submit": ["enter"], "stash": ["ctrl+s"]},
  "answer":    {"when": ["needs-you"], "choices": {"yes": ["enter"], "no": ["escape"]}},
  "interrupt": {"when": ["working", "needs-you"], "keys": ["escape"]},
  "read":      {"match": {"type": "assistant"}, "text": "message.content[].text"}
}
```

The shell preset has one too: a command typed at the prompt (`send` while
no command runs, refused while something half typed waits there), and ⌃C
while a command runs (`interrupt`). Like every tool's, both start
switched off.

- **presentations**: where Noaam can reach the tool's input: `terminal`
  (Noaam's own), and with a `window` block, `native` and `docked`.
- **window**: how commands are carried out in the tool's own window, with
  App control's decisions (Settings › App control). Each element is described
  in words; Noaam finds it among the window's elements (one Decisions API
  call, then without one while it stays the only match), fills or presses
  it through Accessibility, and shows its own cursor gliding there. Your
  pointer and keyboard are left alone. `send`, `answer` and `interrupt`
  above still say when each may go; their keys are not used.
  ```json
  "window": {
    "scope": "page",
    "input": "the box where the user types a message to the agent",
    "submit": "the button that sends the typed message",
    "answers": {"yes": "the Allow button of the pending request", "no": "the Deny button of the pending request"},
    "interrupt": "the Stop button that stops the agent's reply"
  }
  ```
  `scope` `page`: only the web page in a browser window. With a `window`
  block, Remote control also offers **Press buttons towards a goal**
  (`noaam goal`).
- **when**: the statuses a command is allowed in: `idle`, `working`,
  `needs-you`, `to-read`, `open`. Any one is enough.
- **afterPrompt** (send): wait until the shell has shown its first prompt,
  which Noaam sees as its line editor taking the terminal out of line mode.
  A shell still reading its startup files garbles what's typed into it.
- **unless**: statuses that rule it out anyway. A shell is `open` both at
  its prompt and while a command runs, so its `send` has `"when": ["open"]`
  with `"unless": ["working"]`.
- **send**: the text is pasted, then `submit`'s keys are pressed.
  `stash`'s keys are pressed first: they set aside whatever you have
  typed in the prompt, and the tool puts it back once the message is sent
  (Claude Code's ⌃S). A tool without one gets `refuseIfDraft`: Noaam
  refuses while you have something half typed there.
- **answer**: each choice name and the keys that pick it. `question`
  says where the transcript names what is being asked: the newest line
  matching `match` (searching back no further than a `stopAt` line), its
  values at `texts` joined. `options` describes a multiple-choice
  question (Claude Code's AskUserQuestion) as the tool draws it, so a
  phone shows the options themselves. It is read off the screen, where it
  is the moment it's asked: the block above the line `end` (a pattern)
  matches (the key hints, the screen's last line), back to a rule of `─`. In it,
  `option` matches each option (group 1 its number, group 2 its label;
  the lines under it, indented as far as its label, are its detail; a
  label starting with a box, `[ ]` or `[✔]`, makes it a question with
  several answers, and the box is left out), `header` the line naming what it
  asks about (group 1; with several questions their tabs, the first
  without a ✔ asked now), and the rest is the question (`strip` taken
  off each line's start). An option matching `other` ("Type something
  else") is offered as No, say what to do instead. `pick` are the keys
  for option `{n}`. `noaam questions <id>` shows it; `noaam answer <id>
  pick:1` picks the second option. With several questions each is
  picked in turn, then the review's Submit answers.
- **progress**: the agent's steps on the way to a reply, read the same
  way from each new transcript line. The voice keeps up with them.
- **interrupt**: the keys that stop a turn.
- Keys are the terminal's key names (`enter`, `escape`, `tab`, `arrowDown`,
  `digit1`, `a`…), with `ctrl+`, `shift+` or `alt+` in front as needed.
- **read**: where the transcript keeps the agent's replies: lines whose
  `match` paths have those values; the text at `text`. Paths are dotted;
  `name[]` walks an array, `name{}` takes a dictionary's keys; JSON's
  true and false match `"true"` and `"false"`. `also` lists other
  `match` and `text` pairs that are replies too (Claude Code's updates
  between tool calls, kept as `thinking`); `progress` takes `also` with
  `match` and `texts`. Without `read` (a tool whose conversations
  aren't text Noaam can read), `noaam read` and `--wait` take the latest
  reply from Noaam's terminal: the screen's text (no escape codes) after
  the echo of the message Noaam sent, up to the input box (the first rule
  line of `─` among the last lines), and say it came from there.
- **conversation**: both sides of the conversation, for Noaam on the
  phone (and `noaam conversation`). A list of turns; each transcript line
  is taken by the first whose `match` it has and that finds text at its
  `texts`, as its `role`, with those string values joined: `user`,
  `agent`, or `step` for something the agent did on the way (a command,
  an edit), which the phone folds between the replies. A step's first
  text is what it is (`Bash`) and the rest its detail, unless the turn
  gives a `label` (`Ran`), when all of them are the detail. `skip` (a field →
  a pattern its whole value matches, any value for a path through an
  array) leaves out lines the tool writes in your name that you didn't
  type: meta lines, injected context, slash command output. `time` is
  where the line's ISO 8601 time is. `extract` (a pattern) keeps only
  part of each value found: its first group where it matches, so a
  wrapper the tool adds around what you typed is left out (Agy's
  `<USER_REQUEST>…</USER_REQUEST>`); values it doesn't match are kept
  whole. `images` lists where a line's pictures are: an image block's
  `source` (base64 `data`), a `data:image/` URL, or a picture file's
  absolute path (Claude Code's `SendUserFile`); the phone shows them in the
  message, and a line with pictures counts even without text.
  `imageMarkers` (a pattern) takes out the words that stand for a picture
  (`[Image #1]`) when the pictures are found. `questions` reads a
  multiple-choice question the agent asked (Claude Code's
  AskUserQuestion) for role `question`, which the phone shows as the
  question with its options, the one you picked ticked: `list` is where
  each question is in the line, then within one question `question`,
  `header`, `options` (each option), `label`, `detail` and `multiple`
  (true when several may be picked); `answers`, from the line, is an
  object of answers keyed by each question's text. A line with questions
  counts without text, and once a later line gives the same questions
  (with their answers) the earlier one is left out. A line no turn finds
  text, pictures or questions in (a tool's result) is left out. Without `conversation` the phone shows the
  replies alone (`read`), or the terminal's latest one.

  ```json
  "conversation": [
    {"role": "user", "match": {"type": "user"}, "texts": ["message.content", "message.content[].text"],
     "images": ["message.content[].source"], "imageMarkers": "\\[Image #\\d+\\]",
     "skip": {"isMeta": "true"}, "time": "timestamp"},
    {"role": "agent", "match": {"type": "assistant"}, "texts": ["message.content[].text"], "time": "timestamp"},
    {"role": "step", "match": {"type": "assistant"},
     "texts": ["message.content[].name", "message.content[].input.command", "message.content[].input.file_path"]}
  ]
  ```

## Sync: a tool's files on remote machines

```json
"sync": {
  "roots": [
    {"id": "projects", "from": "{claudeHome}/projects", "to": "{claudeHome}/projects",
     "include": ["*/*.jsonl", "*/*/**"], "exclude": ["*/memory/**"], "history": ["**/*.jsonl"]}
  ]
}
```

Which of the tool's files on a paired machine belong on this Mac, and where
they go. `from` is a folder on the remote machine and `to` one on this Mac;
`{claudeHome}` is the tool's `CLAUDE_CONFIG_DIR` on each machine (on the
remote one, as `noaam host tool <id> <tool> --env` names it), else `~/.claude`
there; `{codexHome}` likewise, and `{home}`. Patterns are relative to `from`,
`/` between folders: `*` and `?` within one name, `**` any number of folders.
A file is taken when an `include` matches and no `exclude` does; the first
root that takes it decides. `history` files only grow (a transcript): a copy
is appended to, never replaced. A remote session's transcript is named by
where it lands here, so the record shows the Mac's path (`noaam items`'
`transcript`) and the remote one (`hostTranscript`), and this Mac's own scan
does not take that copy for a local session. Noaam copies the files as they
grow (#59) over a second connection to each paired machine; a file already
on this Mac that the sync didn't write is never changed (Settings › Remote
machines reports it; `noaam host adopt <id>` takes over one that is the
start of the host's), and every file the manifest names is left out of this
Mac's own scan. A file that isn't a `history` and is replaced or rewritten
on the host is copied whole beside its copy, then renamed over it.
The shipped Claude Code preset has one root, its projects folder without the
memory files. A tool's own `sync` in `config.json` replaces the preset's
(Settings › Tools › the tool › Remote machines).

## Status on remote machines

A paired machine's terminals write their status lines on the machine,
into its server's inbox: the recorder's title, progress, notification,
bell and job reports by the same rules as on this Mac (the item's
`terminalTitle`, `terminalProgress`, `terminalNotify`, `terminalBell` and
`foregroundJob` adapters travel with its launch), and `noaam-status` lines.
Noaam reads them from there over the machine's link (#58) and applies them
to that machine's items only, each journaled with `"from": "<machine id>"`
and its position there (`pos`). Its time is the machine's clock shifted by
the difference between the two clocks.

The adapters that read files on this Mac stay local: a remote item never
reads a `jsonFile` here, and the Claude Code preset's `claude.sessionFile`
(`{claudeHome}/sessions/*.json`, which names a process by its pid) is not
read for a remote Claude Code item. A remote Claude Code item's status comes
from the title, progress and notification rules its machine's recorder
applies. Whether its process runs is the machine's answer (its server's
`sessions`), never a pid asked of this Mac; while the machine can't be
reached the last status stays.

## Variables: values each item carries

```json
"variables": { "model": { "argument": "--model={model}" } }
```

A value an item of the tool can be started with (`noaam start --set
model=opus`) and keeps for every resume. `argument` is put before the
tool's own arguments when the item has a value; nothing when it has none,
or when the tool's arguments name `{model}` themselves. `values` (the ones
allowed) and `default` can be given too; a tool's own `variables` in
`config.json` override these field by field. The shipped Claude Code and
Codex presets declare `model`.

## Teaching Noaam a new tool, step by step

Say `mytool`, a coding agent CLI nobody has written a preset for.

1. Settings › Tools › + › add it with its command. Its Status section says
   no preset is for `mytool` and lists the free basics.
2. **More › New preset for this tool** writes
   `~/.config/noaam/status-presets/mytool.json` and opens it, with this
   document beside it.
3. Run the tool once in Noaam and look at its Status section in Settings ›
   Tools while it works, to see whether a `terminalTitle` rule is enough.
   Paste a window title or notification into the box there to test a rule.
4. If the tool keeps a status file, has hooks, or exposes its state some
   other way, add the matching source from the list above. When only you
   know how to read its state, a `command` script in any language does.
5. Watch the item's dot, and **Why This Status?** when it doesn't match
   what you expect: it names the source that decided.

The shipped `claude.json` and `codex.json` are complete examples. A preset
file can be shared; dropping one into the folder is all it takes.
