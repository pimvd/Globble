#!/usr/bin/env python3
"""Maakt www/opnames.js uit CC0-geluidspakketten van OpenGameArt (zie THIRD_PARTY_LICENSES.md).

Gebruik: python3 scripts/maak_geluiden.py <map met uitgepakte pakketten>
Nodig: ffmpeg en numpy. Elke opname wordt ingekort, op gelijke sterkte gebracht en als kleine mp3 opgeslagen.
Tussen haakjes achter een naam: de maximale lengte in seconden.
"""
import base64, glob, json, os, subprocess, sys
import numpy as np

HZ = 44100
S, W, R, D, C, K, U, J, V, P, L = ("100-CC0-SFX_0", "100-CC0-wood-metal-SFX", "RPGsounds_Kenney", "Digital_SFX_Set", "80-CC0-creature-SFX_0",
    "kenney_interfaceSounds", "UI_SFX_Set", "jingleSounds_Kenney", "sfx_100_v2", "80-CC0-RPG-SFX_0", "water-splash-slime-sfx")
def rij(pak, *namen): return [(pak, n) for n in namen]
GROEPEN = {
    # materialen
    "plop": rij(S, "plop_01", "plop_02") + rij(L, "bubble_01", "bubble_02", "bubble_03") + rij(K, "drop_002", "drop_003"),
    "zacht": rij(R, "cloth2", "cloth3", "cloth4", "dropLeather", "bookPlace2") + rij(L, "slime_02", "slime_12"),
    "eten": rij(C, "eat_01", "eat_02", "eat_03", "eat_04") + rij(L, "slime_06", "slime_11"),
    "papier": rij(S, "paper_01", "paper_02", "paper_03", "paper_04") + rij(R, "bookFlip2"),
    "glas": rij(S, "dishes_01", "dishes_02", "dishes_03", "dishes_04") + rij(V, "sfx100v2_glass_01", "sfx100v2_glass_05"),
    "hout": rij(W, "wood_hit_01", "wood_hit_02", "wood_hit_03", "wood_hit_06", "wood_hit_08", "wood_falling_04") + rij(P, "item_wood_01"),
    "houtgroot": rij(W, "wood_falling_01", "wood_falling_05", "wood_falling_06", "wood_breaking_01", "wood_breaking_02") + rij(V, "sfx100v2_wood_03"),
    "metaal": rij(W, "metal_hit_01", "metal_hit_02", "metal_hit_03", "metal_hit_04", "metal_sheet_03") + rij(S, "metal_02", "metal_07"),
    "metaalgroot": rij(W, "metal_falling_01", "metal_falling_02", "metal_slam_01", "metal_close_01") + rij(S, "metal_12", "metal_04"),
    "fiets": rij(P, "chain_01", "chain_02", "chain_03") + rij(W, "keys_06", "metal_spring_01", "tools_04"),
    "auto": rij(S, "door_close_02", "slam_02", "slam_03", "slam_07") + rij(W, "metal_sheet_06"),
    "steen": rij(P, "stones_01", "stones_02", "stones_04", "item_stone_01") + rij(V, "sfx100v2_stones_02"),
    "bouw": rij(P, "stones_03") + rij(S, "explosion", "slam_01") + rij(W, "wood_breaking_02") + rij(V, "sfx100v2_stones_01", "sfx100v2_wood_01"),
    "water": rij(L, "splash_02", "splash_06", "splash_09", "splash_10", "splash_14", "splash_15"),
    "veer": rij(S, "spring_03", "spring_04", "spring_05", "spring_07", "spring_09"),
    "dier": rij(C, "cute_01", "cute_02", "cute_04", "cute_06", "cute_08", "cute_10"),
    "grootdier": rij(C, "grunt_01", "grunt_04", "troll_02", "monster_02"),
    # winkelpakketten
    "boer": rij(C, "burp_01", "burp_02", "burble_01", "burble_02", "spit_02", "misc_05"),
    "robot": rij(D, "pepSound1", "pepSound2", "pepSound3", "pepSound5", "phaseJump1", "phaseJump3", "phaseJump5"),
    "beest": rij(C, "barking_01", "barking_02", "howl", "cute_03", "cute_05", "cute_09", "bug_02"),
    "beestgroot": rij(C, "roar_01", "roar_02", "roar_03", "monster_04"),
    "ruimte": rij(C, "alien_01", "alien_03", "alien_05", "alien_06") + rij(D, "phaserUp1", "phaserUp3", "zap1(0.7)"),
    "ruimtegroot": rij(D, "spaceTrash1(1.3)", "spaceTrash3(1.3)", "laser5(1.1)"),
    # gebeurtenissen
    "groei": rij(J, "jingles_STEEL00", "jingles_STEEL04", "jingles_STEEL05", "jingles_STEEL09"),
    "gehaald": rij(J, "jingles_STEEL01", "jingles_STEEL03", "jingles_STEEL06"),
    "feest": rij(J, "jingles_STEEL07(1.7)", "jingles_STEEL12"),
    "opnieuw": rij(J, "jingles_SAX07(1.7)", "jingles_SAX03"),
    "cadeau": rij(J, "jingles_STEEL14", "jingles_STEEL02"),
    "ontgrendel": rij(J, "jingles_STEEL16", "jingles_STEEL11"),
    "ster": rij(S, "bell_01"),
    "munt": rij(P, "item_coins_01", "item_coins_02", "item_coins_03") + rij(R, "handleCoins"),
    "knop": rij(K, "click_001", "click_002", "drop_001"),
    "tik": rij(K, "tick_004", "tick_001"),
    "stop": rij(K, "glass_004"),
    "magneet": rij(D, "phaserUp2"),
    "reus": rij(D, "powerUp3"),
    "start": rij(K, "maximize_006", "maximize_008"),
}

def laad(pad, lengte):
    a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", pad, "-af", "highpass=f=55", "-ac", "1", "-ar", str(HZ), "-f", "f32le", "-"],
                                     capture_output=True, check=True).stdout, dtype=np.float32).copy()
    top = np.abs(a).max()
    luid = np.nonzero(np.abs(a) > top * .02)[0]
    a = a[max(0, luid[0] - 60): min(len(a), luid[-1] + 1200)][: int(lengte * HZ)]
    n = min(len(a), int(.05 * HZ)); a[-n:] *= np.linspace(1, 0, n) ** 1.5
    # zelfde sterkte: het luidste stukje van 60 ms op ongeveer -13 dB, zonder dat pieken vervormen
    w = int(.06 * HZ); kracht = np.sqrt(np.convolve(a ** 2, np.ones(w) / w, "same").max())
    a *= .22 / kracht
    piek = np.abs(a).max()
    return a * min(1, .9 / piek)

def main():
    bron, uit, bytes_ = sys.argv[1], {}, 0
    for groep, lijst in GROEPEN.items():
        uit[groep] = []
        for pak, naam in lijst:
            naam, _, l = naam.partition("("); lengte = float(l[:-1]) if l else 1.5
            pad = [p for p in glob.glob(f"{bron}/{pak}/**/{naam}.*", recursive=True) if p.lower().endswith((".ogg", ".wav", ".mp3")) and "__MACOSX" not in p]
            if not pad: sys.exit(f"ontbreekt: {pak}/{naam}")
            mp3 = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(HZ), "-ac", "1", "-i", "-", "-c:a", "libmp3lame", "-b:a", "72k",
                                  "-map_metadata", "-1", "-f", "mp3", "-"], input=laad(pad[0], lengte).astype(np.float32).tobytes(), capture_output=True, check=True).stdout
            uit[groep].append(base64.b64encode(mp3).decode()); bytes_ += len(mp3)
    doel = os.path.join(os.path.dirname(__file__), "../www/opnames.js")
    with open(doel, "w") as f:
        f.write("// Gemaakt door scripts/maak_geluiden.py uit CC0-opnames. Niet met de hand aanpassen.\nconst OPNAMES=" + json.dumps(uit, separators=(",", ":")) + ";\n")
    print(sum(map(len, uit.values())), "opnames,", bytes_ // 1024, "kB")
main()
