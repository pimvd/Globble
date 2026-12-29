// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "GlobbleNative",
    platforms: [.iOS(.v16)],
    products: [
        .library(name: "GlobbleNative", targets: ["GlobbleNative"])
    ],
    dependencies: [
        .package(name: "capacitor-ios", path: "../ios/App/CapApp-SPM/symlinks/capacitor-ios"),
        .package(url: "https://github.com/googleads/swift-package-manager-google-mobile-ads.git", exact: "13.13.0"),
        .package(url: "https://github.com/googleads/swift-package-manager-google-user-messaging-platform.git", .upToNextMinor(from: "3.1.0"))
    ],
    targets: [
        .target(
            name: "GlobbleNative",
            dependencies: [
                .product(name: "Capacitor", package: "capacitor-ios"),
                .product(name: "GoogleMobileAds", package: "swift-package-manager-google-mobile-ads"),
                .product(name: "GoogleUserMessagingPlatform", package: "swift-package-manager-google-user-messaging-platform")
            ],
            path: "ios/Sources/GlobbleNative",
            resources: [.copy("PrivacyInfo.xcprivacy")])
    ]
)
