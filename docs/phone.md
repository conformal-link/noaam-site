# Noaam on iPhone

## Pair

1. On the Mac: Noaam › Settings › Phone › **Allow paired phones**.
2. **Pair a Phone…**, then scan the code with Noaam on the iPhone.

Each Noaam profile pairs on its own.

## Away from home

At home the phone finds the Mac on your Wi‑Fi. Anywhere else it reaches the
Mac through [Tailscale](https://tailscale.com), a free private network
between your own devices.

1. **Mac:** install [Tailscale](https://tailscale.com/download/mac) and sign
   in. Settings › Phone shows **Away from home** green once it's connected.
2. **iPhone:** install [Tailscale](https://apps.apple.com/app/tailscale/id1470499037),
   sign in with the same account, and leave it on.
3. **Test:** turn off Wi‑Fi on the phone. Noaam's Macs tab says
   **Connected over Tailscale**.

The Mac has to be awake: a sleeping Mac can't answer. A MacBook with its lid
closed sleeps unless it's on power with a display attached.

## Security

Each phone makes its own key, kept on the phone; the code only introduces
it. Every connection is encrypted with fresh keys, and the Mac says nothing
about itself until the phone proves its key. **Unpair** cuts a phone off.
What a phone may do to your sessions (send, answer, interrupt, start) is
what Settings › Tools › Remote control allows.
