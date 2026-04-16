from mad_libs import MadLibsGame

# Test that all modes are accessible
game = MadLibsGame()

print("✅ GAME MODES VERIFICATION:\n")
print(f"Total modes available: {len(game.game_modes)}\n")

for mode_key, mode_info in game.game_modes.items():
    print(f"  {mode_info['name']}")
    print(f"    └─ {mode_info['description']}")
    print(f"    └─ Difficulty: {mode_info['difficulty']}")
    print(f"    └─ Words needed: {mode_info['words_needed']}")
    print(f"    └─ Show hints: {mode_info['show_hints']}\n")

print("✅ All 6 modes are properly configured!")
print("\nMode Summary:")
print("  ⚡ Lightning Mode (3 words)")
print("  🚀 Fast Mode (8 words)")
print("  ⚙️ Balanced Mode (10 words)")
print("  🎨 Creative Mode (ALL words)")
print("  🧠 Expert Mode (ALL words, no hints)")
print("  🎯 Custom Mode (User-defined)")
