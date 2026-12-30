import Foundation
import GoogleMobileAds
import UIKit
import UserMessagingPlatform

/// Vrijwillige beloningsfilmpjes van Google AdMob.
///
/// De ID's staan in Info.plist: `GADApplicationIdentifier` en `GlobbleRewardedAdUnit`.
/// Debug-builds en releases met `test_ads` tonen alleen testadvertenties.
@MainActor
final class Reclame: NSObject, FullScreenContentDelegate {
    static let shared = Reclame()

    enum Fout: Error { case nietBeschikbaar, bezig }

    private static let testApp = "ca-app-pub-3940256099942544~1458002511"
    private let appID = Bundle.main.object(forInfoDictionaryKey: "GADApplicationIdentifier") as? String ?? ""
    #if DEBUG
    // Tijdens het ontwikkelen nooit echte advertenties: eigen vertoningen en tikken zijn tegen de regels van AdMob.
    private let blok = "ca-app-pub-3940256099942544/1712485313"
    #else
    private let blok = Bundle.main.object(forInfoDictionaryKey: "GlobbleRewardedAdUnit") as? String ?? ""
    #endif

    private var klaarVoorReclame = false
    private var filmpje: RewardedAd?
    private var geladenOp = Date.distantPast
    private var verdiend = false
    private var laadt = false
    private var wachter: CheckedContinuation<Bool, Error>?

    var isTest: Bool {
        #if DEBUG
        return true
        #else
        return appID == Self.testApp
        #endif
    }

    var privacyKnopNodig: Bool {
        ConsentInformation.shared.privacyOptionsRequirementStatus == .required
    }

    /// Vraagt waar nodig toestemming (Europa) en laadt daarna alvast een filmpje.
    func start(vanaf scherm: UIViewController?) async {
        // Bij de test-ID's bestaat er geen toestemmingsbericht in AdMob.
        if !isTest {
            do {
                try await ConsentInformation.shared.requestConsentInfoUpdate(with: RequestParameters())
                try await ConsentForm.loadAndPresentIfRequired(from: scherm)
            } catch {
                CAPLogFout("Toestemming: \(error.localizedDescription)")
            }
            guard ConsentInformation.shared.canRequestAds else { return }
        }
        await zetAan()
        try? await laad()
    }

    private func zetAan() async {
        guard !klaarVoorReclame else { return }
        // Alleen advertenties die geschikt zijn voor alle leeftijden.
        MobileAds.shared.requestConfiguration.maxAdContentRating = .general
        _ = await MobileAds.shared.start()
        klaarVoorReclame = true
    }

    private func laad() async throws {
        guard !laadt else { return }
        laadt = true
        defer { laadt = false }
        let verzoek = Request()
        // Altijd niet-gepersonaliseerd: de app volgt niemand en vraagt dus ook geen trackingtoestemming.
        let extra = Extras()
        extra.additionalParameters = ["npa": "1"]
        verzoek.register(extra)
        let nieuw = try await RewardedAd.load(with: blok, request: verzoek)
        nieuw.fullScreenContentDelegate = self
        filmpje = nieuw
        geladenOp = Date()
    }

    /// Toont een filmpje. Geeft pas antwoord als het dicht is; `true` als het helemaal bekeken is.
    func toon(vanaf scherm: UIViewController?) async throws -> Bool {
        guard wachter == nil else { throw Fout.bezig }
        if !klaarVoorReclame {
            guard isTest || ConsentInformation.shared.canRequestAds else { throw Fout.nietBeschikbaar }
            await zetAan()
        }
        // Een geladen filmpje is een uur geldig.
        if Date().timeIntervalSince(geladenOp) > 3300 { filmpje = nil }
        if filmpje == nil {
            // Hooguit tien seconden wachten; bij een trage verbinding blijft het laden op de achtergrond doorgaan.
            Task { try? await laad() }
            for _ in 0..<40 where filmpje == nil { try await Task.sleep(nanoseconds: 250_000_000) }
        }
        guard let film = filmpje, let scherm, wachter == nil else { throw Fout.nietBeschikbaar }
        filmpje = nil
        verdiend = false
        return try await withCheckedThrowingContinuation { vervolg in
            wachter = vervolg
            film.present(from: scherm) { [weak self] in self?.verdiend = true }
        }
    }

    func privacyKeuze(vanaf scherm: UIViewController?) async throws {
        try await ConsentForm.presentPrivacyOptionsForm(from: scherm)
    }

    func adDidDismissFullScreenContent(_ ad: FullScreenPresentingAd) {
        Geluid.zetAan()
        wachter?.resume(returning: verdiend)
        wachter = nil
        Task { try? await laad() }
    }

    func ad(_ ad: FullScreenPresentingAd, didFailToPresentFullScreenContentWithError error: Error) {
        wachter?.resume(throwing: error)
        wachter = nil
        Task { try? await laad() }
    }
}

private func CAPLogFout(_ tekst: String) {
    NSLog("[Globble] %@", tekst)
}
