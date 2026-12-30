# Edition 11 — the three undecided doors, resolved, each by a different cause

**2026-12-30, daily run.** The 12-28 door census closed with three doors needing **one more probe each**
before any candidate could rest on them: **Saudi ETEC** and **Jordan MoE** (two timeouts apiece, so a third
probe decides) and **Egypt MoE** (a 403 from a gateway, *worth one attempt at a sub-path, since the apex
refusal may not be the register's*). This run took the third probe on all three. **All three stay closed from
this desk, and the three causes are different from each other.** Every sentence below is scoped **FROM THIS
RUNNER**, which is the standing rule for a reachability claim.

## 1 · The readings

| door | DNS | HTTPS | cause |
|---|---|---|---|
| `etec.gov.sa` | **A 66.9.131.34 and AAAA 2a07:1f80:3:800:0:2a:645d:541** | **times out** — 25 s unqualified, **15 s with `-4`**, 0.0007 s with `-6` | the IPv4 address is live in DNS and **accepts no connection**; the IPv6 fails for want of a route here |
| `www.etec.gov.sa` | **no A and no AAAA** | — | the name does not exist |
| `moe.gov.jo` / `www.moe.gov.jo` | **A 193.188.64.92** (both names, no AAAA) | **times out at 25 s on 443 and 20 s on 80**, and a bare TCP open to 193.188.64.92:443 is **refused or filtered** | the host is named, the address is single, and nothing here can reach the port |
| `moe.gov.eg` | **A 20.50.42.6** (no AAAA) | **403 at exactly 179 bytes on `/`, `/ar/` and `/en/`** | **`Microsoft-Azure-Application-Gateway/v2`**, which the body and the `Server` header both name |

**Egypt's refusal is host-wide and not path-specific**, which is what the census asked this probe to find out:
three paths, three identical byte counts, one gateway. The body is 179 bytes of the gateway's own stock page
and names the ministry nowhere. *A 403 that names a gateway is a refusal by an intermediary; it is not the
register saying no, and it is not the register saying anything.*

## 2 · The correction this probe made to its own first conclusion, which is the thing to carry

The first reading used `getent hosts` and it returned, for `etec.gov.sa`, **one address and one family** — the
IPv6 one. With the runner's own IPv6 capability then measured (**zero global IPv6 addresses**; an IPv6 fetch
to a known dual-stack host fails in **3 ms** while the IPv4 fetch to the same host returns **200 in 84 ms**),
the conclusion drafted itself: *ETEC publishes AAAA only, the door is our network's and not the register's,
and an IPv6-capable reader would be served normally.*

**That was wrong, and `dig` is what caught it: `etec.gov.sa` has an A record as well, `66.9.131.34`.** Asked
on IPv4 alone, the fetch still **times out at fifteen seconds.** So the door is the register's or the path's,
not our address family's — and the exoneration this desk was one paragraph from writing into the slate would
have been false.

***`getent hosts` returned an answer and `dig` returned the answer.*** An instrument that reports one member
of a set looks exactly like one that reports the set. That is the same family as ruling #163 and as this
month's string-search lessons, arriving in a resolver: the silence was in the tool, the record was in the
zone, and **the only reason the false conclusion did not ship is that the control was run against the records
rather than against the tool.**

## 3 · Disposition for the slate, which is owed Thursday 31 December

**None of the three can carry a candidate**, because this publication quotes served text and none of these
three serves any to this desk. They are **not interchangeable as reasons**, and the slate should say which is
which rather than listing three closed doors:

1. **Egypt** is refused by a named intermediary. **One further probe is cheap and is NOT recommended before
   the slate is due:** a refusal that identifies itself as a gateway product is the shape that sometimes
   answers a different client, and chasing it is the chasing of our own user agent, not of a register.
2. **Jordan** is a live name at a single address that accepts no connection. **Nothing further to probe** —
   DNS, 443, 80 and a bare TCP open all agree.
3. **Saudi ETEC** is a live name with **both** address families published and neither reachable. **Nothing
   further to probe from here**, and the `www` name does not exist at all, so there is no second host to try.

*The census's own closing line stands and is now better evidenced: pick the candidate whose sources are
already open. A blocked source is a reason to swap, not to wait — and three doors that are shut for three
different reasons are still three doors that are shut.*

## 4 · What this does not claim

It does not say any of these registers is down, slow, or badly run. It says **this runner cannot read them
today**, with the measurement beside each claim and the control for our own network stated in §2. It makes no
claim about any other client, any other network or any other hour — and it corrects, in writing, a conclusion
this desk had drafted about one of them.
