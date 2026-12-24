# Privacy

The Noaam apps have no accounts, no analytics and no tracking, and we don't
run servers that hold your data.

## Noaam for Mac

Noaam keeps your folders, items, Spaces, settings and the journal of what you
worked on in files on your Mac, under `~/.config/noaam` and
`~/Library/Application Support/Noaam`. Delete them and they're gone.

The command palette can search your conversations. For that Noaam keeps an index
of which words are in which message, also only on your Mac. Turning off Settings ›
Storage › **Search in conversations** deletes the index. Your conversations stay
where your agents keep them.

Noaam connects to the internet only to:

- **check for updates**: it reads `noaam.dev/appcast.xml` and downloads new
  versions from GitHub. Nothing about you or your Mac is sent.
- **connect to a remote machine**, if you add one: your Mac downloads
  `noaam-server` from GitHub, then copies it to your machine over ssh and talks
  to it through that connection. Files you drop on a remote session stay on that machine
  until you delete them. Claude Code's transcripts are copied to
  `~/.claude/projects` on your Mac and stay there.
- **fetch tool icons** you pick from the icon catalog, once each, from
  jsDelivr.
- **talk to the voice assistant's provider**, if you turn the assistant on:
  your voice goes straight from your Mac to the provider you chose (OpenAI or
  Google), with your own API key, under that provider's terms. When you talk
  from the iPhone, the phone sends your voice to your Mac over its encrypted
  link, and the Mac passes it on; the key stays on the Mac.
- **run App control**, if you turn it on: what you say, and the text and
  buttons of the window it's working in, go from your Mac to OpenAI with your
  own API key. It's off until you turn it on in Settings › App control.

The agents and tools Noaam opens (Claude Code, Codex, VS Code, browsers) are
separate programs with their own privacy terms. 

If you let an agent ask what's selected in an app beside it, Noaam gives it that
selection when it asks. That can be unsaved code in VS Code or cells in Numbers,
and it goes where that agent sends its work. The journal records that it asked,
never what was selected. Messages you or your agents send through Noaam to an
item are in the journal as you wrote them, so don't send a password that way.

## Noaam for iPhone

The iPhone app talks only to Noaam on your own Mac, over an end-to-end
encrypted link set up when you pair them. It goes over your local network or
your Tailscale network, never through a server of ours. The app keeps its
pairing in the iPhone's keychain and its settings on the phone. If it
can't reach your Mac, it keeps journal entries until it can send them.

It asks for:

- **the camera**, only to scan the pairing code your Mac shows;
- **the local network**, to reach your Mac;
- **Face ID**, unless you turn it off in the app, so nobody else can drive your Mac from the
  phone.

## This website

noaam.dev uses Cloudflare Web Analytics to count visits, and counts
downloads together with the site or campaign that led to them.

## Contact

Questions: [start a discussion](https://github.com/conformal-link/noaam-site/discussions).
