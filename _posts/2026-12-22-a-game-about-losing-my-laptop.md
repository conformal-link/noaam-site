---
layout: post
date: 2026-12-22 17:00:00 +0100
title: I made a game about losing my laptop
seo_title: "I made a browser game with Opus 5.6, about losing my laptop"
description: "How a small co-op browser game got made in an afternoon with Opus 5.6 and three.js: three tries at the characters, voices, and a real recorded session inside it."
lede: I needed a video of my phone talking to my laptop. Instead of filming one, I made a small co-op game with Opus 5.6.
keywords: ["Claude Code", "three.js", "browser game", "co-op game", "AI game development", "It Takes Two", "Noaam"]
image: /assets/shots/play.webp
---

Noaam lets you write to a Claude Code session on your Mac from your phone.
The obvious way to show that is to film a phone next to a laptop. I had
what I thought was a better idea.

I also wanted to keep playing in the world of *It Takes Two*. So I asked
Opus 5.6 for our own take on it: two small characters in a bedroom,
where the phones and computers are real Noaam sessions. The laptop is lost
somewhere in the mess. You find it by picking up the phone and asking
Claude to meow.

<figure>
  <a href="/play/"><img src="{{ '/assets/shots/play.webp' | relative_url }}" width="2400" height="1350" alt="Wick, a knitted creature, Dolores, a red rotary telephone, and Glug, a bottle with a cork head, stand on a rug beside a phone as tall as a stack of books."></a>
  <figcaption>Wick, Dolores and Glug. <a href="/play/">Play it in your browser</a>, on a computer.</figcaption>
</figure>

There was something to play after half an hour. It was on this site a bit
over two hours after I'd asked. Most of the time in between went into the
characters.

## Three tries at the characters

The characters come from my son. He has a knitted Pokémon, and he said he
wanted to be that. Then I asked him who I should be. He saw my water bottle,
so that's who I am.

Claude's first two were an egg with ears and a flask with a face. They were cute, and they belonged in
some other game.

The second pair got arms, boots and big eyes. I didn't like the eyes. Claude
changed them, and then I saw that the eyes weren't the problem: they still
didn't look like they came from that universe.

Claude had been working from memory. This time it looked up the character
art first and came back with something I hadn't put into words. The
characters in *It Takes Two* are dolls of people. They have long legs,
small heads, hands with fingers and clothes somebody could have sewn.

<figure>
  <img src="{{ '/assets/blog/game-designs.webp' | relative_url }}" width="2880" height="720" alt="The same spot on the rug three times. First an egg-shaped knitted rabbit and a round flask with a face. Then a knitted rabbit with a scarf and big eyes, and a flask with copper arms. Last a slim knitted figure in a jumper and trousers, and a stout gentleman with a flask for a belly and a carved cork head." loading="lazy">
  <figcaption>First, second and final. I rendered all three again for this post, from the code of that afternoon.</figcaption>
</figure>

So Wick got a cable-knit jumper and corduroys. Glug became a stout
gentleman whose belly is the flask and whose head is the cork, which means
he has to take his head off to pour.

<figure>
  <img src="{{ '/assets/blog/game-water.webp' | relative_url }}" width="2400" height="1350" alt="Glug holds his own cork head in one hand while water arcs out of his neck and onto Wick, who hangs from a strap. The subtitle reads: Head off. Don't look. I hate it when people look." loading="lazy">
  <figcaption>Wick is too light to pull the strap down. Wet wool is heavier.</figcaption>
</figure>

There are no 3D model files in the game. The stitches, the rug and the
faces are all built in JavaScript with three.js when the page loads.

## Dolores

*It Takes Two* has a talking book who turns up to explain things. I wanted
somebody to explain the technology, and Claude came up with Dolores, a
rotary telephone from 1962 who is offended by phones without a cord.

Claude wrote the dialogue too. I got worried it would turn into slop, so I
asked to see every line. Claude agreed with me and offered a tidier version.
"Ooh, a strap. Every problem has a strap" became "Is that a strap? I'm
pulling it." The rewrite was much worse. I changed two of Dolores's lines
and kept the rest as it was.

An OpenAI voice model performed the lines, each with a note on how to say
it, and filters gave each character their sound. The music and most of the
sound effects are generated in the browser while you play.

## The session is real, but recorded

In the first version the laptop in the game was a live Claude Code session
on my Mac, and the phone was the real Noaam iPhone app, paired with it. You
typed your message in the game, Claude ran a command, and the bed meowed.

That works for me, because my Noaam is connected to the game. People playing
it on the internet don't have theirs connected.

So the public version plays back one session. The message is "i can't find
my laptop. meow until i do". What you see on the phone and the laptop is
what they showed that day, and nobody edited what Claude said. An earlier
take had an odd remark in it, so we recorded another one.

<figure>
  <img src="{{ '/assets/blog/game-phone.webp' | relative_url }}" width="2400" height="1350" alt="The giant phone shows the message i can't find my laptop, meow until i do, and Claude's answer: Meowing now, every 4 seconds for up to 75 meows. Wick asks: Did the bed just meow?" loading="lazy">
  <figcaption>Claude's real answer, in the iPhone app.</figcaption>
</figure>

There is a trick to the meow. The folder that session ran in has a small
`meow` program and a note that tells Claude how to use it. Claude read the
message, started the program in the background, and stopped it when it was
told the laptop had been found. The recording has five meows, four seconds
apart. If you take longer to find the laptop, the game carries on at that
pace.

<figure>
  <img src="{{ '/assets/blog/game-laptop.webp' | relative_url }}" width="2400" height="1350" alt="The laptop on the bed shows the same Claude Code conversation in the terminal: the message from the phone, then found you, you can stop now, and Claude's reply: Good, the meowing is stopped." loading="lazy">
  <figcaption>The same conversation on the laptop. This is what the video would have shown.</figcaption>
</figure>

## Co-op

I've played *It Takes Two* with my son several times over in local co-op, so
I wanted to do the same here. You play on one screen, with two controllers or
one keyboard, or alone, swapping between the two. Claude tests it by playing it: a script steers two
simulated controllers through the whole level, from the menu to the end.

[Play "Where did I put it?"](/play/) It takes a few minutes and needs a
computer. If you'd like your own phone and laptop to do this, that's
[Noaam](/), and it's free.
