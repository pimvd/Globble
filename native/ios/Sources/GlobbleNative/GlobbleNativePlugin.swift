import Capacitor
import Foundation
import StoreKit
import UIKit

/// De brug tussen het spel (JavaScript) en iOS. Het spel roept deze methodes aan
/// met `Capacitor.nativePromise('GlobbleNative', ...)`, zie `www/app.js`.
@objc(GlobbleNativePlugin)
public class GlobbleNativePlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "GlobbleNativePlugin"
    public let jsName = "GlobbleNative"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "laad", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "bewaar", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "startReclame", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "beloning", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "privacyKeuze", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "producten", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "koop", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "openstaand", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "afronden", returnType: CAPPluginReturnPromise)
    ]

    private static let opslag = "globble.voortgang"
    private var updates: Task<Void, Never>?

    override public func load() {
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

    deinit { updates?.cancel() }

    // MARK: Voortgang

    @objc func laad(_ call: CAPPluginCall) {
        call.resolve(["json": UserDefaults.standard.string(forKey: Self.opslag) ?? ""])
    }

    @objc func bewaar(_ call: CAPPluginCall) {
        guard let json = call.getString("json") else { return call.reject("json ontbreekt") }
        UserDefaults.standard.set(json, forKey: Self.opslag)
        call.resolve()
    }

    // MARK: Reclame

    @objc func startReclame(_ call: CAPPluginCall) {
        Task { @MainActor in
            await Reclame.shared.start(vanaf: self.bridge?.viewController)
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
            call.resolve(["producten": lijst.map { ["id": $0.id, "prijs": $0.displayPrice] }])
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
