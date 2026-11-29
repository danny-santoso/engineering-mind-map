## Mobile Development
> Paths for native and cross-platform apps: Swift for iOS, Kotlin for Android, and Dart with Flutter for one codebase on many platforms.
- **Shared start**: every mobile path opens with Mobile App Development Fundamentals
- **Shared design**: SOLID Programming Principles appears in all three paths
- **Expert stage**: clean architecture, reactive programming, DI, modularisation, testing and CI on every platform
| Path | Courses | Study time |
| --- | --- | --- |
| iOS Developer | 6 | about 251 h |
| Android Developer | 7 | about 521 h |
| Multi-Platform App Developer | 7 | about 356 h |

### iOS Developer {p1}
> Swift and Xcode, UIKit and SwiftUI, concurrency, networking and persistence, then clean code, design and architecture patterns, reactive programming, DI, TDD and modularisation. 6 courses, about 251 hours of study.
| Step | Course | Level | Study time |
| --- | --- | --- | --- |
| 1 | Mobile App Development Fundamentals | Foundation | 16 h |
| 2 | Getting Started with Swift Programming | Foundation | 40 h |
| 3 | iOS Apps for Beginners | Beginner | 40 h |
| 4 | iOS App Fundamentals | Intermediate | 70 h |
| 5 | SOLID Programming Principles | Intermediate | 15 h |
| 6 | Becoming an Expert iOS Developer | Advanced | 70 h |

#### Mobile App Development Fundamentals {p1} {#course-mobile-app-development-fundamentals}
> An orientation to the mobile ecosystem: platforms, app types, tooling and the path from idea to a published app. After it you can pick a development approach and describe the lifecycle of a mobile product. (Foundation level · 16 h.)
- Mobile apps run on constrained, battery-powered devices with intermittent networks, so every design choice trades features against resources.
- Native, cross-platform and web/hybrid approaches differ in performance, platform access, code sharing and hiring cost.
- An app moves through design, build, test, release and maintenance; stores gate the release step with review and policy rules.
- **Final project:** none; this is a conceptual foundation course.
? Which factors would make you choose native over cross-platform for a new app?

##### Mobile Development Landscape {p1}
> Mobile development targets handheld devices whose OS, hardware and usage patterns shape how apps are built. Android and iOS dominate and expose different SDKs, languages and design languages.
- Android uses Kotlin/Java with Android Studio; iOS uses Swift with Xcode.
- Apps are sandboxed: each gets its own process, storage and permission set.
- Device fragmentation (screen sizes, OS versions, vendors) is a primary Android cost.
- Platform guidelines (Material Design, Human Interface Guidelines) set user expectations.
- Mobile constraints: battery, memory, intermittent connectivity, small touch screens.
? Why does fragmentation matter more on Android than on iOS?
| Platform | Language | IDE | UI toolkit |
| --- | --- | --- | --- |
| Android | Kotlin, Java | Android Studio | Views, Jetpack Compose |
| iOS | Swift | Xcode | UIKit, SwiftUI |
| Cross-platform | Dart, JavaScript, Kotlin Multiplatform | Android Studio, VS Code | Flutter, React Native, Compose Multiplatform |

##### Mobile Technologies and Approaches {p1}
> There are several ways to ship a mobile app: native, cross-platform frameworks, hybrid web wrappers and progressive web apps. Each trades performance and platform access against shared code.
- Native: best performance and full API access, but separate codebases per platform.
- Cross-platform (Flutter, React Native, Kotlin Multiplatform): shared logic, sometimes shared UI.
- Hybrid/WebView apps reuse web skills but lag in performance and native feel.
- PWAs install from the browser but have limited device and store integration.
- Pick based on team skills, performance needs, time-to-market and required hardware access.
| Need | Good fit |
| --- | --- |
| Camera, background sync and 60 fps animation | Native or Flutter |
| Content app, small team, both platforms | Cross-platform |
| Quick internal tool | PWA |

##### Mobile App Development Workflow {p1}
> Building a mobile app follows a cycle: requirements, UX design, implementation, testing, release and monitoring. Each stage has mobile-specific tooling.
- Design starts with user flows and wireframes before pixel-level UI.
- Version control with Git and branch-based review keep teams in sync.
- Test on emulators and on real devices; emulators miss sensors and vendor quirks.
- Release via Google Play Console (AAB, signing, staged rollout) or App Store Connect.
- After launch, crash reporting and analytics drive the next iteration.
? Why release with a staged rollout instead of 100% at once?
```bash
# Typical Android release loop
./gradlew test                 # unit tests
./gradlew connectedCheck       # instrumented tests on a device
./gradlew bundleRelease        # produce a signed AAB for Google Play
```

##### Mobile Developer Careers {p1}
> The mobile developer career spans specialisations (Android, iOS, cross-platform) and growth from junior to expert. Skills beyond code, such as communication and product sense, matter as much.
- Core skills: one platform language, UI, networking, persistence, testing, architecture.
- Portfolios of published apps and open-source contributions carry weight.
- Specialise (performance, accessibility, security) as you grow toward senior roles.
- Continuous learning is required because SDKs and best practices change yearly.
| Level | Typical scope |
| --- | --- |
| Junior | Implements well-scoped screens |
| Mid | Owns features end to end |
| Senior | Shapes architecture, mentors, owns performance and quality |


#### Getting Started with Swift Programming {p1} {#course-getting-started-with-swift-programming}
> Covers the Swift language from syntax and types to collections, control flow, closures, enums, classes and memory. Afterwards you can write idiomatic Swift programs and are ready for iOS, iPadOS and macOS development. (Foundation level · 40 h.)
- Swift is statically typed with strong type inference; prefer `let` over `var`
- Optionals make absence explicit and are the core of Swift's safety model
- Structs and enums are value types; classes are reference types managed by ARC
- Functions and closures are first-class values
- **Final project:** a console program exercising the language fundamentals
? Why does Swift favour `let` and value types by default?

##### Introduction to Swift {p1}
> Swift is Apple's compiled, type-safe language for its platforms, created as a modern successor to Objective-C. You can experiment in Xcode, Swift Playgrounds or the command line.
- Compiled via LLVM, with automatic memory management through ARC (no garbage collector)
- Open source; also runs on Linux and server-side
- Entry point for scripts is top-level code; apps use `@main`
- Playgrounds give instant feedback for learning
```swift
// hello.swift  (run with: swift hello.swift)
let name = "Learner"
print("Hello, \(name)!") // string interpolation
```

##### Swift Fundamentals {p1}
> Variables, constants, data types, type inference and optionals form the base of every Swift program.
- `let` declares a constant, `var` a mutable variable
- Core types: `Int`, `Double`, `Bool`, `String`, `Character`; no implicit conversions between numeric types
- Type annotation is optional: `let x = 3` infers `Int`
- Optionals (`Int?`) are unwrapped with `if let`, `guard let`, `??` or `!` (crashes on nil)
- Tuples group values without defining a type
```swift
let age: Int = 25
var score = 9.5            // inferred Double
let total = Double(age) + score // explicit conversion required

var nickname: String? = nil
if let nick = nickname {
    print(nick)
} else {
    print("no nickname")
}
let display = nickname ?? "Anonymous"
let point = (x: 3, y: 4)
print(point.x, display)
```
? What happens if you force-unwrap a nil optional?

##### Operators {p1}
> Operators perform arithmetic, comparison, logic and range operations on values.
- Arithmetic `+ - * / %`; integer overflow traps unless you use `&+`
- Comparison and logical `== != < > && || !`
- Nil-coalescing `??` and ternary `?:`
- Range operators `a...b` (closed) and `a..<b` (half-open)
- Swift has no `++` or `--`; use `+= 1`
```swift
let a = 10, b = 3
print(a / b, a % b, Double(a) / Double(b)) // 3 1 3.333...
let isAdult = a >= 18 ? "adult" : "minor"
for i in 1...3 { print(i) }
let wrapped = Int.max &+ 1 // overflow operator, wraps around
print(isAdult, wrapped)
```

##### Strings and Characters {p1}
> `String` is a Unicode-correct collection of `Character` values, a value type with a rich API.
- Interpolation with `\(expr)`; multi-line with `"""`
- Strings are not indexed by `Int`; use `String.Index` (`startIndex`, `index(_:offsetBy:)`)
- `count` counts grapheme clusters, not bytes
- Common API: `hasPrefix`, `contains`, `uppercased()`, `split`, `replacingOccurrences` (Foundation)
```swift
let word = "Swift"
let first = word[word.startIndex]
let third = word[word.index(word.startIndex, offsetBy: 2)]
print(first, third, word.count)

let text = """
  Line one
  Line two
  """
print(text.split(separator: "\n").map(String.init))
print("café".count) // 4 even if composed differently
```

##### Collection Types {p1}
> Array, Set and Dictionary are generic value-type collections with copy-on-write semantics.
- `Array`: ordered, indexed; `Set`: unordered unique, O(1) lookup; `Dictionary`: key-value, lookup returns an optional
- `let` collections are immutable
- Higher-order functions: `map`, `filter`, `reduce`, `sorted`, `compactMap`
- Out-of-bounds array access traps at runtime
```swift
var fruits = ["apple", "banana"]
fruits.append("cherry")
let lengths = fruits.map { $0.count }

var stock: [String: Int] = ["apple": 3]
stock["banana", default: 0] += 5
if let apples = stock["apple"] { print(apples) }

let unique: Set = [1, 2, 2, 3]
print(lengths, unique.count) // 3
```

##### Control Flow {p1}
> Conditionals and loops decide which code runs and how often.
- `if`/`else`, `switch` (must be exhaustive, no implicit fallthrough, supports patterns and `where`)
- `for-in` over ranges and collections, `while`, `repeat-while`
- `guard` exits early and keeps the happy path unindented
- `break`, `continue` and labeled statements
```swift
func describe(_ n: Int) -> String {
    switch n {
    case ..<0: return "negative"
    case 0: return "zero"
    case let x where x % 2 == 0: return "even \(x)"
    default: return "odd"
    }
}

func process(_ value: Int?) {
    guard let v = value else { return } // early exit
    print(describe(v))
}
for i in stride(from: 0, to: 10, by: 5) { process(i) }
```

##### Functions {p1}
> Functions are declared with `func`, take labeled parameters and return values, and are first-class types.
- Argument label vs parameter name: `func greet(to name: String)`; `_` omits the label
- Default values, variadic `Int...` and `inout` parameters
- Multiple returns via tuples; implicit return for single expressions
- Function types like `(Int, Int) -> Int` can be passed and returned
```swift
func greet(to name: String, greeting: String = "Hello") -> String {
    "\(greeting), \(name)!"
}
func sum(_ numbers: Int...) -> Int { numbers.reduce(0, +) }
func minMax(_ a: [Int]) -> (min: Int, max: Int)? {
    guard let lo = a.min(), let hi = a.max() else { return nil }
    return (lo, hi)
}
print(greet(to: "Ana"), sum(1, 2, 3), minMax([4, 1, 9])!)
```

##### Swift Closures {p1}
> Closures are self-contained blocks of code that capture values from their surrounding context.
- Syntax `{ (params) -> Return in body }`, with shorthand `$0`, `$1`
- Trailing closure syntax when the closure is the last argument
- `@escaping` is required if the closure outlives the function call
- Closures capture by reference; use `[weak self]` to avoid retain cycles
```swift
let numbers = [5, 2, 8]
let sorted = numbers.sorted { $0 < $1 }

func makeCounter() -> () -> Int {
    var count = 0
    return { count += 1; return count } // captures `count`
}
let next = makeCounter()
print(next(), next(), sorted) // 1 2 [2, 5, 8]

func load(completion: @escaping (String) -> Void) {
    DispatchQueue.main.async { completion("done") }
}
```

##### Enumerations {p1}
> Enums define a closed set of related values, optionally carrying associated values and methods.
- Raw values (`enum X: String`) vs associated values (`case failure(Error)`)
- `CaseIterable` provides `allCases`
- Enums can have computed properties and methods
- `switch` over an enum is checked for exhaustiveness at compile time
```swift
enum Result2 {
    case success(data: String)
    case failure(code: Int)
}
enum Direction: String, CaseIterable {
    case north, south
    var opposite: Direction { self == .north ? .south : .north }
}
let r = Result2.failure(code: 404)
switch r {
case .success(let data): print(data)
case .failure(let code): print("error \(code)")
}
print(Direction.allCases.count, Direction.north.opposite.rawValue)
```

##### Object-Oriented Programming in Swift {p1}
> Swift supports classes, structs, inheritance, protocols and extensions for modelling types.
- Structs get a memberwise initializer and are copied; classes are shared by reference and support inheritance
- Properties: stored, computed, lazy, with `willSet`/`didSet` observers
- Initializers must set all stored properties before use; `override`, `super`, `required`
- Access control: `private`, `fileprivate`, `internal`, `public`, `open`
- Protocols define contracts; extensions add behaviour
```swift
protocol Vehicle { var wheels: Int { get } }

class Car: Vehicle {
    let wheels = 4
    var speed = 0 { didSet { print("speed \(oldValue) -> \(speed)") } }
    func accelerate() { speed += 10 }
}
class SportsCar: Car {
    override func accelerate() { speed += 30 }
}
extension Car { var isMoving: Bool { speed > 0 } }
let c = SportsCar()
c.accelerate()
print(c.isMoving)
```

##### Memory Basics {p1}
> Swift uses Automatic Reference Counting: each class instance has a count of strong references and is freed when it reaches zero.
- Only class instances are reference counted, not structs or enums
- Reference cycles leak memory; break them with `weak` (optional, becomes nil) or `unowned`
- Delegates are typically `weak var`
- Capture lists `[weak self]` in closures prevent cycles
```swift
class Owner {
    var pet: Pet?
    deinit { print("Owner freed") }
}
class Pet {
    weak var owner: Owner? // weak breaks the cycle
    deinit { print("Pet freed") }
}
var o: Owner? = Owner()
o?.pet = Pet()
o?.pet?.owner = o
o = nil // both deinit run
```


#### iOS Apps for Beginners {p1} {#course-ios-apps-for-beginners}
> Introduces Xcode and the fundamentals of UIKit apps: views, table views, navigation, plus a first taste of SwiftUI and Apple's design guidelines. You can build a simple multi-screen app that lists data. (Beginner level · 40 h.)
- UIKit builds UI from `UIView` and `UIViewController`; SwiftUI declares it
- Table views reuse cells for scrolling performance
- Navigation is stack-based with `UINavigationController`
- Follow the Human Interface Guidelines for a native feel
- **Final project:** a list-detail app with a table view and navigation
? Why do table views reuse cells?

##### Becoming an iOS Developer {p1}
> Overview of the iOS platform, tools and ecosystem, and how an app is structured and runs.
- iOS apps are built with Swift (or Objective-C) against the Cocoa Touch frameworks
- App lifecycle: launch, foreground/background, suspended, terminated
- Xcode provides editor, Interface Builder, simulator, debugger and Instruments
- Distribution through the App Store requires an Apple Developer account
```swift
import UIKit

@main
class AppDelegate: UIResponder, UIApplicationDelegate {
    func application(_ application: UIApplication,
                     didFinishLaunchingWithOptions launchOptions:
                     [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        print("App launched")
        return true
    }
}
```

##### Xcode IDE {p1}
> Xcode is Apple's IDE: project navigator, editors, Interface Builder, simulators and debugging tools.
- A project holds targets, build settings and schemes; a scheme chooses what to build and run
- Storyboards and XIBs vs code-based UI
- Connect UI with `@IBOutlet` and `@IBAction`
- Debug with breakpoints, the view hierarchy debugger and the console
- Simulators vs real devices (signing needed for devices)
```swift
import UIKit

class ViewController: UIViewController {
    @IBOutlet private weak var titleLabel: UILabel!

    override func viewDidLoad() {
        super.viewDidLoad()
        titleLabel.text = "Hello Xcode"
    }

    @IBAction private func buttonTapped(_ sender: UIButton) {
        titleLabel.text = "Tapped"
    }
}
```

##### Views and Windows {p1}
> Everything on screen is a `UIView` in a hierarchy rooted at a `UIWindow`; view controllers manage the views.
- Common views: `UILabel`, `UIButton`, `UIImageView`, `UIStackView`, `UIScrollView`
- Layout with Auto Layout constraints or stack views, never hard-coded frames for adaptive UI
- `frame` is in the superview's coordinates, `bounds` in the view's own
- Set `translatesAutoresizingMaskIntoConstraints = false` when adding constraints in code
```swift
let label = UILabel()
label.text = "Hello"
label.translatesAutoresizingMaskIntoConstraints = false
view.addSubview(label)
NSLayoutConstraint.activate([
    label.centerXAnchor.constraint(equalTo: view.centerXAnchor),
    label.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor, constant: 16)
])
```

##### Table View {p1}
> `UITableView` shows a scrolling list of rows, driven by a data source and a delegate.
- `UITableViewDataSource`: `numberOfRowsInSection` and `cellForRowAt`
- `dequeueReusableCell(withIdentifier:for:)` recycles cells; reset state in `prepareForReuse`
- `UITableViewDelegate` handles selection, swipe actions and heights
- Call `reloadData()` after the data changes
```swift
final class ListViewController: UITableViewController {
    private let items = ["Apple", "Banana", "Cherry"]

    override func viewDidLoad() {
        super.viewDidLoad()
        tableView.register(UITableViewCell.self, forCellReuseIdentifier: "cell")
    }
    override func tableView(_ tv: UITableView, numberOfRowsInSection s: Int) -> Int {
        items.count
    }
    override func tableView(_ tv: UITableView, cellForRowAt ip: IndexPath) -> UITableViewCell {
        let cell = tv.dequeueReusableCell(withIdentifier: "cell", for: ip)
        cell.textLabel?.text = items[ip.row]
        return cell
    }
}
```

##### Navigation Controllers and Segues {p1}
> Screens are connected with a navigation stack, segues or programmatic pushes, passing data forward.
- `UINavigationController` holds a stack; `pushViewController` and `popViewController`
- Segues in storyboards, with `prepare(for:sender:)` to pass data
- Modal presentation with `present(_:animated:)`; tab bars for top-level sections
- Pass data back via delegates or closures
```swift
final class MasterViewController: UIViewController {
    func showDetail(for item: String) {
        let detail = DetailViewController()
        detail.item = item
        navigationController?.pushViewController(detail, animated: true)
    }
}
final class DetailViewController: UIViewController {
    var item: String?
    override func viewDidLoad() {
        super.viewDidLoad()
        title = item
        view.backgroundColor = .systemBackground
    }
}
```

##### Declarative UI {p1}
> SwiftUI describes UI as a function of state; the framework updates views when state changes.
- Views are lightweight structs conforming to `View` with a `body`
- `@State` holds local state; changing it re-renders
- Compose with `VStack`, `HStack`, `List`, `NavigationStack`
- Modifiers return new views, so their order matters
```swift
import SwiftUI

struct CounterView: View {
    @State private var count = 0

    var body: some View {
        VStack(spacing: 16) {
            Text("Count: \(count)").font(.title)
            Button("Add") { count += 1 }
                .buttonStyle(.borderedProminent)
        }
        .padding()
    }
}
```

##### Human Interface Guidelines {p1}
> Apple's HIG defines how apps should look and behave so they feel native and accessible.
- Clarity, deference and depth as guiding principles
- Minimum touch target of 44x44 pt; respect safe areas
- Support Dark Mode with semantic colors and Dynamic Type with text styles
- Use standard controls and navigation patterns users already know
```swift
let label = UILabel()
label.font = UIFont.preferredFont(forTextStyle: .body) // scales with Dynamic Type
label.adjustsFontForContentSizeCategory = true
label.textColor = .label                               // adapts to Dark Mode
label.accessibilityLabel = "Item title"
```


#### iOS App Fundamentals {p2} {#course-ios-app-fundamentals}
> Builds production-style iOS apps: design, concurrency, networking, background work, persistence, notifications, SwiftUI and testing. You can build an app that fetches data from an API, caches it locally and ships to the App Store. (Intermediate level · 70 h.)
- Keep UI on the main thread and I/O off it
- Decode JSON with `Codable` over `URLSession`
- Persist with Core Data or SwiftData; keep secrets in Keychain
- Test business logic with XCTest
- **Final project:** a data-driven app that loads from a server and saves favourites to a database
? Which work must happen on the main thread?

##### iOS App Development Basics {p2}
> Recap of the building blocks needed for larger apps: lifecycle, scenes, view controllers and data flow.
- App delegate and scene delegate manage process and window lifecycle
- View controller lifecycle: `viewDidLoad`, `viewWillAppear`, `viewDidDisappear`
- Separate model, view and controller responsibilities
- Use `Info.plist` for permissions and configuration
```swift
import UIKit

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?
    func scene(_ scene: UIScene, willConnectTo session: UISceneSession,
               options: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }
        window = UIWindow(windowScene: windowScene)
        window?.rootViewController = UINavigationController(rootViewController: UIViewController())
        window?.makeKeyAndVisible()
    }
}
```

##### Mobile App Design {p2}
> Good mobile apps start from user needs, wireframes and consistent design systems before code.
- User flow, wireframe, then high-fidelity mockup
- Design for small screens, thumbs and interruptions
- Reuse components and design tokens for consistency
- Plan loading, empty and error states for every screen
```swift
enum ViewState<T> {
    case loading
    case loaded(T)
    case empty
    case failed(String)
}
// Every screen renders each state explicitly
func render(_ state: ViewState<[String]>) {
    switch state {
    case .loading: print("spinner")
    case .loaded(let items): print(items)
    case .empty: print("nothing here")
    case .failed(let msg): print(msg)
    }
}
```

##### Concurrency with GCD and async/await {p2}
> Slow work must run off the main thread; iOS offers Grand Central Dispatch and Swift's structured concurrency.
- UI updates only on the main thread (`DispatchQueue.main` or `@MainActor`)
- GCD queues: serial, concurrent, with QoS classes
- `async`/`await` replaces completion-handler pyramids; `Task` starts async work
- `async let` and `TaskGroup` run work in parallel
```swift
func fetchTitle() async -> String {
    try? await Task.sleep(for: .seconds(1))
    return "Result"
}

@MainActor
final class Loader {
    var title = ""
    func load() {
        Task {
            title = await fetchTitle() // resumes on the main actor
        }
    }
}

DispatchQueue.global(qos: .userInitiated).async {
    let value = 42 // heavy work
    DispatchQueue.main.async { print(value) }
}
```

##### Networking with URLSession {p2}
> Apps talk to REST APIs using `URLSession` and decode the JSON response into models.
- Build a `URLRequest` with method, headers and body
- `try await URLSession.shared.data(for:)` returns data and response; check the HTTP status
- `Codable` and `JSONDecoder` map JSON to structs (`keyDecodingStrategy` for snake_case)
- Handle errors and use `async` to keep UI responsive
```swift
struct Meal: Codable {
    let id: Int
    let mealName: String
}

func fetchMeals() async throws -> [Meal] {
    let url = URL(string: "https://example.com/api/meals")!
    let (data, response) = try await URLSession.shared.data(from: url)
    guard let http = response as? HTTPURLResponse, (200..<300).contains(http.statusCode) else {
        throw URLError(.badServerResponse)
    }
    let decoder = JSONDecoder()
    decoder.keyDecodingStrategy = .convertFromSnakeCase
    return try decoder.decode([Meal].self, from: data)
}
```

##### Multitasking {p2}
> iOS limits background execution; apps use background tasks, URLSession background transfers and iPad multitasking.
- App states: active, inactive, background, suspended
- `BGTaskScheduler` runs refresh and processing tasks at system-chosen times
- Background `URLSession` continues downloads while the app is suspended
- Register tasks in `Info.plist` and call `setTaskCompleted`
```swift
import BackgroundTasks

let taskID = "com.example.refresh"

func registerTasks() {
    BGTaskScheduler.shared.register(forTaskWithIdentifier: taskID, using: nil) { task in
        task.expirationHandler = { /* cancel work */ }
        // refresh data here
        task.setTaskCompleted(success: true)
        scheduleRefresh()
    }
}
func scheduleRefresh() {
    let request = BGAppRefreshTaskRequest(identifier: taskID)
    request.earliestBeginDate = Date(timeIntervalSinceNow: 15 * 60)
    try? BGTaskScheduler.shared.submit(request)
}
```

##### Working with Data {p2}
> Persist data locally with UserDefaults, files, Core Data or SwiftData, and store secrets in the Keychain.
- `UserDefaults` for small preferences only
- Core Data uses `NSManagedObjectContext`; SwiftData uses `@Model` and `ModelContext`
- Fetch with predicates and sort descriptors; save explicitly in Core Data
- Never store tokens or passwords in UserDefaults; use Keychain
```swift
import SwiftData

@Model
final class Favourite {
    var title: String
    init(title: String) { self.title = title }
}

func add(_ title: String, context: ModelContext) throws {
    context.insert(Favourite(title: title))
    try context.save()
}
func all(context: ModelContext) throws -> [Favourite] {
    try context.fetch(FetchDescriptor<Favourite>(sortBy: [SortDescriptor(\.title)]))
}
```

##### Notifications {p2}
> Local and remote notifications re-engage users; both need user permission via `UNUserNotificationCenter`.
- Request authorization before scheduling anything
- Local notifications use triggers (time interval, calendar, location)
- Remote push arrives via APNs with a device token
- Implement `UNUserNotificationCenterDelegate` to show alerts while in foreground
```swift
import UserNotifications

func scheduleReminder() async throws {
    let center = UNUserNotificationCenter.current()
    guard try await center.requestAuthorization(options: [.alert, .sound]) else { return }

    let content = UNMutableNotificationContent()
    content.title = "Reminder"
    content.body = "Time to check the app"
    let trigger = UNTimeIntervalNotificationTrigger(timeInterval: 60, repeats: false)
    try await center.add(UNNotificationRequest(identifier: "reminder", content: content, trigger: trigger))
}
```

##### SwiftUI for Real Apps {p2}
> Build screens with SwiftUI state, lists, navigation and async data loading.
- `@State`, `@Binding`, `@StateObject`/`@Observable` for view models
- `NavigationStack` with `NavigationLink(value:)` and `navigationDestination`
- `.task` runs async work tied to the view lifetime
- `List` with `ForEach` needs stable identity (`Identifiable`)
```swift
import SwiftUI

struct Item: Identifiable { let id: Int; let name: String }

@Observable
final class ItemsModel {
    var items: [Item] = []
    func load() async { items = [Item(id: 1, name: "One"), Item(id: 2, name: "Two")] }
}

struct ItemsView: View {
    @State private var model = ItemsModel()
    var body: some View {
        NavigationStack {
            List(model.items) { item in
                NavigationLink(item.name, value: item)
            }
            .navigationDestination(for: Item.self) { Text($0.name) }
            .task { await model.load() }
        }
    }
}
extension Item: Hashable {}
```

##### Unit and UI Testing in Xcode {p2}
> XCTest covers unit tests for logic and UI tests that drive the running app.
- Test methods start with `test`; use `XCTAssert*` and `XCTUnwrap`
- Arrange-act-assert; inject fakes to isolate network and storage
- Async tests: mark the method `async throws`
- UI tests use `XCUIApplication` and accessibility identifiers
```swift
import XCTest

protocol MealService { func meals() async throws -> [String] }
struct FakeService: MealService { func meals() async throws -> [String] { ["Soup"] } }

final class MealsTests: XCTestCase {
    func testLoadsMeals() async throws {
        let service: MealService = FakeService()
        let result = try await service.meals()
        XCTAssertEqual(result, ["Soup"])
    }
}
```

##### App Store and Apple Developer Program {p2}
> Shipping requires an Apple Developer membership, signing, App Store Connect and review.
- Certificates, identifiers and provisioning profiles prove who built the app (automatic signing handles most)
- TestFlight for beta distribution
- Archive in Xcode, upload to App Store Connect, fill metadata and privacy details
- Review guidelines: privacy, performance, no private APIs
```bash
# Build and archive from the command line
xcodebuild -scheme MyApp -configuration Release \
  -archivePath build/MyApp.xcarchive archive

xcodebuild -exportArchive -archivePath build/MyApp.xcarchive \
  -exportOptionsPlist ExportOptions.plist -exportPath build/export
```


#### SOLID Programming Principles {p2} {#course-solid-programming-principles}
> The five SOLID design principles for object-oriented code, preceded by OOP and relation fundamentals. After it you can spot rigid, fragile designs and refactor them toward cohesive, loosely coupled code. (Intermediate level · 15 h.)
- SOLID guides design; it is a set of heuristics, not laws.
- Good design maximises cohesion within modules and minimises coupling between them.
- Prefer composition and abstractions to concrete inheritance chains.
- Each principle reduces the cost of one kind of change.
? Which SOLID principle does a long `when (type)` that you edit for every new type violate?

##### Object-Oriented Programming Principles {p2}
> OOP rests on encapsulation, abstraction, inheritance and polymorphism. Understanding them precisely is the base for judging design quality.
- Encapsulation hides state behind a small public interface.
- Abstraction exposes what an object does, not how.
- Inheritance models is-a; use it sparingly.
- Polymorphism lets callers use a supertype with varying behaviour.
- Objects should be defined by behaviour, not just data.
```kotlin
interface Shape { fun area(): Double }

class Circle(private val r: Double) : Shape {          // encapsulated field
    override fun area() = Math.PI * r * r
}
class Rect(private val w: Double, private val h: Double) : Shape {
    override fun area() = w * h
}

fun totalArea(shapes: List<Shape>) = shapes.sumOf { it.area() }  // polymorphism
```

##### Relationships Between Classes {p2}
> Classes relate through association, aggregation, composition and inheritance. The type of relationship decides ownership and lifetime.
- Association: one class uses another.
- Aggregation: has-a where the part can outlive the whole.
- Composition: has-a where the part's lifetime is tied to the whole.
- Inheritance is the tightest coupling; "composition over inheritance" reduces it.
- Delegation (`by`) in Kotlin forwards interface implementation to a member.
? Is an `Engine` in a `Car` aggregation or composition, and why?
```kotlin
interface Logger { fun log(msg: String) }
class ConsoleLogger : Logger { override fun log(msg: String) = println(msg) }

// Composition via delegation instead of inheritance
class OrderService(logger: Logger) : Logger by logger {
    fun place(id: Int) = log("Order $id placed")
}

fun main() = OrderService(ConsoleLogger()).place(7)
```

##### Software Design Principles {p2}
> General principles complement SOLID: DRY, KISS, YAGNI and the notions of cohesion and coupling. They keep code simple and changeable.
- DRY: one representation of each piece of knowledge, but do not merge accidental duplicates.
- KISS: pick the simplest design that works.
- YAGNI: do not build for hypothetical needs.
- High cohesion: a class has related responsibilities.
- Low coupling: depend on abstractions and minimise knowledge of others.
```kotlin
// Tightly coupled
class ReportBad { private val db = MySqlDatabase() }

// Loosely coupled: depends on an abstraction, injected from outside
interface Database { fun query(sql: String): List<String> }
class Report(private val db: Database) {
    fun run() = db.query("SELECT 1")
}
```

##### SOLID Principles {p2}
> S, O, L, I and D: single responsibility, open/closed, Liskov substitution, interface segregation and dependency inversion. Together they yield code that is easy to extend and test.
- **S**: a class has one reason to change.
- **O**: open for extension, closed for modification; add types instead of editing `when`.
- **L**: subtypes must be usable wherever the supertype is, without breaking expectations.
- **I**: many small, client-specific interfaces beat one fat interface.
- **D**: high-level modules depend on abstractions, not concrete details.
? How would you refactor a `PaymentProcessor` with an `if` per payment method to satisfy OCP?
```kotlin
// OCP + DIP: add a new method by adding a class, no edits to the processor
interface PaymentMethod { fun pay(amount: Double): Boolean }
class Card : PaymentMethod { override fun pay(amount: Double) = true }
class Wallet : PaymentMethod { override fun pay(amount: Double) = amount < 100 }

class Checkout(private val method: PaymentMethod) {   // depends on abstraction
    fun complete(total: Double) = method.pay(total)
}

// LSP violation example to avoid:
open class Bird { open fun fly() {} }
class Penguin : Bird() { override fun fly() = throw UnsupportedOperationException() }
```


#### Becoming an Expert iOS Developer {p3} {#course-becoming-an-expert-ios-developer}
> Covers the engineering practices of senior iOS developers: clean code, design and architecture patterns, reactive programming, dependency injection, TDD, CI and modularization. You can structure a large app into testable, independent modules. (Advanced level · 70 h.)
- Depend on abstractions; keep business rules free of UIKit
- Layered architecture separates presentation, domain and data
- Tests drive design; CI runs them on every push
- Modules enforce boundaries and speed up builds
- **Final project:** a capstone app with clean architecture, Combine/reactive streams, DI and modularization
? What does the dependency rule in clean architecture say?

##### Clean Code {p3}
> Clean code is readable, intention-revealing and easy to change.
- Meaningful names, small single-purpose functions
- SOLID: especially single responsibility and dependency inversion
- Avoid magic numbers, deep nesting and force-unwraps
- Follow the Swift API Design Guidelines (read like English at the call site)
```swift
// Before: unclear
func calc(_ a: Double, _ b: Double) -> Double { a * b * 0.11 }

// After: intention-revealing
struct Invoice {
    static let taxRate = 0.11
    let subtotal: Double

    var tax: Double { subtotal * Self.taxRate }
    var total: Double { subtotal + tax }
}
print(Invoice(subtotal: 100).total)
```

##### Design Patterns {p3}
> Design patterns are reusable solutions to recurring problems; iOS uses delegate, observer, factory, singleton and more.
- Delegate: weak reference to a protocol, one listener
- Observer: NotificationCenter, KVO, Combine publishers
- Factory and builder hide complex creation
- Singleton hurts testability; prefer injection
```swift
protocol DownloaderDelegate: AnyObject {
    func downloader(_ d: Downloader, didFinishWith text: String)
}
final class Downloader {
    weak var delegate: DownloaderDelegate? // weak avoids a cycle
    func start() { delegate?.downloader(self, didFinishWith: "data") }
}

protocol Shape { func area() -> Double }
struct Circle: Shape { let r: Double; func area() -> Double { .pi * r * r } }
struct Square: Shape { let s: Double; func area() -> Double { s * s } }
enum ShapeFactory {
    static func make(_ kind: String, size: Double) -> Shape {
        kind == "circle" ? Circle(r: size) : Square(s: size)
    }
}
```

##### Architecture Patterns {p3}
> Architecture patterns such as MVC, MVVM and Clean Architecture organise code into layers with clear responsibilities.
- MVC's massive view controller problem motivates MVVM
- MVVM: the view model exposes state, the view binds to it
- Clean Architecture: Presentation, Domain (use cases, entities), Data (repositories); dependencies point inward
- Repositories hide whether data comes from network or cache
```swift
// Domain layer: no framework imports
struct Meal { let id: Int; let name: String }
protocol MealRepository { func meals() async throws -> [Meal] }
struct GetMealsUseCase {
    let repository: MealRepository
    func execute() async throws -> [Meal] { try await repository.meals() }
}

// Presentation layer
@MainActor
final class MealsViewModel: ObservableObject {
    @Published private(set) var meals: [Meal] = []
    private let useCase: GetMealsUseCase
    init(useCase: GetMealsUseCase) { self.useCase = useCase }
    func load() async { meals = (try? await useCase.execute()) ?? [] }
}
```

##### Reactive Programming {p3}
> Reactive code models data as streams of values over time; on iOS this is Combine (or RxSwift).
- Publisher emits values, operators transform them, subscriber consumes
- Keep the `AnyCancellable` alive in a `Set` or the subscription ends
- Use `receive(on: DispatchQueue.main)` before touching the UI
- `debounce` and `removeDuplicates` suit search boxes
```swift
import Combine

final class SearchViewModel {
    @Published var query = ""
    @Published private(set) var results: [String] = []
    private var cancellables = Set<AnyCancellable>()

    init() {
        $query
            .debounce(for: .milliseconds(300), scheduler: DispatchQueue.main)
            .removeDuplicates()
            .map { q in ["apple", "banana"].filter { $0.contains(q.lowercased()) } }
            .assign(to: &$results)
    }
}
```

##### Dependency Injection in iOS {p3}
> Dependency injection passes collaborators in from outside so classes depend on protocols and can be tested with fakes.
- Constructor injection is the default; property or method injection for framework-created objects
- Depend on protocols, not concrete types
- A composition root wires the object graph in one place
- Containers (Swinject, Factory) are optional
```swift
protocol MealRepository { func names() -> [String] }
struct RemoteRepository: MealRepository { func names() -> [String] { ["Soup"] } }
struct MockRepository: MealRepository { func names() -> [String] { ["Test"] } }

final class MealsPresenter {
    private let repository: MealRepository
    init(repository: MealRepository) { self.repository = repository }
    func title() -> String { repository.names().first ?? "" }
}

// Composition root
let presenter = MealsPresenter(repository: RemoteRepository())
let testPresenter = MealsPresenter(repository: MockRepository())
```

##### Test Driven Development {p3}
> TDD writes a failing test first, makes it pass with minimal code, then refactors.
- Red, green, refactor loop
- Small, fast, deterministic unit tests; fakes and stubs isolate dependencies
- Test behaviour, not implementation details
- Tests make refactoring and modularization safe
```swift
import XCTest

struct PriceCalculator {
    func total(_ prices: [Double], discount: Double) -> Double {
        prices.reduce(0, +) * (1 - discount)
    }
}

final class PriceCalculatorTests: XCTestCase {
    // Written first (red), then total() implemented (green)
    func testAppliesDiscount() {
        let result = PriceCalculator().total([50, 50], discount: 0.1)
        XCTAssertEqual(result, 90, accuracy: 0.001)
    }
}
```

##### Continuous Integration {p3}
> CI builds and tests each commit automatically so regressions are caught early.
- Run `xcodebuild test` on a simulator in the pipeline
- Cache dependencies and DerivedData to speed up builds
- Fastlane automates build, signing and uploads
- Fail the build on test failures and lint warnings (SwiftLint)
```yaml
name: iOS CI
on: [push, pull_request]
jobs:
  test:
    runs-on: macos-14
    steps:
      - uses: actions/checkout@v4
      - name: Build and test
        run: |
          xcodebuild test -scheme MyApp \
            -destination 'platform=iOS Simulator,name=iPhone 15' \
            -resultBundlePath TestResults
```

##### Modularization in iOS {p3}
> Splitting an app into Swift packages or frameworks isolates features, speeds up builds and enforces boundaries.
- Swift Package Manager local packages are the simplest way to modularize
- Expose only what is needed with `public`; internals stay `internal`
- Common modules: Core, Domain, Data, and one per feature
- Avoid circular dependencies; depend on interfaces from a shared module
```swift
// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "MealsFeature",
    platforms: [.iOS(.v16)],
    products: [.library(name: "MealsFeature", targets: ["MealsFeature"])],
    dependencies: [.package(path: "../Core")],
    targets: [
        .target(name: "MealsFeature", dependencies: ["Core"]),
        .testTarget(name: "MealsFeatureTests", dependencies: ["MealsFeature"])
    ]
)
```

### Android Developer {p1}
> Kotlin, Android UI and Architecture Components, networking, persistence and testing, then clean architecture, DI, modularisation, performance and security. 7 courses, about 521 hours of study.
| Step | Course | Level | Study time |
| --- | --- | --- | --- |
| 1 | Mobile App Development Fundamentals | Foundation | 16 h |
| 2 | Getting Started with Kotlin Programming | Foundation | 50 h |
| 3 | Android Apps for Beginners | Beginner | 60 h |
| 4 | Android App Fundamentals | Intermediate | 140 h |
| 5 | Intermediate Android App Development | Advanced | 150 h |
| 6 | SOLID Programming Principles | Intermediate | 15 h |
| 7 | Becoming an Expert Android Developer | Professional | 90 h |

#### Mobile App Development Fundamentals {p1}
> Shared course (Foundation level · 16 h). It is mapped in full under the iOS Developer path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-mobile-app-development-fundamentals

#### Getting Started with Kotlin Programming {p1} {#course-getting-started-with-kotlin-programming}
> Covers Kotlin from syntax and types through control flow, functions, collections, OOP, special classes, functional programming and coroutines. After it you can write idiomatic Kotlin programs and understand the base language of modern Android. (Foundation level · 50 h.)
- Kotlin is statically typed with inference, null safety and concise syntax, and runs on the JVM.
- Everything is an expression-friendly construct: `if`, `when` and `try` return values.
- Classes are final by default; data, sealed and enum classes model data and states.
- Functions are first-class, enabling lambdas and higher-order collection operations.
- **Final project:** a Kotlin console program built with IntelliJ IDEA that combines OOP and collections.
? Why is `val` preferred over `var` in idiomatic Kotlin?

##### Introduction to Kotlin {p1}
> Kotlin is a JVM language created by JetBrains and the officially preferred language for Android. A program starts at a `main` function and is compiled to bytecode.
- Interoperates fully with Java; can call and be called from Java code.
- Entry point is `fun main()`; no class is required.
- `val` is read-only, `var` is mutable; types are inferred.
- String templates use `$name` and `${expression}`.
- Statements do not need semicolons.
```kotlin
fun main() {
    val language = "Kotlin"      // inferred String, read-only
    var year = 2011              // mutable Int
    year += 5
    println("$language released in 2011, now $year")
    println("Length: ${language.length}")
}
```

##### Kotlin Data Types {p1}
> Kotlin has no primitive types in the language; numbers, booleans, characters and strings are objects at the type level but compiled to primitives where possible. Conversions between numeric types are explicit.
- Numbers: `Byte`, `Short`, `Int`, `Long`, `Float`, `Double`; no implicit widening.
- Use `toInt()`, `toLong()` etc. for conversions.
- Nullable types are written `String?`; `Any` is the root type.
- `Char` is not a number; use `.code` for its code point.
- Arrays are `Array<T>` or specialised like `IntArray`.
? Why does `val x: Long = 5` compile but `val y: Long = someInt` not?
```kotlin
fun main() {
    val i: Int = 42
    val l: Long = i.toLong()          // explicit conversion required
    val big = 1_000_000               // underscores for readability
    val ch = 'A'
    println(ch.code)                  // 65
    val nums = intArrayOf(1, 2, 3)    // primitive int[] on the JVM
    println(nums.sum())
    val text: String? = null          // nullable type
    println(text?.length ?: 0)        // safe call + Elvis
}
```

##### Kotlin Control Flow {p1}
> Control flow decides which code runs and how often. In Kotlin `if`, `when` and `try` are expressions that return values.
- `when` replaces `switch`, supports ranges, types and arbitrary conditions.
- `for` iterates over anything with an iterator, including ranges `1..5`, `until`, `downTo` and `step`.
- `while` and `do-while` work as in Java; `break`/`continue` accept labels.
- An `if` expression needs an `else` when its value is used.
- `when` used as an expression over a sealed type or enum must be exhaustive.
```kotlin
fun describe(n: Int): String = when {
    n < 0 -> "negative"
    n == 0 -> "zero"
    n in 1..9 -> "single digit"
    else -> "large"
}

fun main() {
    for (i in 10 downTo 1 step 3) print("$i ")
    println(describe(7))
    val max = if (3 > 2) 3 else 2   // if as an expression
    println(max)
}
```

##### Kotlin Functions {p1}
> Functions are declared with `fun`, may have default and named arguments, and can be single-expression. They are first-class values.
- Parameters are read-only; the return type `Unit` is implicit when nothing is returned.
- Default and named arguments remove most need for overloads.
- Single-expression functions use `=`.
- `vararg` accepts a variable number of arguments.
- Lambdas, function types `(Int) -> Int` and function references `::name` allow higher-order functions.
```kotlin
fun greet(name: String, greeting: String = "Hello") = "$greeting, $name!"

fun sum(vararg values: Int): Int = values.sum()

fun applyTwice(x: Int, f: (Int) -> Int): Int = f(f(x))

fun main() {
    println(greet("Learner"))
    println(greet(greeting = "Hi", name = "Ana"))   // named arguments
    println(sum(1, 2, 3))
    println(applyTwice(3) { it * 2 })               // 12
}
```

##### Kotlin Collections {p1}
> Collections hold groups of elements. Kotlin separates read-only interfaces (`List`, `Set`, `Map`) from mutable ones (`MutableList` etc.).
- `listOf`, `setOf`, `mapOf` create read-only views; use `mutableListOf` for mutation.
- Sets guarantee uniqueness; maps store key-value pairs created with `to`.
- Operators `map`, `filter`, `reduce`, `groupBy`, `sortedBy` transform collections without loops.
- Read-only is not immutable: a `List` can be backed by a mutable list.
- `Sequence` evaluates lazily and avoids intermediate collections on large data.
```kotlin
fun main() {
    val names = listOf("Ana", "Budi", "Citra", "Dewi")
    val longNames = names.filter { it.length > 3 }.map { it.uppercase() }
    println(longNames)                                  // [BUDI, CITRA, DEWI]
    val byLength = names.groupBy { it.length }          // Map<Int, List<String>>
    println(byLength)
    val scores = mutableMapOf("Ana" to 90)
    scores["Budi"] = 80
    println(scores.values.average())
    val firstSquares = generateSequence(1) { it + 1 }.map { it * it }.take(3).toList()
    println(firstSquares)
}
```

##### Building Kotlin Programs with an IDE {p1}
> IntelliJ IDEA is the primary IDE for Kotlin, with a Gradle build that compiles and runs programs. Learning its project layout and debugger speeds up everything else.
- A Gradle Kotlin project holds sources under `src/main/kotlin` and tests under `src/test/kotlin`.
- `build.gradle.kts` declares the Kotlin plugin, dependencies and JVM toolchain.
- Run configurations execute a `main` function; the debugger supports breakpoints and watches.
- Use the Kotlin REPL or scratch files for quick experiments.
- Reading stack traces top-down shows where an exception originated.
```kotlin
// build.gradle.kts
plugins {
    kotlin("jvm") version "2.0.21"
    application
}

repositories { mavenCentral() }

dependencies {
    testImplementation(kotlin("test"))
}

kotlin { jvmToolchain(17) }

application { mainClass.set("MainKt") }   // class generated from Main.kt
```

##### Kotlin Object-Oriented Programming {p1}
> OOP organises code into classes that combine state and behaviour. Kotlin classes are concise, final by default, and support inheritance, interfaces and visibility modifiers.
- The primary constructor is in the class header; `init` blocks run on creation.
- Classes must be marked `open` to be extended; members must be `open` to be overridden.
- Interfaces can contain default implementations; a class can implement many.
- Visibility: `public` (default), `internal`, `protected`, `private`.
- Abstract classes cannot be instantiated and may hold shared state.
? Why does Kotlin make classes final by default?
```kotlin
interface Speaker { fun speak(): String }

abstract class Animal(val name: String) : Speaker {
    override fun toString() = "$name says ${speak()}"
}

class Dog(name: String) : Animal(name) {
    override fun speak() = "Woof"
}

fun main() {
    val animal: Animal = Dog("Rex")   // polymorphism
    println(animal)
}
```

##### Kotlin Special Classes {p1}
> Beyond regular classes, Kotlin offers data, enum, sealed and nested classes, plus `object` for singletons. They encode common patterns with less code.
- `data class` generates `equals`, `hashCode`, `toString`, `copy` and `componentN`.
- `enum class` defines a fixed set of constants that can carry properties.
- `sealed class/interface` restricts subclasses so `when` is exhaustive.
- `object` declares a singleton; `companion object` holds class-level members.
- Inner classes keep a reference to the outer instance, nested classes do not.
```kotlin
data class User(val id: Int, val name: String)

sealed interface Result {
    data class Success(val user: User) : Result
    data class Failure(val message: String) : Result
    data object Loading : Result
}

fun render(r: Result) = when (r) {       // exhaustive, no else needed
    is Result.Success -> "Hi ${r.user.name}"
    is Result.Failure -> "Error: ${r.message}"
    Result.Loading -> "Loading..."
}

fun main() {
    val u = User(1, "Ana")
    println(u.copy(name = "Budi"))
    println(render(Result.Success(u)))
}
```

##### Kotlin Functional Programming {p1}
> Functional style treats functions as values and prefers immutable data and expressions. Kotlin supports lambdas, higher-order functions, scope functions and extension functions.
- Lambdas capture variables from the enclosing scope; a single parameter is `it`.
- Scope functions: `let`, `run`, `with`, `apply`, `also` differ in receiver (`this`/`it`) and return value.
- Extension functions add methods to existing types without inheritance.
- `inline` functions avoid lambda allocation overhead.
- Pure functions without side effects are easier to test.
? What do `apply` and `let` return?
```kotlin
fun String.isPalindrome(): Boolean = this == reversed()   // extension function

data class Config(var host: String = "", var port: Int = 0)

fun main() {
    val cfg = Config().apply {          // returns the receiver
        host = "localhost"
        port = 8080
    }
    val length = "kotlin".let { it.length }   // returns the lambda result
    println("${cfg.host}:${cfg.port} $length ${"level".isPalindrome()}")
    val adder: (Int, Int) -> Int = { a, b -> a + b }
    println(listOf(1, 2, 3).fold(0, adder))
}
```

##### Kotlin Coroutines Basics {p1}
> Coroutines are lightweight, suspendable computations for asynchronous code that reads sequentially. They come from the `kotlinx.coroutines` library plus the `suspend` language feature.
- `suspend` functions can pause without blocking a thread and can only be called from other suspend functions or coroutines.
- Builders: `launch` (fire and forget, returns `Job`), `async` (returns `Deferred`), `runBlocking` (bridge for main/tests).
- A `CoroutineScope` owns its children; cancelling the scope cancels them all.
- Dispatchers choose threads: `Default` (CPU), `IO` (blocking I/O), `Main` (UI).
- Use `async`/`await` to run independent work in parallel.
```kotlin
import kotlinx.coroutines.*

suspend fun fetch(n: Int): Int {
    delay(500)                 // suspends, does not block the thread
    return n * 2
}

fun main() = runBlocking {
    val a = async { fetch(1) }     // runs concurrently
    val b = async { fetch(2) }
    println(a.await() + b.await()) // ~500 ms total, not 1000
    launch(Dispatchers.Default) { println("on ${Thread.currentThread().name}") }
}
```


#### Android Apps for Beginners {p1} {#course-android-apps-for-beginners}
> Your first Android app in Android Studio using the View system: activities, intents, layouts, styles and RecyclerView lists. After it you can build a multi-screen app that shows and navigates list data. (Beginner level · 60 h.)
- An app is a set of components (Activities first) declared in `AndroidManifest.xml`.
- Layouts are XML files inflated into View trees; ViewBinding gives type-safe access.
- Intents start activities and carry data between them.
- RecyclerView recycles item views and needs an Adapter and ViewHolder.
- **Final project:** a list and detail app showing data in a RecyclerView with navigation between screens.
? What problem does RecyclerView solve compared with a plain LinearLayout?

##### Android Studio and Project Structure {p1}
> Android Studio is the official IDE built on IntelliJ with Gradle, an emulator and layout tooling. Knowing the project structure tells you where code, resources and configuration live.
- `app/src/main/java` (or `kotlin`) holds code; `res/` holds layouts, drawables, strings and values.
- `AndroidManifest.xml` declares components, permissions and the launcher activity.
- Module-level `build.gradle.kts` sets `minSdk`, `targetSdk`, `compileSdk` and dependencies.
- Resources are referenced via the generated `R` class (`R.string.app_name`).
- Use the AVD Manager for emulators and Logcat to read logs.
```kotlin
// app/build.gradle.kts
android {
    namespace = "com.example.myapp"
    compileSdk = 35
    defaultConfig {
        applicationId = "com.example.myapp"
        minSdk = 24
        targetSdk = 35
        versionCode = 1
        versionName = "1.0"
    }
    buildFeatures { viewBinding = true }   // generates binding classes
}
```

##### Activity Basics {p1}
> An Activity is a single screen with a UI. Its lifecycle callbacks tell you when the screen is created, visible, interactive or destroyed.
- `onCreate` inflates the layout; `onStart`/`onResume` make it visible and interactive.
- `onPause`/`onStop`/`onDestroy` are the teardown counterparts.
- Rotation destroys and recreates the Activity unless state is saved.
- Save small UI state in `onSaveInstanceState` and restore from the `Bundle`.
- Each Activity must be declared in the manifest.
? Which callback should release resources acquired in `onStart`?
```kotlin
class MainActivity : AppCompatActivity() {
    private lateinit var binding: ActivityMainBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)
        binding.button.setOnClickListener {
            binding.title.text = "Clicked"
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        outState.putString("title", binding.title.text.toString())
    }
}
```

##### Intents Between Screens {p1}
> An Intent is a message that requests an action from a component. Explicit intents name the target class; implicit intents describe an action for the system to resolve.
- Explicit: `Intent(this, DetailActivity::class.java)` starts a known screen.
- Data travels as extras; custom objects need `Parcelable` (use `@Parcelize`).
- Implicit intents (`ACTION_VIEW`, `ACTION_SEND`, `ACTION_DIAL`) open other apps.
- Use the Activity Result API (`registerForActivityResult`) to get results back.
- On Android 11+, querying other apps for implicit intents may need `<queries>` in the manifest.
```kotlin
@Parcelize
data class Hero(val name: String, val photo: Int) : Parcelable

// Sender
val intent = Intent(this, DetailActivity::class.java)
    .putExtra(DetailActivity.EXTRA_HERO, hero)
startActivity(intent)

// Receiver
val hero = if (Build.VERSION.SDK_INT >= 33)
    intent.getParcelableExtra(EXTRA_HERO, Hero::class.java)
else
    @Suppress("DEPRECATION") intent.getParcelableExtra(EXTRA_HERO)

// Implicit intent
startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://example.com")))
```

##### Views and ViewGroups {p1}
> Views draw UI elements and ViewGroups lay out children. A layout is a tree of these, defined in XML.
- Common Views: `TextView`, `ImageView`, `Button`, `EditText`; layouts: `LinearLayout`, `FrameLayout`, `ConstraintLayout`.
- `ConstraintLayout` flattens hierarchies by positioning views with constraints.
- Size with `match_parent`, `wrap_content` or `0dp` (match constraints); use `dp` for sizes and `sp` for text.
- `ScrollView` makes content scrollable; keep nested layouts shallow for performance.
- Give views `android:id` to reach them from code.
```xml
<androidx.constraintlayout.widget.ConstraintLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <TextView
        android:id="@+id/title"
        android:layout_width="0dp"
        android:layout_height="wrap_content"
        android:text="@string/app_name"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent"
        app:layout_constraintTop_toTopOf="parent" />
</androidx.constraintlayout.widget.ConstraintLayout>
```

##### Styles and Themes {p1}
> Styles bundle view attributes for reuse; themes apply attributes across an app or Activity. Material theming drives colour, typography and shape consistently.
- A `style` is a set of attributes for one View; a `theme` is applied to a Context.
- Themes can inherit via `parent`, e.g. `Theme.Material3.DayNight`.
- Define colours in `colors.xml` and provide dark variants in `values-night/`.
- Reference theme attributes with `?attr/colorPrimary` so views adapt to the theme.
- Qualifiers (`values-id`, `values-sw600dp`) swap resources by configuration.
```xml
<resources>
    <style name="Theme.MyApp" parent="Theme.Material3.DayNight.NoActionBar">
        <item name="colorPrimary">@color/purple_500</item>
        <item name="android:statusBarColor">?attr/colorPrimaryDark</item>
    </style>

    <style name="HeadingText">
        <item name="android:textSize">24sp</item>
        <item name="android:textStyle">bold</item>
        <item name="android:textColor">?attr/colorOnSurface</item>
    </style>
</resources>
```

##### RecyclerView Lists {p1}
> RecyclerView displays large lists efficiently by recycling item views that scroll off screen. It needs a LayoutManager, an Adapter and a ViewHolder.
- The ViewHolder caches view references so `findViewById` is not repeated.
- `onCreateViewHolder` inflates an item; `onBindViewHolder` fills it with data.
- `ListAdapter` with `DiffUtil.ItemCallback` animates changes and computes diffs off the main thread.
- LayoutManagers: `LinearLayoutManager`, `GridLayoutManager`, `StaggeredGridLayoutManager`.
- Avoid `notifyDataSetChanged()`; it rebinds everything and loses animations.
? Why is `onBindViewHolder` called far more often than `onCreateViewHolder`?
```kotlin
class HeroAdapter(private val onClick: (Hero) -> Unit) :
    ListAdapter<Hero, HeroAdapter.VH>(DIFF) {

    class VH(val binding: ItemHeroBinding) : RecyclerView.ViewHolder(binding.root)

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int) =
        VH(ItemHeroBinding.inflate(LayoutInflater.from(parent.context), parent, false))

    override fun onBindViewHolder(holder: VH, position: Int) {
        val hero = getItem(position)
        holder.binding.name.text = hero.name
        holder.itemView.setOnClickListener { onClick(hero) }
    }

    companion object {
        val DIFF = object : DiffUtil.ItemCallback<Hero>() {
            override fun areItemsTheSame(a: Hero, b: Hero) = a.name == b.name
            override fun areContentsTheSame(a: Hero, b: Hero) = a == b
        }
    }
}
```


#### Android App Fundamentals {p2} {#course-android-app-fundamentals}
> A complete mid-level Android curriculum: fragments, navigation, networking, Architecture Components, testing, local persistence and background work. After it you can build an app that fetches remote data, caches it locally and is covered by tests. (Intermediate level · 140 h.)
- Structure UI with Fragments and the Navigation component inside a single-activity app.
- Never block the main thread: use background threads or coroutines for I/O.
- ViewModel, LiveData and Flow separate UI from data and survive configuration changes.
- Room persists data; WorkManager runs deferrable background work.
- **Final project:** an app with a list/detail flow backed by a REST API and a Room database, with unit tests.
? Why does a ViewModel survive rotation while an Activity field does not?

##### Android App Development Basics {p2}
> A refresher of core platform pieces: app components, resources, ViewBinding and event handling that later modules build on. It also introduces the app's runtime and permissions model.
- The four components: Activity, Service, BroadcastReceiver, ContentProvider.
- Runtime permissions must be requested for dangerous permissions (camera, location) on API 23+.
- Use `ViewBinding` rather than `findViewById` or Kotlin synthetics.
- Logging with `Log.d(TAG, msg)` and Logcat filters speeds debugging.
- `minSdk` decides which APIs you can call without version checks.
```kotlin
private val requestPermission =
    registerForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
        if (granted) openCamera() else showRationale()
    }

fun onCameraClick() {
    if (ContextCompat.checkSelfPermission(this, Manifest.permission.CAMERA)
        == PackageManager.PERMISSION_GRANTED) {
        openCamera()
    } else {
        requestPermission.launch(Manifest.permission.CAMERA)
    }
}
```

##### Fragments in Practice {p2}
> A Fragment is a reusable portion of UI with its own lifecycle, hosted by an Activity. Fragments enable modular screens and adaptive layouts.
- A Fragment has two lifecycles: the Fragment itself and its view (`onCreateView` to `onDestroyView`).
- Null out ViewBinding in `onDestroyView` to avoid leaking the view.
- Use `FragmentContainerView` and `childFragmentManager` for nesting.
- Communicate via a shared ViewModel or the Fragment Result API, not direct references.
- Prefer `viewLifecycleOwner` when observing data in the view.
? Why must you use `viewLifecycleOwner` instead of `this` when observing LiveData?
```kotlin
class HomeFragment : Fragment(R.layout.fragment_home) {
    private var _binding: FragmentHomeBinding? = null
    private val binding get() = _binding!!

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        _binding = FragmentHomeBinding.bind(view)
        binding.title.text = "Home"
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null            // avoid leaking the view hierarchy
    }
}
```

##### Navigation Component Basics {p2}
> The Navigation component models in-app movement as a graph of destinations and actions. It handles the back stack, transitions and argument passing.
- Define destinations and actions in `nav_graph.xml`, hosted by `NavHostFragment`.
- Pass arguments type-safely with Safe Args or serializable routes.
- `NavController.navigate()` moves forward; `popBackStack()` and `popUpTo` control the back stack.
- Bottom navigation and drawers integrate via `setupWithNavController`.
- Deep links can be declared on destinations.
```kotlin
// Safe Args generates HomeFragmentDirections
val action = HomeFragmentDirections.actionHomeToDetail(userId = 42)
findNavController().navigate(action)

// Receiving fragment
class DetailFragment : Fragment(R.layout.fragment_detail) {
    private val args: DetailFragmentArgs by navArgs()

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        Log.d("Detail", "id = ${args.userId}")
    }
}
```

##### Background Threads and Networking Basics {p2}
> Network and disk calls must run off the main thread, otherwise the UI freezes and Android throws `NetworkOnMainThreadException`. Retrofit with JSON converters is the standard way to call REST APIs.
- The main thread draws UI; blocking it for more than a few ms drops frames and can cause an ANR.
- Threads, `Executor`s and coroutines are the options for background work; coroutines are preferred.
- Declare `INTERNET` permission in the manifest.
- Retrofit turns an interface into an HTTP client; add Gson or Moshi converters for JSON.
- Use `HttpLoggingInterceptor` in debug builds only to inspect traffic.
- Handle HTTP, IO and parsing errors explicitly.
```kotlin
interface ApiService {
    @GET("users/{id}")
    suspend fun getUser(@Path("id") id: Int): UserResponse
}

val retrofit = Retrofit.Builder()
    .baseUrl("https://api.example.com/")
    .addConverterFactory(GsonConverterFactory.create())
    .build()
val api = retrofit.create(ApiService::class.java)

viewModelScope.launch {
    try {
        val user = api.getUser(1)        // suspends off the main thread
    } catch (e: IOException) { /* network failure */ }
    catch (e: HttpException) { /* non-2xx status */ }
}
```

##### Android Architecture Components {p2}
> Architecture Components give lifecycle-aware building blocks: ViewModel, LiveData, and the repository pattern. They keep UI logic testable and resilient to configuration changes.
- `ViewModel` holds UI state across rotation and is cleared when the screen is finished.
- `LiveData` is lifecycle-aware and only notifies active observers; Flow/StateFlow is the modern alternative.
- Never hold an Activity or View reference in a ViewModel.
- A repository abstracts data sources (network, DB) from the ViewModel.
- Expose immutable state publicly and keep the mutable version private.
? What leaks if a ViewModel holds a reference to an Activity?
```kotlin
class UserViewModel(private val repo: UserRepository) : ViewModel() {
    private val _user = MutableLiveData<User>()
    val user: LiveData<User> = _user          // read-only to the UI

    private val _loading = MutableLiveData(false)
    val loading: LiveData<Boolean> = _loading

    fun load(id: Int) = viewModelScope.launch {
        _loading.value = true
        _user.value = repo.getUser(id)
        _loading.value = false
    }
}

// In the fragment
viewModel.user.observe(viewLifecycleOwner) { binding.name.text = it.name }
```

##### Navigation and API Case Study {p2}
> Combines the Navigation component with a REST API: a list screen loads remote data and a detail screen shows one item. It shows how arguments, ViewModels and network state fit together.
- Pass only an ID through navigation and refetch or read from the repository; avoid large objects.
- Model loading, success and error as one sealed UI state.
- Scope a ViewModel to the nav graph to share it between destinations.
- Show progress and an error with retry rather than a blank screen.
- Cancel in-flight requests when the user leaves (viewModelScope does this).
```kotlin
sealed interface UiState<out T> {
    data object Loading : UiState<Nothing>
    data class Success<T>(val data: T) : UiState<T>
    data class Error(val message: String) : UiState<Nothing>
}

class ListViewModel(private val api: ApiService) : ViewModel() {
    private val _state = MutableStateFlow<UiState<List<Item>>>(UiState.Loading)
    val state: StateFlow<UiState<List<Item>>> = _state

    fun load() = viewModelScope.launch {
        _state.value = try { UiState.Success(api.getItems()) }
                       catch (e: Exception) { UiState.Error(e.message ?: "Unknown") }
    }
}
```

##### Android Unit and UI Testing Basics {p2}
> Tests catch regressions early. Local unit tests run on the JVM, while instrumented tests run on a device or emulator and can drive the UI.
- Local tests (`src/test`) use JUnit and run fast; instrumented tests (`src/androidTest`) use AndroidX Test and Espresso.
- Mock dependencies with Mockito or MockK; prefer fakes for repositories.
- Test LiveData with `InstantTaskExecutorRule`; test coroutines with `runTest` and a test dispatcher.
- Espresso syntax: `onView(matcher).perform(action).check(assertion)`.
- Follow the test pyramid: many unit tests, fewer UI tests.
? Why does testing LiveData need `InstantTaskExecutorRule`?
```kotlin
@OptIn(ExperimentalCoroutinesApi::class)
class UserViewModelTest {
    @get:Rule val instantRule = InstantTaskExecutorRule()
    private val repo = mockk<UserRepository>()

    @Test
    fun `load exposes user`() = runTest {
        coEvery { repo.getUser(1) } returns User("Ana")
        val vm = UserViewModel(repo)
        vm.load(1)
        assertEquals("Ana", vm.user.value?.name)
    }
}

// Espresso
@Test fun clickShowsText() {
    onView(withId(R.id.button)).perform(click())
    onView(withId(R.id.title)).check(matches(withText("Clicked")))
}
```

##### Local Data Persistence {p2}
> Apps store data locally with SharedPreferences/DataStore for small settings and SQLite via Room for structured data. This enables offline use and caching.
- DataStore (Preferences or Proto) replaces SharedPreferences with a coroutine/Flow API.
- Room maps entities and DAOs onto SQLite with compile-time query checking.
- DAO methods returning `Flow` re-emit when the table changes.
- Bump the database version and provide a `Migration` when the schema changes.
- Run DB access off the main thread; Room enforces this.
```kotlin
@Entity(tableName = "note")
data class Note(@PrimaryKey(autoGenerate = true) val id: Int = 0, val text: String)

@Dao
interface NoteDao {
    @Query("SELECT * FROM note ORDER BY id DESC")
    fun observeAll(): Flow<List<Note>>

    @Insert suspend fun insert(note: Note)
}

@Database(entities = [Note::class], version = 1, exportSchema = true)
abstract class AppDb : RoomDatabase() { abstract fun noteDao(): NoteDao }

val db = Room.databaseBuilder(context, AppDb::class.java, "app.db").build()
```

##### Background Tasks and Scheduling {p2}
> Work that outlives the screen, such as sync or upload, needs a background mechanism. WorkManager is the recommended API for deferrable, guaranteed work.
- WorkManager persists work across app restarts and reboots and honours constraints (network, charging).
- `OneTimeWorkRequest` runs once; `PeriodicWorkRequest` has a minimum 15 minute interval.
- A `CoroutineWorker` does its work in `doWork()` and returns `Result.success/retry/failure`.
- Foreground services are for user-visible, ongoing tasks; exact alarms for time-critical ones.
- Chain workers and use unique work names to avoid duplicates.
? When would you choose a foreground service over WorkManager?
```kotlin
class SyncWorker(ctx: Context, params: WorkerParameters) : CoroutineWorker(ctx, params) {
    override suspend fun doWork(): Result = try {
        repository.sync()
        Result.success()
    } catch (e: IOException) {
        Result.retry()                   // exponential backoff by default
    }
}

val request = PeriodicWorkRequestBuilder<SyncWorker>(1, TimeUnit.HOURS)
    .setConstraints(Constraints.Builder()
        .setRequiredNetworkType(NetworkType.CONNECTED).build())
    .build()
WorkManager.getInstance(context)
    .enqueueUniquePeriodicWork("sync", ExistingPeriodicWorkPolicy.KEEP, request)
```


#### Intermediate Android App Development {p3} {#course-intermediate-android-app-development}
> Improves user experience and robustness with custom views, animation, localisation, services, media, location, advanced testing, advanced persistence and Firebase. After it you can build and test a polished, production-style app. (Advanced level · 150 h.)
- Custom views and animations make UIs distinctive but must stay performant (avoid allocations in `onDraw`).
- Localisation and accessibility widen the audience.
- Paging, Room and remote mediators handle large datasets offline-first.
- Instrumented, UI and integration tests need controlled dependencies.
- **Final project:** a Story App with authentication, maps, media upload, paging and automated tests.
? Why avoid allocating objects inside `onDraw`?

##### Advanced UI and Custom Views {p3}
> When stock widgets are not enough, you can extend `View` or compose existing ones into a custom component. Custom drawing uses `Canvas` and `Paint`.
- Override `onMeasure` for sizing and `onDraw` for drawing; call `invalidate()` to redraw.
- Declare custom attributes in `attrs.xml` and read them with `obtainStyledAttributes`.
- Use `@JvmOverloads constructor` so XML inflation works.
- Allocate `Paint` and `Path` once, not in `onDraw`.
- Handle touch with `onTouchEvent` and expose state for accessibility.
```kotlin
class CircleBadge @JvmOverloads constructor(
    context: Context, attrs: AttributeSet? = null, defStyle: Int = 0
) : View(context, attrs, defStyle) {

    private val paint = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = Color.RED }

    override fun onDraw(canvas: Canvas) {
        super.onDraw(canvas)
        val r = minOf(width, height) / 2f
        canvas.drawCircle(width / 2f, height / 2f, r, paint)
    }

    fun setBadgeColor(@ColorInt c: Int) { paint.color = c; invalidate() }
}
```

##### Android Animation {p3}
> Animation clarifies state changes and adds polish. Android offers property animation, view transitions, MotionLayout and shared-element transitions.
- Property animation (`ObjectAnimator`, `ValueAnimator`) changes real properties, unlike legacy view animation.
- `ViewPropertyAnimator` (`view.animate()`) is the concise API.
- `AnimatorSet` plays animations together or in sequence.
- Prefer animating `alpha`, `translation`, `scale` and `rotation`; they avoid re-layout.
- Respect the system "remove animations" setting.
```kotlin
val fade = ObjectAnimator.ofFloat(binding.logo, View.ALPHA, 0f, 1f).apply { duration = 400 }
val slide = ObjectAnimator.ofFloat(binding.logo, View.TRANSLATION_Y, 100f, 0f)
    .apply { duration = 400 }

AnimatorSet().apply {
    playTogether(fade, slide)
    start()
}

binding.button.animate()
    .scaleX(1.2f).scaleY(1.2f)
    .setDuration(150)
    .withEndAction { binding.button.scaleX = 1f; binding.button.scaleY = 1f }
    .start()
```

##### Localization and Accessibility {p3}
> Localisation adapts strings and formats to locales; accessibility makes the app usable with assistive tech. Both are mostly resource and attribute discipline.
- Put every user-visible string in `strings.xml` with translations in `values-<lang>/`.
- Use plurals for quantities and format args (`%1$s`) rather than concatenation.
- Support right-to-left layouts with `start`/`end` instead of `left`/`right`.
- Set `contentDescription` on meaningful images; mark decorative ones as not important.
- Touch targets should be at least 48dp; check contrast and TalkBack behaviour.
? Why use `marginStart` rather than `marginLeft`?
```xml
<resources>
    <string name="welcome">Welcome, %1$s!</string>
    <plurals name="items_count">
        <item quantity="one">%d item</item>
        <item quantity="other">%d items</item>
    </plurals>
</resources>

<resources>
    <string name="welcome">Selamat datang, %1$s!</string>
</resources>
```

##### Android Services {p3}
> A Service runs work without UI. Started, bound and foreground services serve different needs, and modern Android restricts background execution tightly.
- A started service runs until `stopSelf()`; a bound service lives while clients are bound.
- Foreground services must show a notification and declare a `foregroundServiceType` (Android 14).
- Services run on the main thread by default; offload work yourself.
- Background execution limits make WorkManager preferable for deferrable work.
- `JobIntentService` and `IntentService` are deprecated.
? Which restrictions apply to starting a foreground service from the background?
```kotlin
class DownloadService : Service() {
    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        val notification = NotificationCompat.Builder(this, "download")
            .setContentTitle("Downloading")
            .setSmallIcon(R.drawable.ic_download)
            .build()
        startForeground(1, notification)      // must be called promptly
        CoroutineScope(Dispatchers.IO).launch {
            // long-running work
            stopSelf(startId)
        }
        return START_NOT_STICKY
    }
    override fun onBind(intent: Intent?): IBinder? = null
}
```

##### Android Media {p3}
> Media covers capturing and playing audio, video and images. Media3 ExoPlayer handles playback, while CameraX simplifies capture.
- Media3 `ExoPlayer` supports adaptive streaming (HLS, DASH) and is lifecycle managed by you.
- Release the player in `onStop` (or `onDestroy`) to free codecs.
- CameraX offers `Preview`, `ImageCapture` and `ImageAnalysis` use cases bound to a lifecycle.
- Use the Photo Picker or `ActivityResultContracts.GetContent` instead of broad storage permissions.
- Compress images before upload and use `FileProvider` to share files.
```kotlin
private var player: ExoPlayer? = null

override fun onStart() {
    super.onStart()
    player = ExoPlayer.Builder(this).build().also {
        binding.playerView.player = it
        it.setMediaItem(MediaItem.fromUri("https://example.com/video.mp4"))
        it.prepare()
        it.playWhenReady = true
    }
}

override fun onStop() {
    super.onStop()
    player?.release()        // frees decoders
    player = null
}
```

##### Geo Location and Maps {p3}
> Location features combine the Fused Location Provider with Google Maps. They require runtime permissions and careful battery use.
- Request `ACCESS_COARSE_LOCATION` together with `ACCESS_FINE_LOCATION`; users may grant only approximate.
- `FusedLocationProviderClient` returns last known or continuous updates via `LocationRequest`.
- Stop updates when not needed to save battery.
- The Maps SDK needs an API key; keep it out of version control.
- Geocoder converts between addresses and coordinates but may block, so call it off the main thread.
? Why request location updates only while the screen is visible?
```kotlin
private val fused by lazy { LocationServices.getFusedLocationProviderClient(this) }

@SuppressLint("MissingPermission")   // permission checked before calling
private fun getLocation() {
    fused.lastLocation.addOnSuccessListener { loc ->
        loc?.let {
            val pos = LatLng(it.latitude, it.longitude)
            map.addMarker(MarkerOptions().position(pos).title("You"))
            map.animateCamera(CameraUpdateFactory.newLatLngZoom(pos, 15f))
        }
    }
}
```

##### Advanced Testing {p3}
> Beyond basics, reliable tests isolate dependencies and handle async code. This covers mocking networks, coroutine testing and UI testing with idling.
- Use `MockWebServer` to test Retrofit code against canned responses.
- Replace dispatchers with `StandardTestDispatcher`/`UnconfinedTestDispatcher` via a rule.
- Test Flows with Turbine or `first()`/`toList()`.
- Register `IdlingResource` so Espresso waits for async work.
- Test Paging via `AsyncPagingDataDiffer` and test DAOs with an in-memory Room DB.
```kotlin
class ApiTest {
    private val server = MockWebServer()
    private lateinit var api: ApiService

    @Before fun setup() {
        server.start()
        api = Retrofit.Builder().baseUrl(server.url("/"))
            .addConverterFactory(GsonConverterFactory.create()).build()
            .create(ApiService::class.java)
    }

    @Test fun parsesUser() = runTest {
        server.enqueue(MockResponse().setBody("""{"id":1,"name":"Ana"}"""))
        assertEquals("Ana", api.getUser(1).name)
    }

    @After fun tearDown() = server.shutdown()
}
```

##### Advanced Database and Paging {p3}
> Large datasets need Paging 3 and a RemoteMediator that combines network and Room as a single source of truth. Relations and migrations complete the picture.
- Paging 3 loads data in pages through a `PagingSource` and exposes `Flow<PagingData<T>>`.
- `RemoteMediator` fetches more from the network when the DB runs out and stores results in Room.
- Entity relations use `@Embedded` and `@Relation`; `@Transaction` makes multi-query reads consistent.
- Write migrations instead of `fallbackToDestructiveMigration` in production.
- Collect with `submitData` in the adapter; handle `loadState` for UI.
? What is the benefit of using the database as the single source of truth?
```kotlin
class StoryPagingSource(private val api: ApiService) : PagingSource<Int, Story>() {
    override suspend fun load(params: LoadParams<Int>): LoadResult<Int, Story> {
        val page = params.key ?: 1
        return try {
            val items = api.getStories(page, params.loadSize)
            LoadResult.Page(items, prevKey = if (page == 1) null else page - 1,
                nextKey = if (items.isEmpty()) null else page + 1)
        } catch (e: Exception) { LoadResult.Error(e) }
    }
    override fun getRefreshKey(state: PagingState<Int, Story>) =
        state.anchorPosition?.let { state.closestPageToPosition(it)?.prevKey?.plus(1) }
}

val flow = Pager(PagingConfig(pageSize = 10)) { StoryPagingSource(api) }.flow
    .cachedIn(viewModelScope)
```

##### Firebase for Android {p3}
> Firebase offers managed backend services: Authentication, Cloud Messaging, Firestore, Remote Config, Analytics and Crashlytics. Setup uses `google-services.json` and Gradle plugins.
- Add the Google Services plugin and Firebase BoM so library versions stay aligned.
- Firebase Auth supports email, phone and federated sign-in with listener-based state.
- Firestore security rules protect data; client code alone is not security.
- Remote Config changes values without an app release.
- Crashlytics and Analytics help find problems after release.
? Why must Firestore security rules be written even if the app hides the UI?
```kotlin
// Email sign-in with Firebase Auth
private val auth = Firebase.auth

fun login(email: String, password: String) {
    auth.signInWithEmailAndPassword(email, password)
        .addOnCompleteListener { task ->
            if (task.isSuccessful) {
                val uid = auth.currentUser?.uid
            } else {
                Log.w("Auth", "login failed", task.exception)
            }
        }
}

// Firestore write
Firebase.firestore.collection("notes").add(mapOf("text" to "hello"))
```


#### SOLID Programming Principles {p2}
> Shared course (Intermediate level · 15 h). It is mapped in full under the iOS Developer path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-solid-programming-principles

#### Becoming an Expert Android Developer {p3} {#course-becoming-an-expert-android-developer}
> Industry-grade Android skills: Clean Architecture, reactive programming, dependency injection, modularisation, CI, performance and security. After it you can structure and ship a large, maintainable, secure app. (Professional level · 90 h.)
- Layer the app (presentation, domain, data) so business rules do not depend on frameworks.
- Flow and coroutines model reactive streams; Hilt or Koin wire dependencies.
- Modularise by feature to speed builds and enforce boundaries.
- Automate builds and tests in CI and measure performance before optimising.
- **Final project:** a capstone Android app using Clean Architecture, DI, modularisation and a dynamic feature module.
? Which direction should dependencies point between presentation, domain and data layers?

##### Clean Architecture in Android {p3}
> Clean Architecture separates the app into layers with dependencies pointing inward to the domain. Use cases hold business rules and repositories are interfaces owned by the domain.
- The domain layer is pure Kotlin with no Android imports.
- The data layer implements repository interfaces and maps DTOs/entities to domain models.
- Use cases (interactors) give each business action a single entry point.
- Mappers prevent API and DB schemas from leaking into the UI.
- Framework details (Retrofit, Room) are replaceable behind interfaces.
? Why should the domain layer have no Android dependencies?
```kotlin
// domain
interface UserRepository { fun getUsers(): Flow<List<User>> }

class GetUsersUseCase(private val repo: UserRepository) {
    operator fun invoke(): Flow<List<User>> = repo.getUsers()
}

// data
class UserRepositoryImpl(private val api: ApiService, private val dao: UserDao) : UserRepository {
    override fun getUsers() = dao.observeAll().map { list -> list.map { it.toDomain() } }
}

// presentation
class UserViewModel(getUsers: GetUsersUseCase) : ViewModel() {
    val users = getUsers().stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())
}
```

##### Reactive Programming with Flow {p3}
> Reactive programming models data as streams that push changes to observers. In Kotlin that is Flow, StateFlow and SharedFlow; RxJava remains in legacy code.
- Cold `Flow` runs per collector; `StateFlow` is hot and holds the latest value.
- Operators: `map`, `filter`, `combine`, `flatMapLatest`, `debounce`, `catch`.
- Collect in the UI with `repeatOnLifecycle(STARTED)` to stop when invisible.
- `stateIn`/`shareIn` convert cold flows into hot ones with a sharing policy.
- Use `flowOn` to change the upstream dispatcher.
? Why `WhileSubscribed(5000)` rather than `Eagerly`?
```kotlin
class SearchViewModel(private val repo: Repo) : ViewModel() {
    private val query = MutableStateFlow("")

    val results: StateFlow<List<Item>> = query
        .debounce(300)                       // wait for typing to pause
        .distinctUntilChanged()
        .flatMapLatest { repo.search(it) }   // cancel the previous search
        .catch { emit(emptyList()) }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    fun onQuery(q: String) { query.value = q }
}

lifecycleScope.launch {
    repeatOnLifecycle(Lifecycle.State.STARTED) { vm.results.collect(adapter::submitList) }
}
```

##### Dependency Injection with Hilt and Koin {p3}
> Dependency injection supplies a class with its dependencies instead of having it create them. Hilt generates the wiring at compile time; Koin resolves it at runtime with a DSL.
- Hilt entry points: `@HiltAndroidApp`, `@AndroidEntryPoint`, `@HiltViewModel`.
- `@Module` + `@InstallIn(SingletonComponent::class)` with `@Provides`/`@Binds` define bindings.
- Scope annotations (`@Singleton`, `@ViewModelScoped`) control instance lifetime.
- Constructor injection is preferred; it makes testing with fakes simple.
- Koin avoids code generation but reports missing bindings at runtime.
```kotlin
@Module
@InstallIn(SingletonComponent::class)
object NetworkModule {
    @Provides @Singleton
    fun provideRetrofit(): Retrofit = Retrofit.Builder()
        .baseUrl("https://api.example.com/")
        .addConverterFactory(GsonConverterFactory.create()).build()

    @Provides @Singleton
    fun provideApi(retrofit: Retrofit): ApiService = retrofit.create(ApiService::class.java)
}

@HiltViewModel
class UserViewModel @Inject constructor(private val getUsers: GetUsersUseCase) : ViewModel()

@AndroidEntryPoint
class UserFragment : Fragment() { private val vm: UserViewModel by viewModels() }
```

##### Modularization {p3}
> Modularisation splits an app into Gradle modules by feature or layer. It speeds incremental builds, enforces boundaries and enables dynamic delivery.
- Types: `app`, feature modules, `core`/library modules and `domain`/`data` modules.
- Use `api` vs `implementation` to control what a module exposes transitively.
- Feature modules should not depend on each other; communicate through interfaces or navigation.
- Dynamic feature modules deliver code on demand via Play Feature Delivery (Split Install).
- Convention plugins or version catalogs keep build configuration consistent.
? Why prefer `implementation` over `api`?
```kotlin
// feature-favorite/build.gradle.kts
plugins {
    id("com.android.dynamic-feature")
    id("org.jetbrains.kotlin.android")
}
dependencies {
    implementation(project(":app"))
    implementation(project(":core"))
}

// Request the module at runtime
val manager = SplitInstallManagerFactory.create(context)
val request = SplitInstallRequest.newBuilder().addModule("favorite").build()
manager.startInstall(request)
    .addOnSuccessListener { startActivity(Intent(context, FavoriteActivity::class.java)) }
```

##### Continuous Integration for Android {p3}
> CI builds, lints and tests every change automatically so regressions are caught before merge. GitHub Actions is a common runner for Android projects.
- Run `./gradlew lint test assembleDebug` on every pull request.
- Cache Gradle and use the Gradle wrapper for reproducible builds.
- Instrumented tests need an emulator runner or a device farm.
- Never commit keystores or secrets; inject them as encrypted CI secrets.
- Static analysis (Detekt, ktlint) enforces style automatically.
```yaml
name: Android CI
on: [pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with: { distribution: temurin, java-version: 17 }
      - uses: gradle/actions/setup-gradle@v4
      - run: ./gradlew lint testDebugUnitTest assembleDebug
```

##### Android App Performance {p3}
> Performance work starts with measuring: startup, rendering, memory and battery. Profiling tools show where time and memory actually go.
- Use Android Studio Profiler, Perfetto and StrictMode to find main-thread work and leaks.
- Target 60 fps (16 ms) per frame; avoid overdraw and deep hierarchies.
- LeakCanary reports leaked Activities and Fragments in debug builds.
- Baseline Profiles and lazy initialisation improve startup.
- R8 shrinking and optimisation reduce APK size and improve speed.
? Why measure on a release-like build rather than debug?
```kotlin
// Enable StrictMode in debug builds to catch accidental main-thread I/O
if (BuildConfig.DEBUG) {
    StrictMode.setThreadPolicy(
        StrictMode.ThreadPolicy.Builder().detectAll().penaltyLog().build()
    )
    StrictMode.setVmPolicy(
        StrictMode.VmPolicy.Builder().detectLeakedClosableObjects().penaltyLog().build()
    )
}
```

##### Android App Security {p3}
> Mobile apps run on devices users and attackers control, so they must protect data at rest, in transit and in code. Android provides Keystore, encrypted storage and network security config.
- Store keys in the Android Keystore; never hardcode secrets in the APK.
- Use HTTPS only and consider certificate pinning for sensitive APIs.
- Encrypt sensitive local data (EncryptedSharedPreferences or SQLCipher) and avoid logging PII.
- Obfuscate with R8 and detect rooted devices only as a risk signal, not a guarantee.
- Export components only when needed (`android:exported`) and validate incoming intents.
? Why is a secret in `BuildConfig` still retrievable by an attacker?
```xml
<network-security-config>
    <base-config cleartextTrafficPermitted="false" />
    <domain-config>
        <domain includeSubdomains="true">api.example.com</domain>
        <pin-set expiration="2027-01-01">
            <pin digest="SHA-256">AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=</pin>
            <pin digest="SHA-256">BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB=</pin>
        </pin-set>
    </domain-config>
</network-security-config>
```

##### Useful Android Libraries {p3}
> Mature libraries replace boilerplate for images, paging, analytics and more. Choosing and wrapping them well avoids lock-in and bloat.
- Coil or Glide load and cache images; Coil is Kotlin- and coroutine-first.
- Timber gives tagged logging that can be disabled in release builds.
- LeakCanary, Chucker and Stetho aid debugging; include them as debug-only dependencies.
- Wrap third-party SDKs behind your own interface to ease replacement and testing.
- Check maintenance status, size and licence before adding a dependency.
```kotlin
// Coil: load an image with placeholder and crossfade
imageView.load("https://example.com/photo.jpg") {
    crossfade(true)
    placeholder(R.drawable.placeholder)
    error(R.drawable.error)
}

// Timber: log only in debug builds
if (BuildConfig.DEBUG) Timber.plant(Timber.DebugTree())
Timber.d("User %d loaded", userId)
```

### Multi-Platform App Developer {p1}
> Dart and Flutter from first widgets to state management, networking, storage and testing, then advanced UI, clean architecture, TDD and CI. 7 courses, about 356 hours of study.
| Step | Course | Level | Study time |
| --- | --- | --- | --- |
| 1 | Mobile App Development Fundamentals | Foundation | 16 h |
| 2 | Getting Started with Dart Programming | Foundation | 30 h |
| 3 | Flutter Apps for Beginners | Beginner | 40 h |
| 4 | Flutter App Fundamentals | Intermediate | 90 h |
| 5 | Intermediate Flutter App Development | Advanced | 80 h |
| 6 | SOLID Programming Principles | Intermediate | 15 h |
| 7 | Becoming an Expert Flutter Developer | Professional | 85 h |

#### Mobile App Development Fundamentals {p1}
> Shared course (Foundation level · 16 h). It is mapped in full under the iOS Developer path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-mobile-app-development-fundamentals

#### Getting Started with Dart Programming {p1} {#course-getting-started-with-dart-programming}
> Teaches the Dart language from variables to async code, the foundation for Flutter. Afterwards you can write typed, null-safe, object-oriented Dart programs on the command line. (Foundation level · 30 h.)
- Dart is statically typed with sound null safety; the compiler tracks which values can be null.
- Everything is an object, and `main()` is the entry point.
- Collections, higher-order functions and `Future` cover most day-to-day code.
- Follow Effective Dart conventions for naming, style and API design.
? Why does Dart need both a JIT and an AOT compiler?

##### Dart Introduction {p1}
> Dart is a client-optimized language from Google, used mainly with Flutter. It runs on the VM with JIT for fast development and compiles AOT to native code for release.
- JIT enables stateful hot reload in development.
- AOT produces fast native ARM/x64 code, and Dart can also compile to JavaScript or WebAssembly.
- Sound null safety and strong typing are the default since Dart 3.
- `dart` CLI tools: `run`, `compile`, `test`, `format`, `analyze`, `pub`.
? What does "sound" null safety guarantee at runtime?
```bash
dart --version
dart create hello_dart      # scaffold a console app
cd hello_dart
dart run                    # JIT run
dart compile exe bin/hello_dart.dart -o hello   # AOT native binary
```

##### First Dart Program {p1}
> A Dart program starts at the top-level `main` function. Packages are described by `pubspec.yaml`, and code lives in `bin/` and `lib/`.
- `main()` can take `List<String> args` for command-line arguments.
- `print` writes to stdout; string interpolation uses `$name` or `${expr}`.
- `import 'package:...'` and `import 'dart:io'` bring in libraries.
- Files in `lib/` are the public API of the package; `bin/` holds executables.
```dart
import 'dart:io';

void main(List<String> args) {
  stdout.write('Your name: ');
  final name = stdin.readLineSync() ?? 'stranger';
  print('Hello, $name! You passed ${args.length} args.');
}
```

##### Dart Fundamentals {p1}
> Variables, built-in types, operators and constants. Dart infers types but is still statically typed.
- `var` infers a type, `final` is assigned once at runtime, `const` is a compile-time constant.
- Built-in types: `int`, `double`, `num`, `String`, `bool`, plus `dynamic` (opts out of checks).
- `?` marks a nullable type; use `??`, `?.` and `!` carefully.
- `late` defers initialization; it throws if read before assignment.
- Multi-line strings use `'''` and raw strings use `r'...'`.
? When would you choose `const` over `final`?
```dart
void main() {
  const pi = 3.14159;            // compile-time constant
  final now = DateTime.now();    // runtime, assigned once
  String? nickname;              // nullable
  late final int score;          // assigned later, exactly once

  print(nickname ?? 'no nickname');
  print(nickname?.length);       // null, no exception
  score = 90;
  print('Score $score at ${now.year}, pi=$pi');
}
```

##### Control Flow {p1}
> Branching and looping constructs, including Dart 3 switch expressions and patterns.
- `if`/`else`, `for`, `for-in`, `while` and `do-while` behave as in C-style languages.
- Dart 3 `switch` supports patterns, guards (`when`) and exhaustiveness on sealed types.
- `break` and `continue` accept labels for nested loops.
- Collection `if` and `for` build lists declaratively.
```dart
String grade(int score) => switch (score) {
      >= 90 => 'A',
      >= 75 => 'B',
      >= 60 => 'C',
      _ => 'D',
    };

void main() {
  for (final s in [95, 80, 40]) {
    print('$s -> ${grade(s)}');
  }
}
```

##### Dart Collections {p1}
> Lists, sets and maps are the core collection types, all generic and with rich iterable methods.
- `List` is ordered and indexable, `Set` keeps unique items, `Map` stores key-value pairs.
- Spread `...` and `...?` merge collections; collection `if`/`for` add items conditionally.
- Use `map`, `where`, `fold`, `any`, `every`; they are lazy and return `Iterable`, so call `toList()`.
- `const` collections are immutable; `List.unmodifiable` makes a read-only view.
? Why does `list.map(...)` not do any work until you iterate it?
```dart
void main() {
  final nums = [1, 2, 3, 4, 5];
  final evens = nums.where((n) => n.isEven).toList();
  final total = nums.fold<int>(0, (sum, n) => sum + n);
  final extra = [...nums, if (total > 10) 99];
  final byParity = {for (final n in nums) n: n.isEven ? 'even' : 'odd'};
  print('$evens $total $extra $byParity');
}
```

##### Dart Object Oriented Programming {p1}
> Classes, constructors, inheritance, mixins and interfaces. Every class implicitly defines an interface.
- Constructors: default, named, `const`, factory and initializing formals (`this.x`).
- Privacy is per library via a leading underscore, not per class.
- `extends` for inheritance, `implements` for interfaces, `with` for mixins, `abstract` for partial classes.
- Dart 3 class modifiers: `sealed`, `final`, `base`, `interface`, `mixin class`.
- Getters/setters expose computed properties.
```dart
abstract class Shape {
  double get area;
}

class Circle extends Shape {
  Circle(this.radius);
  final double radius;
  @override
  double get area => 3.14159 * radius * radius;
}

mixin Logger {
  void log(String m) => print('[LOG] $m');
}

class Square extends Shape with Logger {
  Square(this.side);
  final double side;
  @override
  double get area { log('area of square'); return side * side; }
}
```

##### Functional Styles {p1}
> Functions are first-class values in Dart, enabling higher-order functions, closures and tear-offs.
- Parameters can be positional, optional positional `[]`, named `{}` and `required`.
- Arrow `=>` is shorthand for a single-expression body.
- Closures capture variables from their lexical scope.
- Tear-offs pass `print` or `obj.method` without wrapping in a lambda.
- Records and patterns return multiple values.
```dart
int Function(int) makeAdder(int n) => (x) => x + n; // closure

({String name, int age}) parse(String s) {
  final p = s.split(',');
  return (name: p[0], age: int.parse(p[1]));
}

void main() {
  final add5 = makeAdder(5);
  [1, 2, 3].map(add5).forEach(print); // tear-off of print
  final (:name, :age) = parse('Rina,25');
  print('$name is $age');
}
```

##### Dart Type System {p1}
> Dart has a sound static type system with inference, generics and null safety. Type promotion narrows types after checks.
- Generics: `List<T>`, bounded `T extends Comparable<T>`, generic methods.
- `is`, `is!` and `as` for runtime checks and casts; `is` promotes local variables.
- `Object`, `Object?`, `dynamic` and `Never` sit at different points of the hierarchy.
- Extension methods add members to existing types without subclassing.
- Typedefs alias function and complex types.
? What is the difference between `dynamic` and `Object?`
```dart
T maxOf<T extends Comparable<T>>(T a, T b) => a.compareTo(b) >= 0 ? a : b;

extension Shout on String {
  String shout() => '${toUpperCase()}!';
}

void describe(Object? v) {
  if (v is String) {
    print(v.length);   // promoted to String
  } else if (v is int && v > 10) {
    print('big int');
  }
}

void main() => print(maxOf(3, 7).toString().shout());
```

##### Dart Futures {p1}
> Asynchronous code uses `Future` and `Stream`, with `async`/`await` for readable flow. Dart is single-threaded per isolate with an event loop.
- A `Future<T>` completes with a value or error once; `await` pauses the function, not the isolate.
- Handle errors with `try/catch` around `await` or `.catchError`.
- `Future.wait` runs futures concurrently.
- `Stream<T>` delivers many events; consume it with `await for` or `listen`.
- CPU-heavy work belongs in another isolate (`Isolate.run`).
? Why doesn't `await` block the UI thread?
```dart
Future<String> fetchUser(int id) async {
  await Future.delayed(const Duration(milliseconds: 300));
  if (id < 0) throw ArgumentError('invalid id');
  return 'user-$id';
}

Future<void> main() async {
  try {
    final users = await Future.wait([fetchUser(1), fetchUser(2)]);
    print(users);
    await fetchUser(-1);
  } on ArgumentError catch (e) {
    print('failed: $e');
  }
}
```

##### Effective Dart {p1}
> The official style and design guide: how to name, format and structure Dart code so it is consistent and idiomatic.
- Types and extensions use `UpperCamelCase`; members, variables and files use `lowerCamelCase` / `snake_case`.
- Prefer `final`, `const` and expression bodies; avoid needless `new`, `this.` and `dynamic`.
- Run `dart format` and `dart analyze` with `package:lints` or `flutter_lints`.
- Document public APIs with `///` doc comments.
- Prefer collection literals and `isEmpty`/`isNotEmpty` over length checks.
```dart
/// Returns the initials of [fullName], e.g. "Ada Lovelace" -> "AL".
String initials(String fullName) {
  final parts = fullName.trim().split(RegExp(r'\s+'));
  if (parts.isEmpty || parts.first.isEmpty) return '';
  return parts.map((p) => p[0].toUpperCase()).join();
}
```


#### Flutter Apps for Beginners {p1} {#course-flutter-apps-for-beginners}
> Introduces Flutter, its widget tree and basic layouts. Afterwards you can build and ship a simple multi-screen app to mobile and web. (Beginner level · 40 h.)
- Everything in Flutter is a widget; UI is a tree of immutable widget descriptions.
- Layout is built by composing `Row`, `Column`, `Stack`, `Container` and friends.
- Hot reload keeps state; hot restart resets it.
- **Final project:** a simple tourism-style app with list/detail screens, deployed to mobile and web.
? What is the difference between a `StatelessWidget` and a `StatefulWidget`?

##### Flutter Introduction {p1}
> Flutter is Google's UI toolkit that draws its own pixels with Impeller/Skia, giving one codebase for mobile, web and desktop.
- Written in Dart; renders widgets itself instead of using native UI controls.
- Layers: framework (Dart), engine (C++), embedder (per platform).
- `flutter doctor` checks the toolchain; `flutter create` scaffolds a project.
- Debug mode uses JIT and hot reload; release mode uses AOT.
```bash
flutter doctor
flutter create tourism_app
cd tourism_app
flutter run -d chrome    # or an emulator id from `flutter devices`
```

##### Flutter Project Basics {p1}
> A tour of the project structure and the minimal app: `main.dart`, `pubspec.yaml` and the first widget tree.
- `runApp` inflates the root widget; `MaterialApp` provides theme, routes and navigator.
- `Scaffold` supplies app bar, body, FAB and drawer.
- `pubspec.yaml` lists dependencies and assets; run `flutter pub get` after edits.
- Use `const` constructors so Flutter can skip rebuilding unchanged subtrees.
```dart
import 'package:flutter/material.dart';

void main() => runApp(const MyApp());

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Tourism',
      theme: ThemeData(colorSchemeSeed: Colors.teal, useMaterial3: true),
      home: const Scaffold(body: Center(child: Text('Hello Flutter'))),
    );
  }
}
```

##### Widgets and Layout {p1}
> Widgets describe UI; layout widgets arrange children by passing constraints down and sizes up.
- "Constraints go down, sizes go up, parent sets position."
- `Row`/`Column` use `mainAxisAlignment` and `crossAxisAlignment`; `Expanded` shares leftover space.
- `ListView` scrolls; `Stack` plus `Positioned` overlaps children.
- `StatefulWidget` plus `setState` rebuilds after local state changes.
- Use `Image.asset` / `Image.network`; declare assets in `pubspec.yaml`.
? Why does a `ListView` inside a `Column` throw an unbounded height error?
```dart
class Counter extends StatefulWidget {
  const Counter({super.key});
  @override
  State<Counter> createState() => _CounterState();
}

class _CounterState extends State<Counter> {
  int _count = 0;

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        Text('Count: $_count', style: Theme.of(context).textTheme.headlineMedium),
        ElevatedButton(
          onPressed: () => setState(() => _count++), // schedules a rebuild
          child: const Text('Add'),
        ),
      ],
    );
  }
}
```

##### Flutter App Deployment {p1}
> Building release artifacts for Android, iOS and web, and preparing the app for stores.
- Android: signing keystore, `key.properties`, `flutter build appbundle`.
- iOS needs Xcode, a signing team and `flutter build ipa`.
- Web: `flutter build web` outputs static files in `build/web`, hostable anywhere.
- Set app name, icon and version via `pubspec.yaml` `version: 1.0.0+1`.
```bash
flutter build appbundle --release   # Play Store (.aab)
flutter build apk --split-per-abi   # smaller per-architecture APKs
flutter build web --release         # static site in build/web
```


#### Flutter App Fundamentals {p2} {#course-flutter-app-fundamentals}
> Covers the industry-standard building blocks of a Flutter app: state management, networking, local storage, testing, notifications and Firebase. (Intermediate level · 90 h.)
- Separate UI, state and data layers so each is testable.
- Use Provider for state, `http` for REST, SQLite and shared_preferences for persistence.
- Treat loading, success and error as explicit UI states.
- **Projects:** a restaurant app consuming a REST API, then an extended version with favorites, background reminders and notifications.
? Where should API calls live in a Provider-based app?

##### Flutter Fundamentals Review {p2}
> A refresher of the Flutter runtime model: widget, element and render trees, and how rebuilds work.
- Widgets are cheap immutable configs; elements hold state; render objects do layout and paint.
- `Key`s preserve state when widgets move in a list.
- `BuildContext` is a handle to a widget's position in the tree.
- `StatefulWidget` lifecycle: `initState`, `didChangeDependencies`, `build`, `dispose`.
```dart
class _ClockState extends State<Clock> {
  late final Timer _timer;
  DateTime _now = DateTime.now();

  @override
  void initState() {
    super.initState();
    _timer = Timer.periodic(const Duration(seconds: 1),
        (_) => setState(() => _now = DateTime.now()));
  }

  @override
  void dispose() {
    _timer.cancel(); // always release resources
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Text('$_now');
}
```

##### UI Design with Widgets {p2}
> Using Material 3 theming and responsive widgets to build polished, adaptive screens.
- `ThemeData` with `ColorScheme.fromSeed` centralizes colors and typography.
- `LayoutBuilder` and `MediaQuery` adapt UI to screen size.
- `GridView`, `ListView.builder` and `SingleChildScrollView` cover scrolling needs.
- `Card`, `ListTile`, `Chip` and `TextField` are common Material components.
- Extract widgets into small classes rather than helper methods for better rebuild behavior.
```dart
Widget build(BuildContext context) {
  return LayoutBuilder(builder: (context, c) {
    final cols = c.maxWidth > 600 ? 3 : 2;
    return GridView.builder(
      gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: cols, crossAxisSpacing: 8, mainAxisSpacing: 8),
      itemCount: items.length,
      itemBuilder: (_, i) => Card(child: Center(child: Text(items[i]))),
    );
  });
}
```

##### Flutter State Management with Provider {p2}
> State management decides where state lives and how widgets react. Provider with `ChangeNotifier` is the entry-level approach.
- Ephemeral state stays in `setState`; app state goes into a `ChangeNotifier`.
- `ChangeNotifierProvider` exposes it; `context.watch` rebuilds, `context.read` does not.
- Call `notifyListeners()` after mutating state.
- Model request state as an enum or sealed class: loading, hasData, error.
? When should you use `context.read` instead of `context.watch`?
```dart
class CounterModel extends ChangeNotifier {
  int _value = 0;
  int get value => _value;
  void inc() { _value++; notifyListeners(); }
}

// in main:
// runApp(ChangeNotifierProvider(create: (_) => CounterModel(), child: const MyApp()));

class CounterText extends StatelessWidget {
  const CounterText({super.key});
  @override
  Widget build(BuildContext context) {
    final value = context.watch<CounterModel>().value; // rebuilds on change
    return Text('$value');
  }
}
```

##### Flutter Networking {p2}
> Fetching JSON from REST APIs with the `http` package and mapping it into typed Dart models.
- `http.get(Uri.parse(url))` returns a `Response`; check `statusCode` before decoding.
- Parse with `jsonDecode` and model factories (`fromJson`).
- Throw on failure and surface error state to the UI.
- Use `FutureBuilder` or a provider to show loading, data and error states.
```dart
class Restaurant {
  final String id, name;
  Restaurant({required this.id, required this.name});
  factory Restaurant.fromJson(Map<String, dynamic> j) =>
      Restaurant(id: j['id'] as String, name: j['name'] as String);
}

Future<List<Restaurant>> fetchRestaurants() async {
  final res = await http.get(Uri.parse('https://restaurant-api.example.com/list'));
  if (res.statusCode != 200) throw Exception('HTTP ${res.statusCode}');
  final data = jsonDecode(res.body) as Map<String, dynamic>;
  return (data['restaurants'] as List)
      .map((e) => Restaurant.fromJson(e as Map<String, dynamic>))
      .toList();
}
```

##### Flutter Local Storage {p2}
> Persisting data on device with `shared_preferences` for small key-value settings and SQLite (`sqflite`) for structured data.
- `SharedPreferences` stores primitives and string lists; ideal for settings like theme.
- `sqflite` runs raw SQL; define a helper that opens the DB once and migrates via `onUpgrade`.
- Use parameter placeholders `?` to avoid SQL injection.
- All storage calls are async.
```dart
Future<Database> openDb() async => openDatabase(
      join(await getDatabasesPath(), 'app.db'),
      version: 1,
      onCreate: (db, v) => db.execute(
          'CREATE TABLE favorites(id TEXT PRIMARY KEY, name TEXT)'),
    );

Future<void> addFavorite(Database db, String id, String name) =>
    db.insert('favorites', {'id': id, 'name': name},
        conflictAlgorithm: ConflictAlgorithm.replace);

Future<List<Map<String, Object?>>> favorites(Database db) =>
    db.query('favorites');
```

##### Flutter Testing {p2}
> Flutter has three test levels: unit tests, widget tests and integration tests.
- Unit tests use `package:test`/`flutter_test` and mock dependencies with `mockito` or `mocktail`.
- Widget tests use `testWidgets`, `pumpWidget`, `find` and `expect`.
- Call `tester.pump()` to rebuild a frame and `pumpAndSettle()` to wait for animations.
- Integration tests run on a device via `integration_test`.
? What does `pumpAndSettle` do that `pump` doesn't?
```dart
void main() {
  testWidgets('counter increments', (tester) async {
    await tester.pumpWidget(const MaterialApp(home: Counter()));
    expect(find.text('Count: 0'), findsOneWidget);

    await tester.tap(find.text('Add'));
    await tester.pump(); // rebuild after setState

    expect(find.text('Count: 1'), findsOneWidget);
  });
}
```

##### Notifications and Scheduler {p2}
> Local notifications and background work let an app remind users even when it is closed.
- `flutter_local_notifications` shows notifications; Android 13+ needs the `POST_NOTIFICATIONS` runtime permission.
- Notification channels (Android) control importance and sound.
- `android_alarm_manager_plus` or `workmanager` schedule background tasks; background code runs in a separate isolate.
- Handle taps via the response callback to navigate to the relevant screen.
```dart
final plugin = FlutterLocalNotificationsPlugin();

Future<void> initNotifications() async {
  const settings = InitializationSettings(
    android: AndroidInitializationSettings('@mipmap/ic_launcher'),
  );
  await plugin.initialize(settings,
      onDidReceiveNotificationResponse: (r) => debugPrint('tapped: ${r.payload}'));
}

Future<void> showReminder() => plugin.show(
      0, 'Lunch time', 'Check today\'s recommended restaurant',
      const NotificationDetails(
        android: AndroidNotificationDetails('daily', 'Daily reminder',
            importance: Importance.high),
      ),
      payload: 'daily');
```

##### Firebase in Flutter {p2}
> Firebase adds analytics, crash reporting and remote config to Flutter apps via FlutterFire.
- Configure with `flutterfire configure`, which generates `firebase_options.dart`.
- Call `Firebase.initializeApp` before `runApp` after `WidgetsFlutterBinding.ensureInitialized()`.
- Crashlytics: forward `FlutterError.onError` and `PlatformDispatcher.instance.onError`.
- Analytics events use `FirebaseAnalytics.instance.logEvent`.
- Remote Config enables feature toggles without a release.
```dart
Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Firebase.initializeApp(options: DefaultFirebaseOptions.currentPlatform);

  FlutterError.onError = FirebaseCrashlytics.instance.recordFlutterFatalError;
  PlatformDispatcher.instance.onError = (error, stack) {
    FirebaseCrashlytics.instance.recordError(error, stack, fatal: true);
    return true;
  };
  runApp(const MyApp());
}
```


#### Intermediate Flutter App Development {p3} {#course-intermediate-flutter-app-development}
> Improves UX and platform reach with advanced navigation, media, localization, desktop, animation, code generation and maps. You can build a polished multi-platform app with variants. (Advanced level · 80 h.)
- Declarative routing with `go_router` handles deep links and web URLs.
- Localization, accessibility and flavors make an app production-ready.
- `build_runner` code generation removes boilerplate.
- **Projects:** a Story App built in two stages, using maps, paging and image upload.
? Why is declarative routing better for web and deep links?

##### Advanced Navigation {p3}
> Navigator 2.0 style declarative routing, deep links and path parameters, usually through `go_router`.
- Routes map URL paths to pages; `GoRouter` is the `routerConfig` of `MaterialApp.router`.
- Path params (`/story/:id`), query params and `extra` pass data.
- `redirect` guards routes, such as sending unauthenticated users to login.
- `context.go` replaces the stack; `context.push` adds to it.
```dart
final router = GoRouter(
  redirect: (context, state) =>
      !auth.isLoggedIn && state.matchedLocation != '/login' ? '/login' : null,
  routes: [
    GoRoute(path: '/', builder: (_, __) => const HomeScreen(), routes: [
      GoRoute(
        path: 'story/:id',
        builder: (_, s) => DetailScreen(id: s.pathParameters['id']!),
      ),
    ]),
    GoRoute(path: '/login', builder: (_, __) => const LoginScreen()),
  ],
);
// MaterialApp.router(routerConfig: router)
```

##### Media in Flutter {p3}
> Picking, capturing, displaying and uploading images and handling camera access.
- `image_picker` selects from gallery or camera and returns an `XFile`.
- Permissions are declared in the manifest and `Info.plist`.
- Compress or resize before upload to save bandwidth.
- Upload with `http.MultipartRequest`.
- Show with `Image.file`, `Image.memory` or `Image.network` with `cacheWidth`.
```dart
Future<void> pickAndUpload() async {
  final file = await ImagePicker().pickImage(
      source: ImageSource.gallery, maxWidth: 1080, imageQuality: 80);
  if (file == null) return;

  final req = http.MultipartRequest('POST', Uri.parse('https://example.com/stories'))
    ..fields['description'] = 'My story'
    ..files.add(await http.MultipartFile.fromPath('photo', file.path));
  final res = await req.send();
  debugPrint('status ${res.statusCode}');
}
```

##### Localization and Accessibility {p3}
> Make the app usable in several languages and by people with disabilities.
- `flutter_localizations` plus ARB files and `flutter gen-l10n` generate typed `AppLocalizations`.
- Set `supportedLocales` and `localizationsDelegates`; users can switch locale at runtime.
- Use `Semantics`, `semanticsLabel` and tooltips for screen readers.
- Keep tap targets at least 48x48 and test text scaling.
? Why are ARB files preferable to hardcoded strings?
```dart
// l10n/app_en.arb: { "hello": "Hello {name}", "@hello": {"placeholders": {"name": {}}} }
MaterialApp(
  localizationsDelegates: AppLocalizations.localizationsDelegates,
  supportedLocales: AppLocalizations.supportedLocales,
  home: Builder(
    builder: (context) => Semantics(
      label: 'Greeting',
      child: Text(AppLocalizations.of(context)!.hello('Rina')),
    ),
  ),
);
```

##### Flutter Desktop {p3}
> Flutter runs on Windows, macOS and Linux; desktop needs window sizing, mouse and keyboard handling.
- Enable platforms with `flutter config --enable-windows-desktop` or `flutter create --platforms`.
- Support hover (`MouseRegion`), shortcuts (`Shortcuts`/`Actions`) and resizable layouts.
- Use adaptive widgets and breakpoints instead of platform checks.
- Package `window_manager` controls window size and title.
- Check platform via `defaultTargetPlatform` or `Platform.isWindows` (not on web).
```dart
Widget build(BuildContext context) {
  return Shortcuts(
    shortcuts: {
      LogicalKeySet(LogicalKeyboardKey.control, LogicalKeyboardKey.keyS):
          const SaveIntent(),
    },
    child: Actions(
      actions: {SaveIntent: CallbackAction<SaveIntent>(onInvoke: (_) => save())},
      child: const Focus(autofocus: true, child: EditorView()),
    ),
  );
}
class SaveIntent extends Intent { const SaveIntent(); }
```

##### Advanced Widgets and Animation {p3}
> Custom painting, slivers and animations for richer UI.
- Implicit animations (`AnimatedContainer`, `AnimatedOpacity`, `TweenAnimationBuilder`) need only a target value.
- Explicit animations use `AnimationController` with a `TickerProvider` and must be disposed.
- `CustomScrollView` with slivers builds collapsing app bars.
- `CustomPainter` draws on a `Canvas`.
- `Hero` animates shared elements between routes.
? When do you pick an explicit animation over an implicit one?
```dart
class _PulseState extends State<Pulse> with SingleTickerProviderStateMixin {
  late final controller = AnimationController(
      vsync: this, duration: const Duration(seconds: 1))..repeat(reverse: true);

  @override
  Widget build(BuildContext context) => ScaleTransition(
        scale: Tween(begin: 0.9, end: 1.1).animate(
            CurvedAnimation(parent: controller, curve: Curves.easeInOut)),
        child: const FlutterLogo(size: 80),
      );

  @override
  void dispose() { controller.dispose(); super.dispose(); }
}
```

##### Code Generation in Flutter {p3}
> `build_runner` generates boilerplate such as JSON serialization and immutable models at build time.
- `json_serializable` creates `fromJson`/`toJson`; annotate with `@JsonSerializable()`.
- `freezed` adds immutability, `copyWith`, equality and unions.
- Generated files use `part 'x.g.dart';` and are produced by `dart run build_runner build`.
- Use `watch` during development and `--delete-conflicting-outputs` to resolve conflicts.
```dart
import 'package:json_annotation/json_annotation.dart';
part 'story.g.dart';

@JsonSerializable()
class Story {
  final String id;
  @JsonKey(name: 'photoUrl')
  final String photo;
  Story(this.id, this.photo);

  factory Story.fromJson(Map<String, dynamic> json) => _$StoryFromJson(json);
  Map<String, dynamic> toJson() => _$StoryToJson(this);
}
// dart run build_runner build --delete-conflicting-outputs
```

##### Maps and Location {p3}
> Showing maps with `google_maps_flutter`, reading device location and converting coordinates to addresses.
- Add the API key in the Android manifest and iOS `AppDelegate`.
- `GoogleMap` takes `initialCameraPosition` and a set of `Marker`s.
- `geolocator` returns the position after checking service and permission status.
- `geocoding` converts between coordinates and addresses.
- Request the least permission needed and handle denial.
```dart
Future<Position> currentPosition() async {
  if (!await Geolocator.isLocationServiceEnabled()) {
    throw Exception('Location services disabled');
  }
  var perm = await Geolocator.checkPermission();
  if (perm == LocationPermission.denied) {
    perm = await Geolocator.requestPermission();
  }
  if (perm == LocationPermission.deniedForever || perm == LocationPermission.denied) {
    throw Exception('Location permission denied');
  }
  return Geolocator.getCurrentPosition();
}
```

##### Build Variants and Flavors {p3}
> Flavors build several versions of one app (free/paid, dev/prod) with different config, ids and assets.
- Define Android `productFlavors` and iOS schemes; select with `--flavor`.
- Pick the entry point with `-t lib/main_dev.dart` or pass `--dart-define=KEY=value`.
- `String.fromEnvironment` reads dart-define values at compile time.
- Never commit secrets; supply them via CI.
? Why are `--dart-define` values not secure for API secrets?
```bash
flutter run --flavor free -t lib/main_free.dart \
  --dart-define=API_URL=https://dev.example.com
flutter build appbundle --flavor paid -t lib/main_paid.dart
```


#### SOLID Programming Principles {p2}
> Shared course (Intermediate level · 15 h). It is mapped in full under the iOS Developer path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-solid-programming-principles

#### Becoming an Expert Flutter Developer {p3} {#course-becoming-an-expert-flutter-developer}
> Teaches how to build scalable, maintainable Flutter apps with Clean Architecture, TDD, modularization, CI, reactive programming, performance and security. (Professional level · 85 h.)
- Dependencies point inward: presentation depends on domain, data implements domain.
- Write the test first, then the minimum code, then refactor.
- Split code into packages to speed builds and enforce boundaries.
- Automate analyze, test and build in CI.
- **Projects:** a movie catalog app, first partially built, then finished with modularization, BLoC, CI and security hardening.
? What problem does the domain layer solve?

##### Clean Architecture in Flutter {p3}
> Organizes code into presentation, domain and data layers, so business rules do not depend on frameworks.
- Domain: entities, repository interfaces and use cases, pure Dart.
- Data: repository implementations, remote and local data sources, DTO models.
- Presentation: widgets and state managers calling use cases.
- Use dependency injection with `get_it` to wire implementations.
- Mappers convert DTOs to entities.
```dart
abstract class MovieRepository {
  Future<Either<Failure, List<Movie>>> getNowPlaying();
}

class GetNowPlaying {
  final MovieRepository repository;
  GetNowPlaying(this.repository);
  Future<Either<Failure, List<Movie>>> execute() => repository.getNowPlaying();
}

final locator = GetIt.instance;
void init() {
  locator.registerLazySingleton<MovieRepository>(
      () => MovieRepositoryImpl(remote: locator(), local: locator()));
  locator.registerLazySingleton(() => GetNowPlaying(locator()));
}
```

##### Test-Driven Development in Flutter {p3}
> TDD cycles red, green, refactor. With clean layers, each part can be tested in isolation using mocks.
- Write a failing test, make it pass minimally, then refactor.
- Mock repositories and data sources with `mockito` (`@GenerateMocks`) or `mocktail`.
- Test BLoCs with `bloc_test`, and stub with `when(...).thenAnswer`.
- Verify interactions with `verify` and measure with `flutter test --coverage`.
? Why write the test before the implementation?
```dart
void main() {
  late MockMovieRepository repo;
  late GetNowPlaying usecase;

  setUp(() {
    repo = MockMovieRepository();
    usecase = GetNowPlaying(repo);
  });

  test('returns movies from repository', () async {
    when(repo.getNowPlaying()).thenAnswer((_) async => Right(testMovies));
    final result = await usecase.execute();
    expect(result, Right(testMovies));
    verify(repo.getNowPlaying());
  });
}
```

##### Advanced UI {p3}
> Building rich, reusable UI: custom widgets, slivers, themes and responsive layouts.
- Compose small `const` widgets and pass callbacks upward.
- Use `CustomScrollView` with `SliverAppBar` and `SliverList`.
- Cache network images with `cached_network_image`.
- Shimmer or skeleton placeholders improve perceived performance.
- Centralize design tokens in `ThemeExtension`.
```dart
CustomScrollView(
  slivers: [
    const SliverAppBar(
      pinned: true, expandedHeight: 200,
      flexibleSpace: FlexibleSpaceBar(title: Text('Movies')),
    ),
    SliverList.builder(
      itemCount: movies.length,
      itemBuilder: (_, i) => ListTile(title: Text(movies[i].title)),
    ),
  ],
)
```

##### Modularization in Flutter {p3}
> Splitting an app into local packages (core, features, shared) to enforce boundaries and enable parallel work and faster builds.
- Each module has its own `pubspec.yaml` and depends via `path:`.
- Feature modules depend on core, not on each other.
- Expose a small public API through one barrel file in `lib/`.
- Tools like Melos manage multi-package workspaces.
- Dynamic feature delivery is possible via Android deferred components.
? Why should feature modules not depend on each other?
```yaml
# movie/pubspec.yaml
name: movie
dependencies:
  flutter:
    sdk: flutter
  core:
    path: ../core
  flutter_bloc: ^8.1.0
dev_dependencies:
  flutter_test:
    sdk: flutter
```

##### Reactive Programming and BLoC {p3}
> Reactive programming models data as streams. BLoC maps events to states via streams.
- `Stream` broadcasts events; `StreamController` creates them.
- `Bloc<Event, State>` handles events with `on<E>`; `Cubit` exposes methods only.
- `BlocBuilder`, `BlocListener` and `BlocProvider` connect UI.
- `rxdart` adds `debounceTime`, `switchMap` and more, ideal for search-as-you-type.
- Emit immutable states and use `Equatable` for comparisons.
```dart
sealed class SearchEvent {}
class QueryChanged extends SearchEvent {
  final String query;
  QueryChanged(this.query);
}

class SearchBloc extends Bloc<SearchEvent, List<Movie>> {
  SearchBloc(SearchMovies useCase) : super(const []) {
    on<QueryChanged>(
      (e, emit) async => emit(await useCase.execute(e.query)),
      transformer: (events, mapper) =>
          events.debounceTime(const Duration(milliseconds: 500)).switchMap(mapper),
    );
  }
}
```

##### Continuous Integration for Flutter {p3}
> CI runs formatting, analysis, tests and builds on every push, catching regressions early.
- Pipeline: checkout, set up Flutter, `pub get`, `format --set-exit-if-changed`, `analyze`, `test --coverage`, build.
- Cache the pub cache and pin the Flutter version.
- Upload coverage and artifacts; gate merges on green status.
- Use GitHub Actions with `subosito/flutter-action`.
```yaml
name: ci
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: subosito/flutter-action@v2
        with:
          channel: stable
          cache: true
      - run: flutter pub get
      - run: dart format --set-exit-if-changed .
      - run: flutter analyze
      - run: flutter test --coverage
```

##### Flutter Performance {p3}
> Keeping 60/120 fps means finishing build, layout and paint in about 16 ms per frame.
- Profile in profile mode with DevTools (timeline, rebuild counts, memory).
- Use `const` constructors, small widgets and `ListView.builder` for long lists.
- Avoid heavy work in `build`; move it to isolates via `compute` or `Isolate.run`.
- Avoid `Opacity`/`saveLayer` abuse; prefer `RepaintBoundary` where repaint is localized.
- Resize images with `cacheWidth` and dispose controllers and subscriptions.
? Why can calling `setState` high in the tree hurt performance?
```dart
Future<List<Movie>> parseMovies(String body) =>
    Isolate.run(() {
      final list = jsonDecode(body) as List;
      return list.map((e) => Movie.fromJson(e as Map<String, dynamic>)).toList();
    }); // heavy JSON parsing off the UI isolate
```

##### Flutter Security {p3}
> Protect data at rest, in transit and in the shipped binary.
- Store tokens in `flutter_secure_storage` (Keychain/Keystore), not `shared_preferences`.
- Enforce HTTPS and use certificate pinning to resist MITM.
- Obfuscate release builds: `--obfuscate --split-debug-info`.
- Do not embed secrets in the app; assume anything shipped can be extracted.
- Detect rooted or jailbroken devices when the threat model needs it.
? What does certificate pinning protect against?
```dart
const storage = FlutterSecureStorage();

Future<void> saveToken(String token) =>
    storage.write(key: 'access_token', value: token);

Future<String?> readToken() => storage.read(key: 'access_token');

// flutter build apk --obfuscate --split-debug-info=build/symbols
```

##### Post-Development {p3}
> What happens after the first release: monitoring, updates and maintenance.
- Crash reporting (Crashlytics or Sentry) and analytics show real-world issues.
- Staged rollouts and Remote Config reduce release risk.
- Semantic versioning with build numbers; maintain changelogs.
- Keep dependencies updated with `flutter pub outdated` and `pub upgrade`.
- Plan for forced update prompts on breaking API changes.
```bash
flutter pub outdated            # show newer dependency versions
flutter pub upgrade --major-versions
flutter analyze && flutter test
```
