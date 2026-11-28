## Mobile
> Mobile engineering builds apps that live on a device the user carries everywhere: limited battery and memory, flaky networks, OS-controlled lifecycles, and releases gated by app store review. Depth means knowing your platform's memory model, concurrency, UI framework internals, and how to ship safely to millions of devices you can't hotfix instantly.
- **You own:** the app's UI, local data, networking, performance, crash rate, and release process
- **Typical stack:** Swift with SwiftUI/UIKit on iOS, Kotlin with Compose on Android, or a cross-platform framework (React Native, Flutter, Kotlin Multiplatform)
- **Suggested order:** platform-agnostic fundamentals → your platform's language and memory model → concurrency → UI framework internals → architecture → performance → release engineering
- **Core mindset:** you can't roll back a binary on someone's phone, so design for old versions living in the wild

### Mobile Fundamentals {p1}
> Concepts every mobile engineer needs regardless of platform: lifecycle, offline behaviour, push, deep links, security, and the realities of shipping through app stores.
- The OS can suspend or kill your app at any moment
- Old app versions stay in use for years, so APIs must stay backward compatible
- Crash-free rate and app start time are top-line health metrics

#### App Lifecycle & Process Death {p1}
> Mobile OSes move apps between foreground, background, suspended and terminated states to save resources. Apps must save state and restore so smoothly the user never notices.
- iOS: active → inactive → background → suspended; Android: Activity lifecycle plus process death
- Restore UI state after the OS kills a backgrounded app
- Background execution is tightly limited (BGTaskScheduler, WorkManager)
- Test it: stop the app from Xcode while backgrounded, or `adb shell am kill <package>`

#### Offline-first & Sync {p2}
> Treat the local database as the source of truth for the UI and sync with the server opportunistically. Apps feel instant and stay usable on bad networks.
- Read from the local DB, observe changes, sync in the background
- Queue mutations while offline and replay them with idempotency keys
- Conflict resolution: last-write-wins, server-authoritative merge, or CRDTs
- Show sync state honestly
~ Idempotency

#### Push Notifications {p1}
> Server-initiated messages delivered through Apple Push Notification service (APNs) or Firebase Cloud Messaging (FCM). Used for engagement, chat, and silent background refreshes.
- One device token per install; upload it again whenever it changes
- Alert pushes vs silent/data pushes; the OS throttles silent pushes
- iOS Notification Service Extension can modify content (images, decryption) before display
- Android 13+ needs a runtime permission; notification channels control importance

#### Deep Links & Universal Links {p2}
> URLs that open a specific screen in the app. Universal Links (iOS) and App Links (Android) use verified HTTPS domains, so web links open the app when it's installed.
- Custom schemes (`myapp://`) are unverified and can be hijacked
- iOS verifies with `apple-app-site-association`; Android with `assetlinks.json`
- Parse the route into navigation state; handle cold start and warm start
- Deferred deep links survive the install via attribution SDKs

#### Release Engineering {p1}
> Shipping binaries through App Store and Play Store review to millions of devices, with no instant rollback. Mobile release processes exist to limit risk.
- **Release trains**: a regular cut (weekly or bi-weekly), QA, submit
- **Phased / staged rollout**: 1% → 100% while watching the crash rate
- **Feature flags and remote config** turn features off without a release
- **Forced update** mechanism for critical fixes
- Automation: fastlane, Xcode Cloud, Bitrise, GitHub Actions

#### Mobile Security {p2}
> Protecting secrets, user data and APIs from a device the attacker fully controls.
- Store secrets in the Keychain (iOS) or Keystore (Android), never in plain preferences
- Certificate / public-key pinning resists MITM; plan key rotation carefully
- Anything in the binary can be extracted: no API secrets in the app
- Integrity signals: App Attest / DeviceCheck (iOS), Play Integrity API (Android); obfuscation with R8

#### Mobile Observability {p2}
> Understanding app health in the wild: crashes, hangs, performance and user flows across thousands of device models and OS versions.
- Crash reporting with symbolication (dSYMs, R8 mapping files): Crashlytics, Sentry
- Track ANRs on Android and hangs / watchdog terminations on iOS
- App start time, frame rate and network latency broken down by app version
- MetricKit (iOS) and Android vitals in Play Console

### iOS {p1}
> Apple's platform: Swift, UIKit and SwiftUI, ARC memory management, and a tightly controlled runtime and distribution model. Senior iOS work is about memory and concurrency correctness, UI performance, modular architecture, and build and launch performance.
- Language: Swift (Objective-C in older code and some system frameworks)
- UI: UIKit (imperative, mature) and SwiftUI (declarative, Apple's direction)
- Where depth lives: ARC, Swift Concurrency, view lifecycle and identity, modularisation

#### Swift Language Depth {p1}
> Swift is a protocol-oriented language with strong value semantics, generics and a modern concurrency model. Its type system explains many performance and API design choices.
- Value semantics by default
- Protocol-oriented design and generics over class inheritance
- Strict compile-time safety: optionals, exhaustive switches, `Sendable` checking

##### Value vs Reference Types {p1}
> Structs and enums are value types, copied on assignment; classes are reference types, shared. Value semantics make code easier to reason about and safer to share across threads.
- **Copy-on-write**: Array, Dictionary and String share storage until one copy is mutated
- Implement COW for your own types with `isKnownUniquelyReferenced`
- A struct holding a class reference doesn't get value semantics for that property
- Use classes for identity, shared mutable state, inheritance or Objective-C interop
```swift
var a = [1, 2, 3]
var b = a              // no copy yet: both share one buffer
b.append(4)            // copy happens here (copy-on-write)
// a == [1, 2, 3], b == [1, 2, 3, 4]

final class Box { var value = 0 }
struct Wrapper { let box = Box() }   // reference type inside a struct
let w1 = Wrapper()
let w2 = w1
w2.box.value = 42      // w1.box.value is 42 too: the Box is shared
```

##### Protocols & Generics {p1}
> Protocols define capabilities; generics let code work across types with compile-time guarantees. Swift's protocol-oriented style favours composition over inheritance.
- **Associated types** make protocols generic (`Collection.Element`)
- Protocol extensions provide default implementations
- Generics can be specialised for static dispatch; existentials use witness tables at runtime
- Conditional conformance: `extension Array: Equatable where Element: Equatable`

##### some vs any {p2}
> `some Protocol` is an opaque type: one concrete type chosen by the implementer, hidden from the caller, statically dispatched. `any Protocol` is an existential box that can hold any conforming type, at the cost of dynamic dispatch and possible heap allocation.
- SwiftUI's `some View` keeps the full concrete type visible to the compiler
- `any` is spelled out explicitly so the cost is visible
- Prefer generics or `some` in hot paths; use `any` for heterogeneous collections
- Primary associated types: `some Collection<Int>`

##### Property Wrappers, Result Builders & Macros {p2}
> The metaprogramming features behind SwiftUI's syntax and many modern APIs.
- **Property wrappers**: `@State`, `@Published`, your own for validation or storage
- **Result builders**: DSLs such as SwiftUI view bodies and RegexBuilder
- **Macros** (Swift 5.9+): compile-time code generation like `@Observable` and `#Preview`
- Expand a macro in Xcode to see the generated code

##### Error Handling {p3}
> Swift marks failure points explicitly with `throws` / `try`, and Swift 6 adds typed throws. `Result` stores or passes outcomes around.
- `try` makes every failure point visible at the call site
- Typed throws: `func load() throws(NetworkError)`
- `Result<Success, Failure>` for callbacks and stored outcomes
- Avoid `try!` outside tests and truly impossible failures

#### Memory Management (ARC) {p1}
> Automatic Reference Counting inserts retain and release calls at compile time; an object is freed as soon as its strong reference count reaches zero. There is no garbage collector, so deallocation is deterministic, but reference cycles leak forever unless you break them.
- Reference counting happens via compiler-inserted calls, not a background collector
- Reference cycles are the main source of leaks
- Value types avoid reference counting for their own storage (but count any references they hold)
? A view controller's `deinit` never runs after you pop it. Name three likely causes.
? When is `unowned` safe, and when is it a crash waiting to happen?

##### Strong, Weak, Unowned {p1}
> Ownership qualifiers for references. Strong keeps an object alive; weak doesn't and becomes nil when the object dies; unowned doesn't and assumes the object outlives the reference, crashing if it doesn't.
- **strong** (default): an owning relationship
- **weak**: always optional, zeroed automatically; delegates are usually weak
- **unowned**: non-optional, crashes if accessed after deallocation
- Rule of thumb: references from child to parent are weak

##### Retain Cycles in Closures {p1}
> Closures capture variables strongly by default. When an object stores a closure that captures the object itself, neither can ever be freed. A capture list breaks the cycle.
- Common sources: stored completion handlers, Combine `sink`, timers, block-based NotificationCenter observers
- `[weak self]` plus `guard let self` for escaping closures that may outlive `self`
- Non-escaping closures (like `map`) can't create cycles
- `Task { }` captures `self` strongly too; a long-running task keeps its object alive until it ends
```swift
final class ListingViewModel {
    var onUpdate: (() -> Void)?
    private var cancellables = Set<AnyCancellable>()

    func bind(to service: ListingService) {
        // BAD: self -> cancellables -> sink closure -> self (cycle, never freed)
        // service.updates.sink { _ in self.reload() }.store(in: &cancellables)

        // GOOD: weak capture breaks the cycle
        service.updates
            .sink { [weak self] _ in
                guard let self else { return }
                self.reload()
            }
            .store(in: &cancellables)
    }

    func reload() { onUpdate?() }
    deinit { print("ListingViewModel deinit") }   // confirm it actually runs
}
```

##### Debugging Leaks {p2}
> Finding objects that never get deallocated.
- Xcode's **Memory Graph Debugger** shows reference paths and flags cycles
- Instruments **Leaks** and **Allocations**; mark generations between screen visits
- Log `deinit` for view controllers and view models in debug builds
- Watch for memory that grows each time you open and close the same screen

##### Autorelease Pools & Bridging {p3}
> Objective-C APIs may return autoreleased objects that are freed only when the current autorelease pool drains. Tight loops creating many temporaries can spike memory.
- Wrap heavy loops in `autoreleasepool { }`
- Core Foundation: `Unmanaged`, `takeRetainedValue()` vs `takeUnretainedValue()`
- Mostly matters for image processing, Objective-C interop and background threads

#### iOS Concurrency {p1}
> iOS concurrency evolved from threads to Grand Central Dispatch to Swift Concurrency (async/await and actors). Swift 6 adds compile-time data-race safety. UI work must happen on the main thread.
- Main thread = UI thread; never block it
- Prefer structured concurrency: it makes cancellation and lifetimes automatic
- Data races become compile errors in Swift 6 language mode
? What can change about an actor's state across an `await` inside one of its methods?

##### GCD & OperationQueue {p2}
> Grand Central Dispatch runs closures on serial or concurrent queues backed by a thread pool. OperationQueue adds dependencies, cancellation and a concurrency limit on top.
- Main queue for UI; global queues by QoS (userInteractive → background)
- A serial queue works as a simple lock for shared state
- `sync` onto the queue you're already on is a deadlock
- **Thread explosion**: blocking many concurrent work items makes GCD spawn ever more threads

##### async/await & Structured Concurrency {p1}
> Swift Concurrency lets asynchronous code read top to bottom. Tasks form a tree: child tasks are awaited and cancelled with their parent, so work can't silently leak.
- `async let` for a fixed number of parallel child tasks; `TaskGroup` for a dynamic number
- Cancellation is cooperative: check `Task.isCancelled` or call `try Task.checkCancellation()`
- An unstructured `Task { }` inherits the current actor; `Task.detached` doesn't
- Every `await` is a suspension point where other code may run and state may change
```swift
func loadListingScreen(id: String) async throws -> ListingScreen {
    async let listing = api.listing(id: id)          // starts immediately
    async let seller  = api.seller(forListing: id)   // runs in parallel
    async let similar = api.similar(to: id)

    // If any child throws, the others are cancelled automatically
    return try await ListingScreen(listing: listing, seller: seller, similar: similar)
}

// SwiftUI cancels this task when the view disappears or listingID changes
.task(id: listingID) { screen = try? await loadListingScreen(id: listingID) }
```

##### Actors & @MainActor {p1}
> Actors protect mutable state by letting only one task at a time run on them. `@MainActor` is a global actor that guarantees code runs on the main thread.
- Calls into an actor from outside must be `await`ed
- **Reentrancy**: an actor can run other calls while one is suspended at an `await`, so re-check state afterwards
- Annotate UI-facing view models with `@MainActor`
- `nonisolated` for members that don't touch the actor's state

##### Sendable & Swift 6 Data-Race Safety {p2}
> `Sendable` marks types that are safe to pass across concurrency domains. Swift 6 language mode turns data-race diagnostics into compile errors.
- Structs and enums made of `Sendable` parts are implicitly `Sendable`
- Classes must be `final` with immutable state, or protect their state and use `@unchecked Sendable`
- Migrate module by module with strict concurrency checking
- Swift 6.2 adds an option to isolate app code to the main actor by default

##### Locks & Atomics {p3}
> Lower-level synchronisation for cases actors don't fit: legacy code, synchronous APIs, very hot paths.
- `Mutex` and atomics in the Synchronization module (Swift 6), `OSAllocatedUnfairLock`, `NSLock`
- Keep critical sections tiny; never `await` while holding a lock
- Thread Sanitizer (TSan) detects races at runtime

#### UIKit Internals {p1}
> Apple's mature, imperative UI framework. Large production apps still depend on it heavily, and SwiftUI uses parts of it under the hood.
- View controllers own screens and their lifecycle
- Auto Layout computes frames from constraints
- Performance problems are usually on the main thread

##### View Controller Lifecycle {p1}
> The callbacks a screen receives as it loads, appears and disappears.
- `loadView` → `viewDidLoad` → `viewWillAppear` → `viewIsAppearing` → `viewDidAppear` → `viewWillDisappear` → `viewDidDisappear`
- Geometry isn't final in `viewDidLoad`; use `viewIsAppearing` (back-deployed to iOS 13) or `viewDidLayoutSubviews`
- Custom container controllers must forward appearance callbacks to children
- On memory warnings, drop caches, not visible views

##### Auto Layout & Rendering {p1}
> Auto Layout solves a system of linear constraints to compute frames. Each frame, the main run loop runs a pass: update constraints → layout → display → Core Animation commit.
- Priorities, content hugging and compression resistance resolve ambiguity
- `setNeedsLayout` (deferred to the next pass) vs `layoutIfNeeded` (immediate)
- Avoid constraint churn inside cells; big constraint graphs slow scrolling
- Offscreen rendering (shadows without `shadowPath`, masks) costs frame time

##### Collection Views at Scale {p2}
> UICollectionView with compositional layout and diffable data sources is the standard for complex, fast lists and grids.
- **Compositional layout**: sections of groups of items, with orthogonal scrolling
- **Diffable data source**: snapshots keyed by stable identifiers give animated, crash-free updates
- Reset reused cells in `prepareForReuse`; prefetch images ahead of scrolling
- Self-sizing cells with sensible estimated sizes

##### Run Loop & Responder Chain {p3}
> The main run loop processes events, timers and display updates. The responder chain routes touches and actions from the hit-tested view up through its ancestors.
- Timers in `.default` mode pause while scrolling (`.tracking`); schedule them in `.common`
- Customise touch targets with `hitTest(_:with:)` and `point(inside:with:)`
- First responder receives keyboard input
- `CADisplayLink` for work synced to the display refresh

#### SwiftUI Internals {p1}
> SwiftUI is declarative: views are lightweight value descriptions, and the framework maintains a dependency graph that decides what to re-evaluate. Performance and correctness hinge on identity, lifetime and dependencies.
- View structs are cheap and recreated often; state lives outside them
- Identity decides when state is kept or reset
- A view re-evaluates when something it reads changes

##### View Identity & Lifetime {p1}
> SwiftUI tracks views by identity: structural (position in the hierarchy) or explicit (`.id()`, `ForEach` ids). Identity determines when state is preserved and when it's reset.
- Branches of an `if/else` have different identities, so switching branches resets their state
- Changing `.id()` destroys and recreates the view along with its state
- Recreating view structs is cheap; losing identity is what costs you
- `ForEach` needs ids that are stable and unique
? Why does toggling between two branches of an `if` clear the text in a TextField?

##### SwiftUI State Management {p1}
> Property wrappers declare where state lives and who may change it.
- `@State` is owned by the view; `@Binding` gives a child two-way access
- `@Observable` (iOS 17) tracks reads per property; it replaces `ObservableObject` + `@Published`, which invalidated views on any change
- `@Environment` injects dependencies down the tree
- Keep one source of truth and derive the rest
```swift
@Observable final class CartModel {
    var items: [Item] = []
    var total: Decimal { items.reduce(0) { $0 + $1.price } }
}

struct CartBadge: View {
    let cart: CartModel
    var body: some View {
        // Re-evaluates only when `items` changes, because that's all it reads
        Text("\(cart.items.count)")
    }
}

struct RootView: View {
    @State private var cart = CartModel()   // the view owns the model's lifetime
    var body: some View {
        CartBadge(cart: cart).environment(cart)
    }
}
```

##### Layout System {p2}
> The parent proposes a size, the child picks its own size, and the parent places it. This three-step negotiation explains most SwiftUI layout puzzles.
- Modifiers wrap views, so order matters: `.padding().background()` vs `.background().padding()`
- `frame` proposes a size; flexible frames use `maxWidth: .infinity`
- The `Layout` protocol builds custom layouts
- `GeometryReader` takes all offered space; use it sparingly

##### UIKit Interop {p2}
> Most production apps mix SwiftUI and UIKit.
- `UIHostingController` embeds SwiftUI inside UIKit
- `UIViewRepresentable` / `UIViewControllerRepresentable` wrap UIKit for SwiftUI, with a Coordinator for delegates
- Many large apps still drive navigation from UIKit
- Watch sizing (`sizingOptions`) and safe areas when hosting

##### SwiftUI Performance {p2}
> Avoiding unnecessary body evaluations and expensive work inside `body`.
- Split large views so invalidation stays narrow
- Use lazy stacks or `List` for long content
- `Self._printChanges()` and the SwiftUI Instruments template show why a view updated
- Don't create formatters or other heavy objects inside `body`

#### iOS Architecture Patterns {p1}
> How iOS apps organise screens, state, navigation and dependencies. The specific pattern matters less than consistent boundaries and testability.
- Separate UI from presentation logic from data access
- Keep navigation out of individual screens
- Enforce boundaries with modules, not conventions alone

##### MVC, MVVM, VIPER {p1}
> Classic presentation patterns. Apple-style MVC tends toward massive view controllers; MVVM moves presentation logic into testable view models; VIPER splits further into View, Interactor, Presenter, Entity and Router.
- MVVM pairs naturally with SwiftUI and `@Observable` / Combine bindings
- VIPER / Clean Swift: explicit boundaries, lots of boilerplate
- Choose by team size and testing needs, then apply it consistently

##### Unidirectional Flow & TCA {p2}
> State → View → Action → Reducer → new State. The Composable Architecture (Point-Free) formalises this with reducers, explicit effects and exhaustive testing.
- One state tree per feature; predictable updates
- Side effects modelled explicitly and testable
- Strong testability; learning curve and compile-time cost

##### Navigation & Coordinators {p2}
> Separating navigation from screens. Coordinators (UIKit) or path-based routing (SwiftUI `NavigationStack(path:)`) centralise flows and deep linking.
- Screens don't know what comes after them
- A deep link builds a navigation path
- A typed path enables programmatic navigation and state restoration

##### Dependency Injection {p2}
> Providing dependencies from outside instead of creating them inside, for testability and modularity.
- Initializer injection by default
- Container or environment approaches: swift-dependencies, Factory, Needle
- Protocols at module boundaries; keep singletons out of business logic

##### Modularisation & SPM {p1}
> Splitting a large app into modules (Swift packages or frameworks) for faster builds, clear ownership and enforced boundaries.
- Feature modules depend on core and interface modules, never on each other
- **Static vs dynamic linking**: many dynamic frameworks slow launch (dyld work); static linking is usually faster
- Interface modules break dependency cycles
- Tooling: Swift Package Manager, Tuist, Bazel for very large codebases

#### Data, Persistence & Networking {p1}
> How iOS apps fetch, decode, store and cache data.
- Network on background threads, update UI on the main actor
- Pick persistence by data shape and query needs
- Sensitive values belong in the Keychain

##### URLSession {p1}
> Apple's networking API: data, upload, download and WebSocket tasks, with async/await support and background transfers.
- Configure timeouts, caching and connectivity behaviour at the session level
- **Background sessions** keep transfers going while the app is suspended
- `URLProtocol` subclasses stub or intercept requests in tests
- Authentication challenges are where certificate pinning hooks in

##### Codable {p1}
> Protocol-based encoding and decoding to JSON, property lists and more, synthesised by the compiler.
- `CodingKeys` and key strategies (`.convertFromSnakeCase`)
- A custom `init(from:)` handles polymorphic or messy payloads
- Decode large payloads off the main thread
- Fail gracefully: lossy decoding for arrays with a few bad elements

##### Core Data & SwiftData {p2}
> Apple's object-graph persistence frameworks. Core Data is mature and powerful; SwiftData (iOS 17) is a Swift-native layer on top of it, driven by macros.
- Contexts aren't thread-safe: use `perform` on the context's own queue
- Faulting and batching keep memory low
- Lightweight vs custom migrations
- Alternatives: GRDB / SQLite, Realm

##### Keychain {p2}
> Encrypted, OS-managed storage for credentials and other sensitive data.
- Access control flags: biometrics, `ThisDeviceOnly`, accessibility classes
- Items can persist after the app is deleted, so handle stale tokens on first launch
- Share items across apps and extensions with access groups
- Never put tokens in UserDefaults

##### Combine {p3}
> Apple's reactive framework of publishers, operators and subscribers. Common in codebases from 2019–2023; increasingly replaced by async sequences and `@Observable`.
- Publishers do nothing until subscribed
- An `AnyCancellable`'s lifetime is the subscription's lifetime
- Operators: `map`, `flatMap`, `debounce`, `combineLatest`
- `AsyncSequence` / `AsyncStream` are the modern alternative

#### Runtime, Build & Launch {p2}
> What happens between tapping the icon and the first frame, and what the compiler and linker do to get you there.
- Launch time is a user-visible metric
- Dispatch choices affect speed and flexibility
- Build times shape developer productivity

##### Launch Time Optimisation {p2}
> Launch splits into pre-main work (dyld loading and binding, static initialisers) and post-main work (app delegate, first frame). Apple's guidance is to show the first frame within about 400 ms.
- Fewer dynamic frameworks means less dyld work
- Avoid heavy work in `+load`, static initialisers and `didFinishLaunching`
- Defer SDK initialisation until it's needed
- Measure with the Instruments App Launch template and MetricKit

##### Dispatch & the Objective-C Runtime {p2}
> Swift uses static, vtable or witness-table dispatch. Objective-C uses dynamic message sending (`objc_msgSend`), which enables swizzling and KVO.
- `final` and `private` enable static dispatch and inlining
- `@objc dynamic` opts into message dispatch
- Method swizzling (common in analytics SDKs) is powerful and risky
- Whole-module optimisation helps the compiler devirtualise calls

##### Xcode Build System & Signing {p2}
> How sources become a signed, distributable app.
- Targets, schemes, build settings and `.xcconfig` files
- Build speed: explicit modules, parallel targets, avoiding expressions that are slow to type-check
- Code signing: certificates, provisioning profiles, entitlements
- fastlane `match` for team-wide signing

#### iOS Testing & Tooling {p2}
> Testing frameworks and profiling tools that catch regressions and performance problems before users do.
- XCTest and **Swift Testing** (`@Test`, `#expect`, parameterised tests)
- Snapshot tests (swift-snapshot-testing) for UI regressions
- XCUITest for end-to-end flows; slow, so keep them few
- Instruments: Time Profiler, Allocations, Leaks, Hangs, Network
- Sanitizers: Thread, Address, Main Thread Checker

### Android {p1}
> Google's platform: Kotlin, Jetpack libraries, Jetpack Compose, and the ART runtime on thousands of device models and OS versions. Depth means mastering lifecycle and process death, coroutines and Flow, Compose recomposition, and the Gradle build.
- Language: Kotlin (Java in older code)
- UI: Jetpack Compose (modern) and Views/XML (legacy, still widespread)
- Where depth lives: lifecycle, coroutines/Flow, Compose, DI, Gradle

#### Kotlin Depth {p1}
> The Kotlin features Android code relies on daily: null safety, sealed hierarchies, coroutines and Flow.
- Null safety and sealed types catch whole classes of bugs at compile time
- Coroutines are the concurrency model of modern Android
- Flow is the reactive stream type across all layers

##### Null Safety & Sealed Types {p1}
> Kotlin's type system separates nullable (`String?`) from non-null types, eliminating most NullPointerExceptions at compile time. Sealed classes give exhaustive `when` over closed hierarchies.
- Safe call `?.`, Elvis `?:`, smart casts
- `!!` is an assertion that throws; avoid it
- Java platform types (`String!`) aren't checked
- Sealed interfaces model UI state and results exhaustively
```kotlin
sealed interface ListingUiState {
    data object Loading : ListingUiState
    data class Success(val listing: Listing) : ListingUiState
    data class Error(val message: String) : ListingUiState
}

@Composable
fun ListingScreen(state: ListingUiState) = when (state) {   // compiler checks every case
    ListingUiState.Loading -> Spinner()
    is ListingUiState.Success -> ListingDetail(state.listing)
    is ListingUiState.Error -> ErrorView(state.message)
}
```

##### Coroutines {p1}
> Lightweight, suspendable computations. `suspend` functions pause without blocking a thread, and scopes with structured concurrency tie coroutine lifetimes to components like ViewModels.
- **Dispatchers**: `Main` (UI), `IO` (blocking I/O), `Default` (CPU work)
- **Scopes**: `viewModelScope`, `lifecycleScope`, cancelled automatically
- Structured concurrency: a failing child cancels its siblings (use `SupervisorJob` to isolate failures)
- Cancellation is cooperative; catching and swallowing `CancellationException` breaks it
- `withContext` switches dispatcher inside a suspend function
```kotlin
class ListingViewModel(private val repo: ListingRepository) : ViewModel() {
    private val _state = MutableStateFlow<ListingUiState>(ListingUiState.Loading)
    val state: StateFlow<ListingUiState> = _state.asStateFlow()

    fun load(id: String) {
        viewModelScope.launch {                      // cancelled in onCleared()
            _state.value = try {
                coroutineScope {
                    val listing = async { repo.listing(id) }   // run in parallel
                    val seller = async { repo.seller(id) }
                    ListingUiState.Success(listing.await().copy(seller = seller.await()))
                }
            } catch (e: IOException) {
                ListingUiState.Error("Check your connection")
            }
        }
    }
}
```

##### Flow, StateFlow & SharedFlow {p1}
> Kotlin's reactive streams, built on coroutines. Cold flows run once per collector; hot flows (StateFlow, SharedFlow) share emissions among collectors.
- **StateFlow** always holds a value and conflates updates: ideal for UI state
- **SharedFlow** has configurable replay and buffering, for events
- `stateIn(scope, SharingStarted.WhileSubscribed(5_000), initial)` shares upstream work
- Collect with lifecycle awareness: `collectAsStateWithLifecycle()` or `repeatOnLifecycle`
- Operators: `map`, `combine`, `flatMapLatest`, `debounce`, `catch`
? Why can collecting a flow in `lifecycleScope.launch` without `repeatOnLifecycle` waste resources or even crash?

##### Advanced Kotlin Features {p2}
> Language features used heavily in Android libraries and DSLs.
- Extension functions and properties
- `inline` with `reified` type parameters keep type info at runtime
- Delegation: `by lazy`, `by viewModels()`, class delegation
- Scope functions: `let`, `apply`, `also`, `run`, `with`
- Value classes for zero-cost, type-safe wrappers

#### Components & Lifecycle {p1}
> Android apps are built from OS-managed components declared in the manifest. The OS creates, pauses and destroys them, and can kill your process at any time.
- The OS, not your code, controls component lifetimes
- Rotation and process death are the two scenarios to design for
- Background work is heavily restricted

##### Activity & Fragment Lifecycle {p1}
> The callbacks an Activity or Fragment receives as it's created, started, resumed, paused, stopped and destroyed. Fragments add a separate view lifecycle on top.
- `onCreate` → `onStart` → `onResume` → `onPause` → `onStop` → `onDestroy`
- Fragment `viewLifecycleOwner` vs the fragment's own lifecycle is a common leak source
- Single-Activity apps with Compose or Navigation are now the norm
- Lifecycle-aware components observe lifecycle instead of overriding callbacks

##### Config Changes & Process Death {p1}
> Rotation, locale or dark-mode changes recreate the Activity by default. Separately, the OS may kill the whole process in the background and restore the task later. Both must preserve user state.
- **ViewModel** survives configuration changes, not process death
- **SavedStateHandle** and `rememberSaveable` survive process death (small data only, Bundle size limits)
- Persist anything important in Room or DataStore
- Test with "Don't keep activities" and `adb shell am kill`
? What survives rotation but not process death, and how do you test process death?

##### Intents, Services & Background Work {p2}
> Intents start components and carry data. Background execution has been restricted since Android 8; most deferrable work goes through WorkManager.
- **WorkManager**: guaranteed, constraint-aware deferrable work that survives reboots
- **Foreground services** for user-visible ongoing work (media, navigation), with a declared type on Android 14+
- Explicit vs implicit intents; set `PendingIntent` mutability flags
- Most implicit broadcasts can't be registered in the manifest anymore

##### Permissions & Manifest {p2}
> The manifest declares components, permissions and capabilities. Dangerous permissions require runtime consent.
- Request at the moment of need, explain why, handle "don't ask again"
- The photo picker avoids storage permissions entirely
- Scoped storage (Android 10+)
- Raising `targetSdkVersion` changes behaviour, and Play requires recent targets

#### Jetpack & App Architecture {p1}
> Google's recommended architecture: a UI layer (Compose + ViewModel), an optional domain layer (use cases), and a data layer (repositories over network and local sources), connected by unidirectional data flow.
- State flows down, events flow up
- Repositories hide where data comes from
- The local database is often the single source of truth

##### ViewModel & UDF {p1}
> ViewModels hold UI state, expose it as streams, receive user events, and survive configuration changes.
- Expose an immutable `StateFlow<UiState>`
- MVVM vs MVI: MVI reduces every user intent into one state object
- One-off events (navigation, snackbars): prefer modelling them as state
- No Context or View references inside ViewModels

##### Room {p1}
> Jetpack's SQLite abstraction with compile-time verified queries, observable results and migrations.
- Entities, DAOs and a Database class; SQL checked at compile time
- Return `Flow<List<T>>` to observe changes
- Write and test migrations (auto-migrations for simple changes)
- Transactions with `@Transaction` or `withTransaction`

##### DataStore & Paging {p2}
> DataStore replaces SharedPreferences with asynchronous, transactional storage. Paging 3 loads large lists incrementally from the network and the database.
- Preferences DataStore vs Proto DataStore (typed schema)
- SharedPreferences `apply()` can cause ANRs at lifecycle boundaries
- Paging 3: `PagingSource`, plus `RemoteMediator` for network + database caching
- `collectAsLazyPagingItems()` in Compose

##### Navigation {p2}
> Moving between destinations while managing the back stack, arguments and deep links.
- Navigation Compose with type-safe routes (Kotlin serialization)
- Navigation 3 models the back stack as state you own directly
- Deep links declared per destination
- Support the predictive back gesture

#### Jetpack Compose {p1}
> Android's declarative UI toolkit. Composable functions describe UI from state, and the runtime re-executes (recomposes) only the ones that read changed state.
- UI is a function of state
- Recomposition can happen often; keep it cheap
- Stability decides what can be skipped

##### Recomposition & Stability {p1}
> When state read by a composable changes, Compose re-runs it. Composables can be skipped when their parameters are stable and unchanged; unstable parameters force needless recompositions.
- Stable: primitives, immutable data classes with stable fields, `@Immutable` / `@Stable` types
- **Strong skipping mode** (default since Kotlin 2.0.20) skips unstable params by instance equality
- Defer state reads with lambdas (`{ scrollOffset }`) so only layout or draw re-runs
- Inspect with Layout Inspector recomposition counts and Compose compiler reports
? A list item recomposes every time its parent scrolls. What do you check first?

##### State & Side Effects {p1}
> `remember` keeps values across recompositions; effect APIs run code tied to the composition lifecycle.
- `remember` vs `rememberSaveable` (survives config changes and process death)
- **State hoisting**: stateless composables take state plus callbacks
- `LaunchedEffect(key)` restarts when the key changes; `DisposableEffect` cleans up; `rememberUpdatedState` reads the latest value
- `derivedStateOf` limits recompositions from fast-changing state

##### Compose Phases & Performance {p2}
> Each frame runs three phases: composition (what to show), layout (where), drawing (how). Reading state in a later phase skips the earlier ones.
- Use lambda modifiers like `Modifier.offset { }` for animated values
- Lazy lists: provide `key` and `contentType`
- **Baseline profiles** precompile hot code, cutting startup time and jank
- Keep heavy computation out of composition; cache it with `remember`

##### Views & RecyclerView {p2}
> The View system still powers many large apps' older screens. RecyclerView recycles item views through ViewHolders.
- `ListAdapter` + `DiffUtil` for efficient updates
- View Binding over `findViewById`
- Interop: `ComposeView` inside Views, `AndroidView` inside Compose
- Deeply nested layouts cost extra measure passes; ConstraintLayout flattens them

#### Networking & DI {p1}
> The de-facto Android networking stack is Retrofit on top of OkHttp with a serialization library, wired together by dependency injection.
- Retrofit describes the API; OkHttp does the HTTP work
- Share one OkHttpClient across the app
- DI builds and scopes the object graph

##### Retrofit {p1}
> A type-safe HTTP client that turns a Kotlin interface into a working API client. Annotations describe endpoints, converters handle serialization, and native `suspend` support fits coroutines.
- `@GET`, `@POST`, `@Path`, `@Query`, `@Body`, `@Header` annotations
- **Converters**: kotlinx.serialization, Moshi, Gson
- **Call adapters** for custom return types (Result wrappers, RxJava)
- A `suspend` function returns the body directly, or `Response<T>` when you need status and headers
- Retrofit is a thin layer: timeouts, caching and auth live in OkHttp
```kotlin
interface ListingApi {
    @GET("v1/listings/{id}")
    suspend fun listing(@Path("id") id: String): ListingDto

    @GET("v1/listings")
    suspend fun search(
        @Query("q") query: String,
        @Query("cursor") cursor: String? = null,
    ): Response<SearchPageDto>          // Response<T> when you need status or headers
}

val retrofit = Retrofit.Builder()
    .baseUrl("https://api.example.com/")
    .client(okHttpClient)               // shared OkHttpClient
    .addConverterFactory(Json.asConverterFactory("application/json".toMediaType()))
    .build()

val api: ListingApi = retrofit.create(ListingApi::class.java)
```

##### OkHttp & Interceptors {p1}
> The HTTP engine under Retrofit: connection pooling, HTTP/2, transparent gzip, caching, and an interceptor chain for cross-cutting concerns.
- **Application interceptors**: auth headers, logging, retries (run once per call)
- **Network interceptors**: see redirects and the actual network requests
- An **Authenticator** refreshes tokens on 401; synchronise it to avoid refresh storms
- Disk cache via `Cache`; pinning via `CertificatePinner`
- One shared `OkHttpClient`: it owns the connection pool and thread pools
```kotlin
class AuthInterceptor(private val tokens: TokenStore) : Interceptor {
    override fun intercept(chain: Interceptor.Chain): Response {
        val request = chain.request().newBuilder()
            .header("Authorization", "Bearer ${tokens.accessToken()}")
            .build()
        return chain.proceed(request)
    }
}

val okHttpClient = OkHttpClient.Builder()
    .addInterceptor(AuthInterceptor(tokenStore))
    .authenticator(TokenRefreshAuthenticator(tokenStore))   // retries once after a 401
    .connectTimeout(10, TimeUnit.SECONDS)
    .build()
```

##### Dependency Injection (Hilt, Dagger, Koin) {p1}
> DI frameworks construct and provide object graphs. Dagger and Hilt generate code at compile time (fast, safe); Koin resolves at runtime (simple, flexible).
- Hilt: `@HiltAndroidApp`, `@AndroidEntryPoint`, `@HiltViewModel`, `@Module` with `@Provides` / `@Binds`
- Scopes: `@Singleton`, `@ActivityRetainedScoped`, `@ViewModelScoped`
- Dagger fails at compile time; Koin fails at runtime
- Manual DI is fine for small apps

##### Serialization {p2}
> Converting JSON into Kotlin objects and back.
- **kotlinx.serialization**: compiler plugin, multiplatform, no reflection
- **Moshi**: codegen or reflection, Kotlin-aware
- **Gson**: reflection-based, ignores Kotlin nullability and default values (can put null in non-null fields)
- Keep network DTOs separate from domain models

#### Runtime, Build & Gradle {p2}
> How Kotlin source becomes an optimised APK or App Bundle, and how ART runs it.
- The build pipeline affects app size, startup and crash readability
- Gradle is code: treat build logic like code
- Profiles bridge build time and runtime performance

##### ART & DEX {p2}
> The Android Runtime executes DEX bytecode with a mix of interpretation, JIT and ahead-of-time compilation guided by profiles.
- Kotlin → JVM bytecode → D8/R8 → DEX
- Profile-guided AOT; Baseline and Startup Profiles ship hot paths precompiled
- Generational, concurrent GC; allocation churn in hot loops still causes jank
- Multidex is built in since API 21

##### Gradle Builds {p2}
> Android's build system: modules, build variants, flavors and plugins.
- Build types (debug/release) × product flavors = build variants
- Version catalogs (`libs.versions.toml`) and convention plugins share configuration
- Configuration cache and build cache for speed
- KSP instead of kapt for annotation processing

##### R8, Shrinking & App Bundles {p2}
> R8 shrinks, optimises and obfuscates code; Android App Bundles let Play generate device-specific APKs.
- Keep rules for reflection-based libraries
- Upload mapping files to deobfuscate crash stack traces
- App Bundles split by ABI, density and language; Play Feature Delivery for on-demand modules
- App size affects install conversion

#### Android Performance {p2}
> Keeping the app fast and memory-safe across a huge range of devices, including low-end ones.
- **ANR**: the main thread is blocked for about 5 s on input; find causes with StrictMode, traces and Play vitals
- **Memory leaks**: holding an Activity, View or Context beyond its lifecycle; detect with LeakCanary
- **Startup**: App Startup library, lazy initialisation, Baseline Profiles; measure with Macrobenchmark
- **Jank**: Perfetto system traces, JankStats
- Test on low-end devices, not only flagships
? Name three common ways an Activity leaks.

#### Android Testing {p2}
> The testing toolbox for Android apps, from fast JVM tests to device UI tests.
- JUnit + MockK; `runTest` and test dispatchers for coroutines
- **Turbine** for testing Flows
- Compose testing APIs; Espresso for Views
- Robolectric for Android framework code on the JVM
- Screenshot tests: Paparazzi, Roborazzi

### Cross-platform {p2}
> Frameworks that share code between iOS and Android, and sometimes web. They trade some native fidelity and platform access for team efficiency; how each one renders and bridges to native explains its strengths and pain points.
- Ask what's shared: UI, logic, or both
- Native modules are still needed for platform features
- Teams still need native expertise for debugging and performance work

#### React Native {p2}
> JavaScript/TypeScript with React, rendering real native views. The New Architecture (default since 0.76) replaces the asynchronous JSON bridge with JSI for direct, synchronous calls between JS and native code.
- **JSI**: a C++ interface that lets JS hold references to native objects
- **Fabric**: the new renderer, with synchronous layout and concurrent React
- **TurboModules**: lazily loaded, type-safe native modules generated by Codegen
- **Hermes**: a JS engine that precompiles bytecode for faster startup
- Expo for tooling and over-the-air updates (EAS Update), within store rules

#### Flutter {p2}
> A Dart UI toolkit that draws every pixel with its own rendering engine (Impeller) instead of using native widgets. Pixel-consistent UI across platforms; a native feel takes deliberate effort.
- Widget → Element → RenderObject trees; widgets are immutable configuration
- `StatefulWidget` plus a state management library (Riverpod, Bloc)
- Dart compiles ahead-of-time for release and JIT for hot reload in debug
- **Isolates** give parallelism without shared memory
- **Platform channels** and FFI call native code

#### Kotlin Multiplatform {p2}
> Share Kotlin business logic (networking, storage, domain rules) across Android, iOS, desktop and web while keeping native UI, or share UI too with Compose Multiplatform.
- `expect` / `actual` for platform-specific implementations
- Compiles to a native framework for iOS through Kotlin/Native
- Libraries: Ktor, SQLDelight, kotlinx.serialization, Koin
- Swift interop is improving (SKIE, Swift export)
- Adopt incrementally, starting with one shared module

#### Choosing an Approach {p2}
> The choice between native, cross-platform UI, or shared logic depends on team skills, product needs and how deep you go into platform features.
- Native: best performance and platform integration; two codebases
- React Native: suits web/React teams; OTA updates; large ecosystem
- Flutter: pixel-consistent custom UI from one team
- KMP: shared logic with native UI quality
- In practice, many large apps embed React Native or Flutter screens inside native apps
