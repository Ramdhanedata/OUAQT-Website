# The licence API

What the desktop app does, and what it may rely on. Written for whoever builds
that app, including a version of us in six months.

The shape of the thing: **the app is correct on its own.** It holds a signed
licence file that says not only when the licence ends but what all the rules
are, so a shop behind a closed shutter with no signal behaves exactly as it
would online. The endpoints below exist to start that file and to refresh it,
never to be asked permission.

## The one rule about what these endpoints accept

No sale, no stock movement, no customer credit, no cash close and no backup
may ever be sent here. Both request schemas are **strict**: a body carrying a
field that is not listed is refused with `400 invalid_request` before anything
reads it. There is no branch in either route that could store trade data,
because there is no field to store it in.

`scripts/licence-client.mjs` proves it on every run, by trying.

## Activation

```
POST /api/licence/activate
{
  // One of these two, never both. See "Two ways in" below.
  "serial":     "RXVE7DV3",         // what the owner types (an old one with a hyphen is the same)
  "token":      "<one-time, from the website>",
  "deviceId":   "a-stable-id",      // the app's own id for this computer
  "deviceName": "Caisse",           // optional, shown to the owner
  "platform":   "windows",          // or "mac", or "phone" (the app in a phone's browser, see below)
  "appVersion": "0.1.77",           // optional: the software's own version, kept on the device's row (0041)

  // The machine, in three salted hashes. Never a serial number.
  "fingerprint": {
    "board":   "<sha256 of salt + motherboard/BIOS serial>",
    "disk":    "<sha256 of salt + system disk serial>",
    "machine": "<sha256 of salt + OS machine id>"
  }
}
```

```jsonc
200 {
  "licence":              "<signed>",   // see below
  "serial":               "XXXXXXXX",   // the shop's own numéro de série, to show when the trial ends
  "deviceToken":          "<keep this>", // shown once, needed to refresh
  "configurationVersion": 3,             // name it back on every refresh

  // Everything the app needs to rearrange itself, in one response, so a
  // shop on a borrowed hotspot is online for one call and no more.
  "configuration": { /* the builder's configuration, same schema as app-ui */ },
  "products":      [ { "name": "...", "price": 12050, "quantity": 24, /* ... */ } ],
  "staff":         [ { "name": "...", "role": "manager | cashier" } ],
  "logo":          { "colour": "<signed url>", "mono": "<signed url>" } | null,
  "supportWhatsapp": "2222...",          // for the app's "contact OUAQT" button

  // How to pay, for the end-of-licence window. See "Paying" below.
  "payTo":  [ { "app": "bankily", "name": "Bankily", "nameArabic": "بنكيلي", "number": "38087272" } ],
  "prices": [ { "plan": "annual", "amount": 1800000 }, { "plan": "semiannual", "amount": 900000 } ]
}
404 { "error": "unknown_serial" }
403 { "error": "bad_token" }           // wrong, already used, or expired
409 { "error": "device_limit", "maxDevices": 2 }
409 { "error": "different_business",   // this PC's database belongs to another shop
      "shop": { "id", "name", "nameArabic", "pack" } }  // the shop the proof is for
409 { "error": "other_product",        // a Mizan serial in Diwan, or a shop's serial in Mizan
      "product": "diwan | mizan" }     // which software the serial is for
403 { "error": "trial_not_available",  // only when a trial would start
      "because": "same_machine | same_phone | same_business | no_fingerprint",
      "supportWhatsapp": "2222..." }
503 { "error": "no_signing_key" }      // never on a working deployment
```

Mizan, the accounting software, calls the same endpoint with
`"product": "mizan"` in the body. Diwan sends nothing there, and nothing
means Diwan. A serial only opens the software it was made for: a business
whose pack is `mizan` activates Mizan and nothing else. Its prices are
Mizan's own, and the first payment after the trial carries the activation.

**Prices are integers in minor units.** 1 MRU is 100, so `12050` is 120,50 MRU.
Never a float, never a formatted string, anywhere in this API.

The logo arrives as two short-lived signed URLs rather than as bytes, because
the response is already the largest thing a shop downloads on a hotspot and
the images are the part that can be fetched again. Fetch them during
activation and store them locally; the URLs expire.

`configuration`, `products` and `staff` are what the owner had when he
activated. Anything he changes afterwards from his phone arrives at the next
refresh.

Keep the `deviceToken`. It is shown once and is how the app proves it is
itself when refreshing. Store it beside the licence file.

Activating the **same `deviceId` again is not a second computer.** A
reinstall, a crash, a licence file removed by a cleanup tool: all look like
this, and none should cost the owner one of his two machines. The token is
replaced each time.

The **trial starts here**, not at account creation: an owner who builds his
software on Friday and installs it on Monday should not lose the weekend.

### Two ways in, and nobody types on the PC they built on

**A PC owner must never type his serial.** He built his software on the
machine he is about to install it on; asking him to copy a code from one
window into another is a step we invented.

| He built on | What he does |
| --- | --- |
| His phone | Step 4 shows the serial and the short address to open on the shop PC. He types the serial there, once. |
| The shop PC | Step 4's download button installs. On its first start the app asks the website whether it was downloaded from where it stands, and opens its shop with nothing typed. |

The serial is still the licence for everybody. A second device, a reinstall,
a support call and an offline renewal all use it, which is why step 4 keeps
showing it on the PC path, smaller, as the thing to keep.

#### Opening by itself: `nearby`

Pressing the download at step 4 (or on the account page) makes a one-time
token as below, and the token keeps two more things: which system the
download was for, and a mark of the connection it came from. The mark is an
HMAC of the public address under the licence signing key, with an IPv6
address cut to its /64 (`builder/licence/place.ts`); it is never the address
itself, and it is cleared once the token is spent.

On its first start, with no licence yet, the app sends `{ nearby: true }`
in place of a serial or a token. The website takes the connection the
request arrives from and looks for unspent tokens with the same mark, for
the same system, made in the last `activation_nearby_hours` (6 by default).
Only when they all belong to one shop is one taken, and activation carries
on exactly as with a token. None, or tokens from two shops (a café's Wi-Fi),
answer `404 no_nearby` or `409 nearby_ambiguous`, and the app shows the
serial screen as before, without a message. A real refusal (the trial, a
full shop, another shop's computer) is shown there, as it is for the link.

The shop opened by its number on a computer (the configuration code path)
makes its token with the mark too, for any system.

#### The one-time token

The website creates it when an owner reaches step 4 on a PC. It is not the
serial and cannot be used as one.

- opaque random bytes, stored hashed, never stored in the clear
- **one device, once.** Consumed the moment an activation succeeds
- expires 24 hours after it is made
- belongs to one business and can activate nothing else
- **never written to a log, an error message, an audit row or a screen.**
  It travels from the page to the app and is spent

The app sends it in place of `serial`. Everything else about activation is
the same, including the trial rules and the response, so there is one
activation path and not two.

#### A computer that already holds a shop

If this machine's database already belongs to a shop, the app sends that
shop's id as `expectBusinessId`. A serial, token or nearby proof for any other
shop is refused with `different_business` **before** anything happens on our
side: no trial starts, no device is registered, no claim is written, and a
token is handed back unspent.

The refusal names the shop the proof is for, so the app can ask the owner:

```jsonc
409 {
  "error": "different_business",
  "shop": { "id": "uuid", "name": "Pharmacie Test", "nameArabic": null, "pack": "pharmacy" }
}
```

Whoever holds the proof could activate that shop anyway, so naming it tells
him nothing more.

The app asks whether to open that shop (he chose a pharmacy on the website
after trying a hotel on this computer, and the software he gets must be the
one he chose). On yes, the other shop opens in **a folder of its own**
beside the first, and activates there with the same proof. The database
the computer already had is never deleted, overwritten, renamed or moved:
it stays where it was, whole, and Settings opens it again without the
network. If the new shop cannot open (a trial refused on this machine, no
network), the app goes back to the shop it had, says why in one sentence,
and removes only the empty folder it made for the attempt.

The app asks this at three moments: when the link from step 4 arrives, at
each start while a download from this connection is fresh (the nearby
question, asked of an app that already has its shop), and when a serial is
typed in Settings. A "no" to a nearby download is not asked again for a day.
The same shop's own proof asks nothing: it brings that shop up to date, so a
trade changed on the website is on screen at once.

#### How the link opens the app

A registered URL scheme: `ouaqt://activate?token=...`

**Windows.** The installer registers the scheme, so the button works as soon
as the install finishes. Electron takes the single-instance lock and reads
the URL from `argv` on a cold start, or from `second-instance` when the app
is already open.

**macOS.** The scheme is declared in the bundle, but LaunchServices only
takes notice once the app has been opened. Step 4 on a Mac therefore says to
open the app once after installing, and then to press the button. This is not
a flaw we can code around, and an instruction that matches what actually
happens is better than a button that silently does nothing.

**When it does not work.** A browser that refuses the scheme, a token that
has expired, a token already spent, a machine where the scheme never
registered: all of them end the same way. The app shows the serial screen
with one plain sentence about what happened and where his serial is. Nobody
is ever stuck on a screen with no way forward.

### One trial per shop, one per device for each trade

A trial is claimed once, against three marks: the machine, the owner's login
phone, and the business. A second trial matching any of them is refused with
`trial_not_available`.

The machine and the phone count per trade (the shop's `pack`, decided
2026-11-09): a computer that had the restaurant trial may still start the
pharmacy trial, once, and the same goes for the owner's number. Reinstalling
the restaurant software on it gets no second trial. The business mark has no
trade: one shop, one trial, whatever it is rebuilt as.

Each claim keeps the trades its trial covered (`trial_claims.packs`, 0039).
A shop rebuilt on the website as another trade while its trial runs is
settled on the next follow (`settleTrade`, called from `followAnswers`): if
none of its devices and not its owner's number tried that trade in another
shop, the trade is added to the claim and the trial carries on; otherwise
the trial ends at once, unless staff had granted one by hand, and the
refusal is written as `trial_refused` with `tradeChange` in its detail. The
refresh follows the draft before reading the licence, so the new trade and
the ended trial arrive in the same answer.

The fingerprint travels as three salted hashes and never as serial numbers.
Two of the three agreeing is enough to call it the same machine, so a
replaced disk or a reinstalled system does not cost an owner his trial, and
three different parts is a different computer. How many must agree is a
setting.

`403 trial_not_available` is **not an accusation and must never be shown as
one.** A second-hand PC and a machine repaired with new parts both land here,
and both of those owners are honest. Show the reason in his own words, show
the WhatsApp number that came with the error, and stop. Someone grants the
trial by hand from the admin area and his next activation works.

`no_fingerprint` means this build sent none. Tell him to update the app
rather than telling him he was refused.

None of the softer signals (the same logo, the same product list, a shop name
that looks like an earlier one) ever refuse anything. They are written down
for a person to look at.

### A phone

The same software also runs in a phone's browser, served from `/app` (built
in the desktop repository, see its `docs/PHONE.md`). It activates exactly
as a computer does, with `platform: "phone"`, and counts against the same
`maxDevices`. Two differences:

- Its fingerprint has only `machine`: a random id the phone keeps, hashed
  the way a computer's parts are. `board` and `disk` are null, which
  `sameMachine` reads as "not reported", never as a match. A phone is known
  again by that one part, so it has one free trial for each trade like a
  computer.
- It never asks `nearby`. A phone opens from a link carrying the serial
  after the `#` (`/app/index.html#serial=XXXXXXXX&lang=fr`, from the account page)
  or from the serial typed. `nearby` with `platform: "phone"` answers
  `404 no_nearby`.

Applying `0032_phone_devices.sql` is what lets a phone register; before it,
the database refuses the row and activation answers `502 not_activated`.

On a **preview deployment only**, a phone can also open an invented shop with
no serial and no database: `/app/index.html#serial=TESTSHOP`, or `TEST` and any
other trade (`TESTPHARMACY`, `TESTBAKERY`...). The licence lasts 30 days, is
signed with the preview's test key, and a production build refuses it. See
`builder/licence/preview-test-shop.ts`. In production these codes answer
`404 unknown_serial` like any other wrong number.

## Refresh

```
POST /api/licence/refresh
{
  "businessId":           "uuid, from the licence file",
  "deviceId":             "the same id",
  "deviceToken":          "the one from activation",
  "configurationVersion": 3,       // optional: what the app already holds
  "appVersion":           "0.1.77"  // optional: the software's own version, as on activation
}
```

```jsonc
200 {
  "licence":              "<signed>",
  "serial":               "XXXXXXXX",   // the same, for a computer activated by a link
  "configurationVersion": 4,
  // Null when the version the app named is still the current one.
  "configuration": { /* ... */ } | null,
  "products":      [ /* ... */ ]  | null,
  "staff":         [ /* ... */ ]  | null,
  "logo":          { "colour": "...", "mono": "..." } | null,
  "supportWhatsapp": "2222...",
  "payTo":  [ /* as at activation */ ],
  "prices": [ /* as at activation */ ]
}
403 { "error": "wrong_token" }
404 { "error": "unknown_device" }     // released, or never activated
```

Call it when there is a network and the file is older than `refreshAfter`.
**Never block the shop on it.** A failure means carry on with the file you
have; that is what the grace days in it are for.

`unknown_device` means the owner freed this computer from his account. Tell
him it was released and offer to activate again.

The four travel together, keyed to `configurationVersion`. Anything that
changes a product, a member of staff or a setting writes a new configuration,
so one number answers for all of them. An app that names the current version
gets four nulls and a small response; one that names nothing, or an older
number, gets the lot.

Before answering, the route brings the shop up to date with what its owner
last did on the website: his answers, his shop's name, his logo and his staff
list. A difference in any of them is a new configuration version, so the app
picks it up on this call. A new logo is a new file whose name carries its
fingerprint, which is how the change is seen. The app keeps the logo it has
when a new one fails to download, and adds staff names it does not have yet;
it never removes one.

Omitting `configurationVersion` is always safe. It costs a larger response
and never a wrong one, which is the right way round for a first install or a
licence file restored from a backup.

## The licence file

`<base64url payload>.<base64url Ed25519 signature>`

Verify it with the public key built into the app, using `verifyLicence` from
`app-ui/licence-file.ts`, which is the same function the website uses. It
needs WebCrypto Ed25519: Chromium 137 or later, so a recent Electron.

```jsonc
{
  "version": 1,
  "businessId": "uuid",
  "businessName": "Pharmacie Essai",
  "plan": "trial | annual | perpetual | extra_device",
  "status": "trial | active | expired_trial | renewal_due | expired | suspended",
  "startsAt": "ISO or null",
  "endsAt": "ISO or null",
  "updatesUntil": "ISO or null",

  // The rules, delivered rather than assumed. All from settings.
  "maxDevices": 2,
  "renewalGraceDays": 30,
  "clockGraceDays": 2,
  "deviceReleasesPerYear": 2,
  "trialSummaryDays": 5,

  "devices": [{ "deviceId": "...", "role": "main | secondary" }],
  "renewalSecret": "what renewal codes are checked against, offline",
  "issuedAt": "ISO",
  "refreshAfter": "ISO"
}
```

If verification fails, behave as though there is no licence. Do not retry
without one and do not fall back to trusting the payload.

Check `coversDevice(payload, deviceId)` on every start. A licence file copied
onto a third machine is the ordinary way a two device limit gets tested.

## What the statuses mean to the app

| status | The shop can | The app should |
| --- | --- | --- |
| `trial` | everything | show days remaining |
| `active` | everything | nothing |
| `renewal_due` | everything | remind once a day, and offer the payment page |
| `expired_trial` | read only | explain, and offer the payment page |
| `expired` | read only | the same |
| `suspended` | read only | say to contact us |

**Read only never means hidden.** Every sale, debt and stock count already
recorded stays on screen whatever the status says. Nothing is ever deleted,
and a payment puts the rest back the same minute.

`clockGraceDays` is how much backwards clock movement to forgive before
treating the machine as tampered with. A shop computer whose battery has died
is not a fraud.

`trialSummaryDays` is how many days before a trial ends the app shows the
owner what his own shop did with it: sales rung up, credit carried, evenings
the till did not match. **Those figures are computed on his machine from his
own data and never leave it.** There is no field in this API that could carry
them and no endpoint that would take them, and there must never be one. Only
the timing travels, and only in this direction.

## Paying

When the licence ends, the app's window tells the owner how to pay, from
his phone, in the app he pays with: send the amount to the number, write his
serial in the payment's note, take a screenshot, and scan the window's code.
The page it opens (`/payer#SERIAL`) asks for the screenshot and nothing
else: the amount read off it says how long he paid for, a month, two, three,
six or a year (the longest it covers: between the six months' price and the
year's six months, above the year's a year, and the page tells him to ask
OUAQT for what he sent beyond that price), and the number it went to says
which app. Less than the smallest
price buys nothing and is refused. When every check passes the
licence opens at once, and the app, which asks every few seconds while that
window is open, says what was bought and opens again.

`payTo` and `prices` are what that window needs, and they come with every
activation and refresh, like `supportWhatsapp`, so a new number or a new
price reaches every shop at its next refresh with no new installer. They are
read from the same settings as the payment page (`payHelpFor` in
`builder/payment/pay-help.ts`), so the window and the page never disagree.

- `payTo`: the apps that have a receiving number, in the page's order, each
  named in Latin and Arabic script. Empty when no number is set.
- `prices`: what this shop pays for each length it can buy, longest first,
  in minor units, at its own price (launch or standard). `plan` is one of
  `annual` (12 months), `semiannual` (6), `quarterly` (3), `bimonthly` (2)
  and `monthly` (1), the last three since 2026-11-06. A price that is not
  set is left out, never sent as zero. An app should skip a plan it does not
  know rather than fail: new lengths may be added.

Keep the last ones received. An app that has none yet, from a website older
than these fields, shows the payment page's number and no amount.

## Renewal codes, for a shop with no network

The app shows a **device code**: `deviceCodeFor(deviceId)` from
`app-ui/codes.ts`, ten characters in two groups. The owner reads it to us. We
read back a **renewal code** of the same shape, and he types it in.

```ts
import { verifyRenewalCode } from "app-ui/codes";

const checked = await verifyRenewalCode({
  code,                    // what he typed
  deviceCode,              // what this computer shows
  secret: licence.renewalSecret,
});
// { ok: true, endsAt: Date } | { ok: false, reason: "malformed" | "wrong_code" }
```

Both functions are pure and offline. The code is tied to one device code and
to that licence's own secret, so a code read out to the wrong shop does
nothing at all, and a code for one computer fails on another. Tested both
ways in `app-ui/codes.test.ts` and again in the CLI client.

The alphabet has no `0`, `O`, `1`, `I` or `L`. Somebody is reading these out
loud over a bad line.

### Why the secret is in the file

Checking a code with no network means holding the material to check it with,
and there is no way round that: the shutter is down, there is no signal, and
the owner is reading ten characters off a WhatsApp message.

What it costs: an owner who digs the secret out of his own licence file could
mint himself a renewal code. What it does not cost: anything lasting. The
server's dates win at the next refresh, so a forged extension survives exactly
as long as the shop stays offline, and the attempt is visible here because no
matching code was ever generated.

The alternative is an Ed25519 signature the app verifies with the public key
it already has, which is sound and is sixty four bytes. Nobody reads that down
a phone. If this trade is not acceptable, the answer is not a longer code: it
is that offline renewal stops being offered.

## Trying it

```bash
npm run licence:client                      # against localhost
npm run licence:client https://your-preview # against a deployment
```

It creates a throwaway shop, activates two computers, is refused a third,
frees one, refreshes, renews from a code, tries a code on the wrong computer,
and tries to post sales and stock. Then it deletes everything it made.

## Keys

```bash
npm run licence:keys
```

`LICENCE_SIGNING_KEY` on the server, `LICENCE_PUBLIC_KEY` built into the app.
Replacing the pair makes every licence already issued unverifiable, and every
shop holding one stops working. It belongs in the launch checklist, not in a
hurry.

## A shop built in test mode

Staff test the software on their own computers, which have had trials
already, so the one-trial-per-machine rule would refuse every test shop after
the first. A shop created while the test-mode cookie is set (Réglages, "Tester
le créateur", in the admin area) is given a trial override at creation, the
same override "Donner un essai" writes by hand, with the reason "Créé en mode
test depuis l'administration" and a `trial_granted_test_mode` audit event.
The cookie is signed by the server and only set from the admin area, so an
owner cannot obtain one.

## OUAQT's own test devices

The override above follows the shop, and only shops built in test mode. A
test device follows the device: Adel's Mac and iPhone, which install shop
after shop of the same trade (0040, `tester_devices`). A computer is marked
from the devices list (Postes, or a client's page: "En faire un appareil de
test"), which copies the fingerprint and device id it sent; the Mac was added
directly from the fingerprint it computes. Activation knows it the way the
trial rules know any machine (two of a computer's three parts, or the same
device id), or by an iPhone's pass (below), and then:

- the trial starts in every shop it activates, and the claim it writes keeps
  no fingerprint and no phone number, so a test never refuses a customer
  later (`trial_started` carries `testerDevice: true`);
- it takes none of a shop's device places, and is not counted against them
  once it is there;
- a shop running on it keeps its trial when rebuilt as another trade;
- it is not refused for having run a shop staff banned (that shop stays
  banned).

An iPhone has no lasting marks (each shop on its home screen is a new app
with a new random number), so it carries a pass. The admin page "Appareils de
test" makes a QR code holding a one-time code, valid `ENROL_MINUTES` (15). The
iPhone scans it and opens `GET /api/tester-device/enrol?code=…` in Safari, which
spends the code and sets the HttpOnly cookie `ouaqt_tester_pass`. Every shop
added to the home screen afterwards starts with a copy of Safari's cookies
(WebKit, Safari 17.2 and later), and the phone app calls this same origin, so
its `POST /api/licence/activate` carries the pass. Each install recognised that
way is written as its own row (`via` the pass row), so the trade and device
place rules that read stored devices know it too; removing the iPhone removes
them. Icons added before the scan have no pass: delete and add them again.

On Adel's iPhone (2026-11-10) the icon's activation carried no cookie, so the
pass also travels in the phone app's address, as `?tp=` (it stays in an icon's
address the way `#serial=` does): the account page's phone button adds it when
the readable `ouaqt_tester` mark says the browser holds a pass
(`GET /api/tester-device/carry` hands it back), the scan page has a button
with it, and the middleware reopens `/app/index.html` with it for a browser
holding the cookie (page navigations only, never the service worker's fetch).
An icon opening with `?tp=` gets the cookie in its own store, and activation
also reads `tp` from a same-site `/app/` referrer.
Only hashes of the code and the pass are stored. Not an IP address: one
address is shared by everyone on the same connection.

An unreadable list counts as empty, so a failure only ever means today's rules.


## Between a shop's devices

`POST /api/sync` is the post box a shop's devices use to see each other's work.
The device proves itself as at refresh, and sends and collects in one call:

```json
{ "businessId": "…", "deviceId": "…", "deviceToken": "…", "after": 0, "send": ["sealed base64"] }
```

```json
{ "received": [{ "id": 1, "body": "sealed base64" }], "cursor": 1, "more": false, "gap": false }
```

Each message is sealed on the device (AES-GCM, key by PBKDF2 from the serial and
the business id), so the server only checks that it looks sealed. `after` is the
last message the device has written down: anything every other device has read is
deleted, and nothing stays past 45 days. `gap` tells a device away longer than
that to ask the others to send everything again. The rules are in
`builder/sync/relay.ts`, with their tests beside them.

## Mizan: people and their accounts (0045)

Everyone who works in a Mizan company signs in with his own phone number and
password. The owner is the first administrateur. He invites the others from
Mizan and gives each a role: `admin`, `comptable`, `commercial` or
`caissier`. Mizan enforces the roles itself.

`POST /api/mizan/sign-in`

```jsonc
{ "phone": "38087272", "password": "…", "deviceId": "mizan-…",
  "create": true,                        // optional: an invited person's first sign-in sets his password
  "businessId": "<uuid>", "deviceToken": "…" }   // optional: on an activated computer
200 { "companies": [ { "businessId", "name", "role", "serial" } ],
      // with businessId and a matching device token:
      "member": { "id", "name", "phone", "role", "active", "joined" },
      "memberToken": "…", "members": [ … ] }
401 { "error": "wrong_password" }
404 { "error": "no_company" | "no_invitation" }
403 { "error": "not_member" | "unknown_device" }
409 { "error": "account_exists" }
```

On one of the company's computers, `phone` may also be the person's name as
the company knows him. Two people with the same name get `409 name_ambiguous`,
and a name on a computer that isn't activated yet gets `400 use_phone`.

`POST /api/mizan/members` takes `{ businessId, deviceId, memberToken,
action: "list" | "invite" | "update" | "remove", member? }`. Any member can
list, and only an administrateur can change anything. `member.password` (8
characters or more) sets the password for someone being added or changed. It
is only set for an account this company alone uses. Someone who belongs to,
or owns, another company keeps his own password, and the answer then carries
`passwordKept: true`. A company always keeps
one administrateur (`last_admin`). The answer is the whole list. Someone who
is removed gets `401 signed_out` on his next call.

A Mizan company may run on `mizan_max_devices` computers (5 to start),
counting all its members together.
