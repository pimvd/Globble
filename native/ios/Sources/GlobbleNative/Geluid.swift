import AVFoundation
import GoogleMobileAds
import UIKit

/// Het geluid van de app. `ambient` betekent: muziek van de speler loopt door en de stille modus wordt gerespecteerd.
///
/// De advertentie-SDK van Google beheert de geluidssessie normaal zelf en kan die van het spel uitschakelen.
/// Daarom krijgt hij te horen dat de app dat doet.
@MainActor
enum Geluid {
    private static var wachters: [NSObjectProtocol] = []

    static func begin() {
        let beheer = MobileAds.shared.audioVideoManager
        if beheer.responds(to: NSSelectorFromString("setAudioSessionIsApplicationManaged:")) {
            beheer.setValue(true, forKey: "audioSessionIsApplicationManaged")
        }
        zetAan()
        guard wachters.isEmpty else { return }
        for naam in [UIApplication.didBecomeActiveNotification, AVAudioSession.mediaServicesWereResetNotification] {
            wachters.append(NotificationCenter.default.addObserver(forName: naam, object: nil, queue: .main) { _ in
                Task { @MainActor in zetAan() }
            })
        }
        wachters.append(NotificationCenter.default.addObserver(
            forName: AVAudioSession.interruptionNotification, object: nil, queue: .main
        ) { melding in
            let soort = melding.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt
            guard soort == AVAudioSession.InterruptionType.ended.rawValue else { return }
            Task { @MainActor in zetAan() }
        })
    }

    static func zetAan() {
        let sessie = AVAudioSession.sharedInstance()
        do {
            try sessie.setCategory(.ambient, mode: .default)
            try sessie.setActive(true)
        } catch {
            NSLog("[Globble] Geluid: %@", error.localizedDescription)
        }
    }

    static var info: [String: Any] {
        let sessie = AVAudioSession.sharedInstance()
        return [
            "volume": Double(sessie.outputVolume),
            "uitgang": sessie.currentRoute.outputs.map(\.portName).joined(separator: ", "),
            "soort": sessie.category.rawValue
        ]
    }
}
