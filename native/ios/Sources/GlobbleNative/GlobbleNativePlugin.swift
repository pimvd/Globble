import Capacitor
import Foundation
import StoreKit
import UIKit
import WebKit

/// De brug tussen het spel (JavaScript) en iOS. Het spel roept deze methodes aan
/// met `Capacitor.nativePromise('GlobbleNative', ...)`, zie `www/app.js`.
@objc(GlobbleNativePlugin)
public class GlobbleNativePlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "GlobbleNativePlugin"
    public let jsName = "GlobbleNative"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "laad", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "bewaar", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "cloudLaad", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "cloudBewaar", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "beoordeel", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "geluidInfo", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "startReclame", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "beloning", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "privacyKeuze", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "producten", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "koop", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "bezit", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "herstel", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "openstaand", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "afronden", returnType: CAPPluginReturnPromise)
    ]

    private static let opslag = "globble.voortgang"
    private static let cloudSleutel = "voortgang"
    private var updates: Task<Void, Never>?
    private var cloudWachter: NSObjectProtocol?

    override public func load() {
        Task { @MainActor in Geluid.begin() }

        // Een ander toestel heeft iets in iCloud gezet: het spel voegt het samen.
        cloudWachter = NotificationCenter.default.addObserver(
            forName: NSUbiquitousKeyValueStore.didChangeExternallyNotification,
            object: NSUbiquitousKeyValueStore.default,
            queue: .main
        ) { [weak self] _ in
            self?.bridge?.triggerWindowJSEvent(eventName: "globbleCloud")
        }
        NSUbiquitousKeyValueStore.default.synchronize()

        #if DEBUG
        // Alleen voor de bouwtest: voert na het opstarten een stukje spel uit in de simulator.
        if let demo = ProcessInfo.processInfo.environment["GLOBBLE_DEMO"] {
            DispatchQueue.main.asyncAfter(deadline: .now() + 15) { [weak self] in
                // Het antwoord komt in Documents/demo.txt, waar de bouwtest het uitleest.
                self?.bridge?.webView?.callAsyncJavaScript(demo, arguments: [:], in: nil, in: .page) { resultaat in
                    let tekst: String
                    switch resultaat {
                    case .success(let waarde): tekst = String(describing: waarde)
                    case .failure(let fout): tekst = "FOUT \(fout)"
                    }
                    let map = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
                    try? tekst.write(to: map.appendingPathComponent("demo.txt"), atomically: true, encoding: .utf8)
                }
            }
        }
        #endif

        // Aankopen die later binnenkomen (Vraag om te kopen, afgebroken aankoop): het spel haalt ze
        // op via `openstaand`. Niet hier afronden, anders kunnen betaalde munten verloren gaan.
        updates = Task { [weak self] in
            for await _ in Transaction.updates {
                await MainActor.run {
                    self?.bridge?.triggerWindowJSEvent(eventName: "globbleAankoop")
                }
            }
        }
    }

    deinit {
        updates?.cancel()
        if let cloudWachter { NotificationCenter.default.removeObserver(cloudWachter) }
    }

    // MARK: Voortgang

    @objc func laad(_ call: CAPPluginCall) {
        let json = UserDefaults.standard.string(forKey: Self.opslag) ?? ""
        DispatchQueue.main.async {
            var antwoord = ["json": json]
            // Eigen kasboek per toestel, ook als de gegevens uit een reservekopie van een ander toestel komen.
            if let toestel = UIDevice.current.identifierForVendor?.uuidString { antwoord["toestel"] = toestel }
            call.resolve(antwoord)
        }
    }

    @objc func bewaar(_ call: CAPPluginCall) {
        guard let json = call.getString("json") else { return call.reject("json ontbreekt") }
        UserDefaults.standard.set(json, forKey: Self.opslag)
        call.resolve()
    }

    // MARK: iCloud (zonder iCloud blijft dit gewoon leeg)

    @objc func cloudLaad(_ call: CAPPluginCall) {
        call.resolve(["json": NSUbiquitousKeyValueStore.default.string(forKey: Self.cloudSleutel) ?? ""])
    }

    @objc func cloudBewaar(_ call: CAPPluginCall) {
        guard let json = call.getString("json") else { return call.reject("json ontbreekt") }
        NSUbiquitousKeyValueStore.default.set(json, forKey: Self.cloudSleutel)
        NSUbiquitousKeyValueStore.default.synchronize()
        call.resolve()
    }

    /// Apple bepaalt zelf of en hoe vaak de vraag om een beoordeling verschijnt.
    @objc func beoordeel(_ call: CAPPluginCall) {
        Task { @MainActor in
            if let scene = self.bridge?.viewController?.view.window?.windowScene {
                AppStore.requestReview(in: scene)
            }
            call.resolve()
        }
    }

    // MARK: Geluid

    /// Zet de geluidssessie opnieuw aan en vertelt hoe hard en waarheen het geluid gaat.
    @objc func geluidInfo(_ call: CAPPluginCall) {
        Task { @MainActor in
            Geluid.zetAan()
            call.resolve(Geluid.info)
        }
    }

    // MARK: Reclame

    @objc func startReclame(_ call: CAPPluginCall) {
        Task { @MainActor in
            // Wie zonder reclame speelt, krijgt geen toestemmingsvraag en er wordt niets bij Google opgehaald.
            if call.getBool("laden") ?? true {
                await Reclame.shared.start(vanaf: self.bridge?.viewController)
            }
            call.resolve(["test": Reclame.shared.isTest, "privacyKnop": Reclame.shared.privacyKnopNodig])
        }
    }

    @objc func beloning(_ call: CAPPluginCall) {
        Task { @MainActor in
            do {
                let verdiend = try await Reclame.shared.toon(vanaf: self.bridge?.viewController)
                call.resolve(["verdiend": verdiend])
            } catch {
                call.reject("Geen filmpje beschikbaar", nil, error)
            }
        }
    }

    @objc func privacyKeuze(_ call: CAPPluginCall) {
        Task { @MainActor in
            do {
                try await Reclame.shared.privacyKeuze(vanaf: self.bridge?.viewController)
                call.resolve()
            } catch {
                call.reject("Privacykeuze niet beschikbaar", nil, error)
            }
        }
    }

    // MARK: Aankopen

    @objc func producten(_ call: CAPPluginCall) {
        let ids = call.getArray("ids", String.self) ?? []
        Task {
            guard AppStore.canMakePayments, let lijst = try? await Product.products(for: ids) else {
                return call.resolve(["producten": []])
            }
            call.resolve(["producten": lijst.map { ["id": $0.id, "prijs": $0.displayPrice, "bedrag": NSDecimalNumber(decimal: $0.price).doubleValue] }])
        }
    }

    @objc func koop(_ call: CAPPluginCall) {
        guard let id = call.getString("id") else { return call.reject("id ontbreekt") }
        Task { @MainActor in
            do {
                guard let product = try await Product.products(for: [id]).first else {
                    return call.reject("Product niet gevonden")
                }
                switch try await product.purchase() {
                case .success(.verified(let transactie)):
                    call.resolve(["status": "gekocht", "transactie": String(transactie.id), "product": transactie.productID])
                case .success(.unverified):
                    call.reject("Aankoop niet geverifieerd")
                case .pending:
                    call.resolve(["status": "wacht"])
                case .userCancelled:
                    call.resolve(["status": "geannuleerd"])
                @unknown default:
                    call.resolve(["status": "geannuleerd"])
                }
            } catch {
                call.reject("Aankoop mislukt", nil, error)
            }
        }
    }

    /// Blijvende aankopen van dit Apple-account. Werkt ook offline; een terugbetaalde aankoop telt niet meer mee.
    private static func bezitters() async -> [String] {
        var ids: [String] = []
        for await resultaat in Transaction.currentEntitlements {
            if case .verified(let transactie) = resultaat, transactie.revocationDate == nil {
                ids.append(transactie.productID)
            }
        }
        return ids
    }

    @objc func bezit(_ call: CAPPluginCall) {
        Task { call.resolve(["ids": await Self.bezitters()]) }
    }

    @objc func herstel(_ call: CAPPluginCall) {
        Task {
            do {
                try await AppStore.sync()
                call.resolve(["ids": await Self.bezitters()])
            } catch {
                call.reject("Herstellen mislukt", nil, error)
            }
        }
    }

    /// Betaalde aankopen die het spel nog niet heeft afgerond.
    @objc func openstaand(_ call: CAPPluginCall) {
        Task {
            var lijst: [[String: String]] = []
            for await resultaat in Transaction.unfinished {
                if case .verified(let transactie) = resultaat, transactie.revocationDate == nil {
                    lijst.append(["transactie": String(transactie.id), "product": transactie.productID])
                }
            }
            call.resolve(["aankopen": lijst])
        }
    }

    /// Pas aanroepen nadat de munten zijn bijgeschreven en bewaard.
    @objc func afronden(_ call: CAPPluginCall) {
        guard let id = call.getString("transactie") else { return call.reject("transactie ontbreekt") }
        Task {
            for await resultaat in Transaction.unfinished {
                if case .verified(let transactie) = resultaat, String(transactie.id) == id {
                    await transactie.finish()
                }
            }
            call.resolve()
        }
    }
}
