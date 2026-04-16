from mad_libs import MadLibsGame
import re

# Simulate a game
game = MadLibsGame()

# Load a story with multiple placeholders
template = game.load_story('stories/news_report.txt')
placeholders = game.extract_placeholders(template)

print(f"Testing News Report story")
print(f"Placeholders found: {len(placeholders)}")

# Create inputs for the first 10 (or less)
user_inputs = {}
for i, p in enumerate(placeholders[:10]):
    user_inputs[p] = f"INPUT{i}"

# Auto-fill the rest
for i, p in enumerate(placeholders[10:], 10):
    user_inputs[p] = game.get_random_word(p)

print(f"Total inputs provided: {len(user_inputs)}")

# Format the story
try:
    story = template.format(**user_inputs)
    print("\n" + "="*50)
    print("Story output (first 400 chars):")
    print(story[:400])
    print("="*50)
    
    # Check for remaining braces
    remaining = re.findall(r'\{(.*?)\}', story)
    if remaining:
        print(f"❌ ERROR: Found {len(remaining)} unfilled placeholders: {remaining}")
    else:
        print("✅ SUCCESS: No unfilled placeholders!")
except Exception as e:
    print(f"❌ Error: {e}")
