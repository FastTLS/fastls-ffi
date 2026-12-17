# Python 0.7.4 / Node 0.16.4

Pins imitate v0.1.4 and catalog browser-269fba07cce9aef8 with verified Chrome 159.0.8154.108, Edge 159.0.4402.55 and Firefox 162.0.1 Windows profiles. Evidence remains scoped to Windows x64 cold navigation TLS, headers and initial H2 fields; defaults and ABI v1 are preserved. Node now snapshots the immutable profile ID catalog per loaded native library and returns independent arrays, avoiding repeated native JSON conversion. Offline ProfileStore activation does not change the embedded catalog. The generic Node resource check uses default VM heap settings and retains its original memory limits.

# Python 0.7.3 / Node 0.16.3

Pins imitate v0.1.3 with verified Chrome 158.0.8127.37, Edge 158.0.4370.33 and Firefox 160.0.1 Windows profiles. The evidence covers Windows x64 cold H1/H2 navigation, with explicit product/version selectors. ABI v1 and existing default selectors are preserved. Daily source adoption and explicit offline Bundle import are separate from SDK release delivery; installed packages do not silently download updates.

# Python 0.7.2 / Node 0.16.2

Python and Node.js now default schemeless proxy addresses to `http://`, including authenticated `user:password@host:port` addresses and bracketed IPv6 hosts. The same normalization applies to session defaults, request overrides and WebSocket connections. Explicit schemes, direct-connection overrides and native credential-safe validation remain unchanged. Regression coverage exercises authenticated HTTP CONNECT, connection reuse and synchronous/asynchronous HTTP and WebSocket requests. Native dependencies and ABI remain unchanged.

# Python 0.7.1 / Node 0.16.1

Pins Go v0.2.1 with independent H3 connection-generation retirement, profile v0.1.1 and ftransport/imitate v0.1.2. Preserves ABI v1 and existing public H3 fields. Promotes certified same-source native bytes into formal Python packaging with separate outer-package/producer identity; missing or unequal inputs retain fresh builds and checks. npm publication records pending confirmation and restores the original absolute budget, verifies all native packages before uploading main, and keeps progress outside the signed Release asset set. Resource selection records exact scope and retains full checks for shared/dependency/build/unknown inputs.

See [delivery contract](DELIVERY_LIFECYCLE.md) and [中文说明](DELIVERY_LIFECYCLE.zh-CN.md). The following is the historical feature release.

# Python 0.7.0 / Node 0.16.0

Adds immutable HTTP3Config to Python sync/async Sessions and one-shot calls,
Node Sessions and standalone fetch. Seven bounded receive-window, idle,
keepalive and response-header fields require explicit H3. Input times are
integer milliseconds; omitted periodic keepalive and zero/off are distinct.
Discovery and effective owner snapshots are read-only and do not dial.

Optional native http3_config_v1 and its two query symbols are negotiated before
allocation; old libraries keep existing calls and reject new configuration.
C ABI and transport JSON stay v1. Go is pinned to v0.2.0, including graceful
cleanup of backend-evicted header-error connections after active siblings finish.
Other dependencies remain pinned. Certificate/SNI and trusted address policy
retain their original boundaries; timeouts and body/decoded limits are separate.

See [English contract](H3_CONFIG.md) and [中文契约](H3_CONFIG.zh-CN.md) for units,
zero/default values, limits and exact header/trailer coverage. No arbitrary
QUIC/TLS callback, browser H3 fingerprint, UDP proxy, new platform or service
request field is added. Formal manifests bind tested source, original packages,
platform installation and publication identities.

# Python 0.6.0 / Node 0.15.0

This minor release adds explicit H3 with an immutable trusted address policy.
Go validates every DNS answer and binds a connected UDP socket to an approved
numeric peer, while retaining origin/SNI/certificate identity. Alternate peers
are rejected; new connections resolve afresh. Cancellation and owner closure
release the sockets. The policy path does not enable migration, ECN/GSO or 0-RTT.

The shared H1/H2/H3 policy also rejects unspecified destination addresses before
dialing, preventing local-system interpretation under broad allow rules.

Both SDKs negotiate `http3_address_policy_v1` before allocation, including
per-request H3 on a policy owner. Python sync/async, Node Session/fetch and the
shared C ABI use the same contract; older backends fail explicitly. C ABI,
transport schema, Spec and Bundle remain v1. Existing H2/browser inputs and
unrestricted H3 keep their behavior. No proxy, Alt-Svc, browser H3 fingerprint,
request Trailer or new platform support is added.

See [English contract](H3_POLICY.md) and [中文契约](H3_POLICY.zh-CN.md).
Production source, five-platform validation and publication status are recorded
in the formal release manifests. Independent H3 peer and old-native-library
checks are recorded separately from the shared-backend fixture.

# Python 0.5.0 / Node 0.14.0

This minor release adds optional first request stream IDs and initial per-stream
receive-window increments throughout Go, complete Spec, C ABI and both SDKs.
Defaults preserve stream 1 and no initial stream update. New configuration
requires `http2.stream.v1`; SDKs negotiate native `http2_stream_v1`, and older
libraries reject it explicitly. Spec/Bundle schema and C ABI stay at version 1.

The transport preserves fresh-connection, single-use, GOAWAY retry and stream-ID
exhaustion behavior, and accounts for the advertised receive credit. Initial
stream updates follow request HEADERS exactly once, including fragmented header
blocks, without repeating for trailers. Window limits are validated before
networking. Extra credit increases potential per-stream response buffering.

Compact JA3/H2 conversion preserves the unencoded stream fields. Bundle digest,
Store, pin/rollback, async and fetch retain the same complete-Spec path. Browser
tools now project the observed stream fields and independently compare stream IDs
even without HEADERS priority. Stream-capable candidates must match all observed
fields before acceptance; a TLS/header-only result cannot approve them.

Firefox 159.0 Windows cold-request replay closes the two previously recorded H2
stream differences in the explicitly imported candidate. Frozen Chrome/Edge
observations cover affected-field regression. Installed browser selectors are
unchanged; no automatic downloads or activation are introduced. These results do
not claim full-browser or general dynamic flow-control equivalence.

Validation uses one frozen platform/ABI/SDK acceptance, Linux race and a bounded
resource check including a response larger than the initial stream window.
Formal publication reuses matching evidence and checks new artifact identity and
installation; full performance certification and hour-long observation are not
routine release steps. H3 fingerprints, UDP proxies/Alt-Svc and new platforms
remain separate work. See [the contract](FINGERPRINTS.md).

# Python 0.4.0 / Node 0.13.0

This minor release adds a shared Go-backed JA3/H2 converter that returns an
explicit complete Spec. Python uses `ProfileSpec.from_fingerprints`, Node uses
`ProfileSpec.fromFingerprints`, and Go uses `AdaptProfile`. Missing compact fields
inherit a caller-supplied base; unknown, conflicting and unsupported inputs fail
before networking. Custom results clear inherited browser verification evidence.
The Python CLI can export the converted Spec as a pinned ProfileBundle.

C ABI stays v1 with the optional `fingerprint_adapter_v1` capability. Older
libraries explicitly reject conversion; existing session, async, fetch, profile
store, authentication, retry, cancellation and protocol contracts are preserved.

The generator now has a manual, read-only Firefox stable Windows x64 zh-CN
discovery/download/capture/replay workflow. It verifies the official HTTPS
SHA512SUMS, records source identities and full observations, and writes a semantic
diff plus offline candidate without changing active configuration. Firefox 159.0
Windows is updated from 15 independent fresh cold browser samples. Six selected
TLS/header replay comparisons match; two H2 comparisons retain known stream ID
and stream-window differences. This is not full browser equivalence.

Review source identity, digest and limitations before manually importing and
pinning a candidate. Hashes and HTTPS checksums do not independently authenticate
the producer. No implicit network updates, schedules, PR creation, automatic
activation or publishing are enabled by the update workflow. Other browser
families/platforms, ESR, H3 fingerprints, UDP proxies, new platforms and WebSocket
compression remain separate work.

Runtime inputs use core `v0.1.3-0.20261030065220-4c07fe9e4059` and imitate
`v0.1.2-0.20261030065723-c75c3bf7679f`; ftransport v0.1.1 and profile v0.1.0 are
unchanged. No service is republished. Validation uses five source/installed
platforms, independent wire observations, Linux race and a short resource
campaign. No full performance certification or hour-long observation is repeated.
Official publication uses checked artifacts and OIDC Trusted Publishing.

[中文指南](https://fasttls.github.io/reference/browser-profiles) ·
[English contract](https://fasttls.github.io/en/reference/browser-profiles)


## Previous release: Python 0.3.0 / Node 0.12.0

This minor release adds Python Basic/Bearer authentication and request-local
Cookie mappings, opt-in business retries in Python sync/async and Node
Session/fetch, and pinned offline profile bundles with atomic activation and
rollback. New retries are disabled by default and share a bounded deadline with
redirects. Non-idempotent methods require explicit authorization, one-shot bodies
are not replayed, and response-body failures never trigger another request.

Structured native network/certificate errors remain within ABI v1. Unsupported
or unclassified errors are conservative, including older native libraries.
Existing H3, address policy and full Spec capabilities remain available with
their documented limits. No service or dependency module is republished.

The offline tools validate exact pinned Spec bytes and native backend support
without network access. Checksums do not authenticate producers. Browser online
capture/update, QUIC fingerprints, UDP proxies and new platforms remain future
work. See [English contract](RELIABILITY.md) and [中文指南](RELIABILITY.zh-CN.md).

The release candidate uses the minor validation tier: existing five platforms,
source/installed SDK interfaces, Linux race and one short resource campaign.
Full performance certification and hour-long observation are not repeated.
Publication uses original checked artifacts and OIDC Trusted Publishing.

## Previous release: Python 0.2.0 / Node 0.11.0

This minor release adds trusted Session address policies, immutable full profile
Spec snapshots, and explicit HTTP/3 through the C ABI, Python sync/async APIs,
and Node Session/fetch APIs. Each capability is discovered independently.

ABI v1 and existing default requests remain compatible. Older native libraries
reject unsupported new options before sending requests. Python preserves existing
WebSocket close codes alongside the new structured native error codes.

HTTP/3 currently requires direct HTTPS and never falls back to TCP. Address
policies, proxies, H1/H2 fingerprint settings, request trailers, WebSocket and H2
duplex cannot be combined with explicit H3. Browser QUIC fingerprints, UDP proxy
support and automatic Alt-Svc discovery remain future work. Generic retries
were added by the release described above.

The reviewed public core dependency is
`v0.1.3-0.20261029044750-32699153caa1`. No unchanged service is republished.

Release validation retains five-platform source and installed-package checks.
A minor tag can reuse Linux race/resource checks after verifying immutable source
inputs, the workflow identity and every required source job. A pinned ancestor
may supply individual successful resource jobs only when the entire source diff
is limited to the reviewed release-test infrastructure and release notes; an
unrelated failed job remains failed. Missing evidence keeps the full test plan.
Node packages consume the separately verified same-commit main artifacts instead
of being rebuilt by the Python tag. Tag-native bytes are separately built,
identified and installed; prior resource observations do not certify their exact
bytes. Major releases and explicit resource requests retain their checks.

See [capabilities and limitations](CAPABILITIES.md) for the complete input contract.

npm publication uses GitHub Actions OIDC in the `npm` environment. Before any
upload, all six packages must accept live package-scoped OIDC exchanges for
`npm-publish.yml` on main. Tokens stay in memory and are excluded from evidence.
Local npm login is unnecessary for this effective authorization check.
