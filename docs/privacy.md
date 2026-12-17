# Privacy

Noaam collects nothing about you. There are no accounts, no analytics, no
tracking and no Noaam servers holding your data.

## Noaam for Mac

Everything Noaam keeps (your folders, items, Spaces, settings and the
journal of what you worked on) stays in files on your Mac, under
`~/.config/noaam` and `~/Library/Application Support/Noaam`. Delete them and
it's gone.

Noaam connects to the internet only to:

- **check for updates**: it reads `noaam.dev/appcast.xml` and downloads new
  versions from GitHub. Nothing about you or your Mac is sent.
- **fetch tool icons** you pick from the icon catalog, once each, from
  jsDelivr.
- **talk to the voice assistant's provider**, if you turn the assistant on:
  your voice goes straight from your Mac to the provider you chose (OpenAI or
  Google), with your own API key, under that provider's terms. When you talk
  from the iPhone, the phone sends your voice to your Mac over its encrypted
  link, and the Mac passes it on; the key stays on the Mac.

The agents and tools Noaam opens (Claude Code, Codex, VS Code, browsers) are
separate programs with their own privacy terms. Noaam doesn't send their
content anywhere.

## Noaam for iPhone

The iPhone app talks only to Noaam on your own Mac, over an end-to-end
encrypted link set up when you pair them. It goes over your local network or
your Tailscale network, never through a server of ours. The app keeps its
pairing in the iPhone's keychain and its settings on the phone, nothing more.

It asks for:

- **the camera**, only to scan the pairing code your Mac shows;
- **the local network**, to reach your Mac;
- **Face ID**, if you turn it on, so nobody else can drive your Mac from the
  phone.

## Contact

Questions: open an issue at
[github.com/conformal-link/noaam-site](https://github.com/conformal-link/noaam-site/issues).
