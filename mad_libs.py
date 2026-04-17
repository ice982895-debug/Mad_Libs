import os
import re
import random

class MadLibsGame:
    def __init__(self):
        self.games_played = 0
        self.total_words_entered = 0
        self.stories_completed = []
        self.max_words_to_ask = 10
        self.current_mode = None
        
        # Game modes with different difficulty levels
        self.game_modes = {
            'lightning': {
                'name': '⚡ Lightning Mode',
                'description': 'Ultra-fast | 3 words + auto-fill',
                'words_needed': 3,
                'show_hints': True,
                'difficulty': 'Beginner'
            },
            'fast': {
                'name': '🚀 Fast Mode',
                'description': 'Quick & fun | 8 words + auto-fill',
                'words_needed': 8,
                'show_hints': True,
                'difficulty': 'Easy'
            },
            'balanced': {
                'name': '⚙️ Balanced Mode',
                'description': 'Sweet spot | 10 words + auto-fill',
                'words_needed': 10,
                'show_hints': True,
                'difficulty': 'Medium'
            },
            'creative': {
                'name': '🎨 Creative Mode',
                'description': 'Full control | All words with hints',
                'words_needed': 'all',
                'show_hints': True,
                'difficulty': 'Hard'
            },
            'expert': {
                'name': '🧠 Expert Mode',
                'description': 'No mercy | All words, NO hints',
                'words_needed': 'all',
                'show_hints': False,
                'difficulty': 'Extreme'
            },
            'custom': {
                'name': '🎯 Custom Mode',
                'description': 'Design your own challenge!',
                'words_needed': 'custom',
                'show_hints': True,
                'difficulty': 'Custom'
            }
        }
        
        # Default words for auto-fill
        self.default_words = {
            'adjective': ['beautiful', 'silly', 'mysterious', 'bright', 'grumpy', 'sparkly', 'chunky', 'sleepy'],
            'noun': ['elephant', 'pizza', 'telescope', 'sandwich', 'robot', 'mushroom', 'penguin', 'volcano'],
            'verb': ['dance', 'snore', 'wiggle', 'freeze', 'spin', 'tumble', 'giggle', 'zoom'],
            'verb_ing': ['running', 'sleeping', 'cooking', 'laughing', 'singing', 'dancing', 'flying', 'swimming'],
            'verb_past': ['jumped', 'crashed', 'whispered', 'exploded', 'bounced', 'vanished', 'sparkled', 'tumbled'],
            'adverb': ['quickly', 'happily', 'silently', 'loudly', 'gracefully', 'awkwardly', 'suddenly', 'gradually'],
            'name': ['Alice', 'Bob', 'Charlie', 'Diana', 'Ethan', 'Fiona', 'George', 'Henry', 'Sofia'],
            'place': ['Paris', 'Mars', 'Narnia', 'jungle', 'castle', 'underwater city', 'forest', 'island'],
            'animal': ['giraffe', 'octopus', 'sloth', 'dragon', 'unicorn', 'ferret', 'lemur', 'flamingo'],
            'color': ['purple', 'neon green', 'silver', 'orange', 'turquoise', 'magenta', 'gold', 'lime'],
            'number': ['42', '7', '1000', '13', '88', '3.5', '999', '2'],
            'food': ['spaghetti', 'tacos', 'ice cream', 'broccoli', 'donuts', 'curry', 'sushi', 'pretzels'],
            'time': ['midnight', 'noon', 'sunrise', 'dusk', '3 PM', 'dawn', 'sunset', 'twilight'],
            'exclamation': ['Yikes!', 'Awesome!', 'Holy moly!', 'Wow!', 'Zoinks!', 'Kaboom!', 'Eureka!', 'Crikey!'],
            'plural_noun': ['elephants', 'umbrellas', 'pizzas', 'rockets', 'dolphins', 'cupcakes', 'dragons', 'robots'],
            'default': ['thing', 'stuff', 'whatchamacallit', 'contraption', 'gizmo', 'widget', 'gadget', 'doozy'],
        }
        
    def get_story_files(self, folder="stories"):
        """Returns a list of .txt files in the stories folder."""
        if not os.path.exists(folder):
            os.makedirs(folder)
            print(f"Created '{folder}' folder. Please add story .txt files there and run the program again.")
            return []
        files = sorted([f for f in os.listdir(folder) if f.endswith('.txt')])
        if not files:
            print(f"No .txt files found in '{folder}' folder. Please add story files and run the program again.")
        return files

    def load_story(self, file_path):
        """Loads the story from the given file path."""
        with open(file_path, 'r') as file:
            return file.read()
        
    def extract_placeholders(self, template):
        """Find all unique placeholders like {noun}, {verb}, etc. in the template."""
        return sorted(list(set(re.findall(r'\{(.*?)\}', template))))

    def get_placeholder_hint(self, placeholder):
        """Returns a helpful hint for a placeholder based on its name."""
        hints = {
            'adjective': 'descriptive word',
            'noun': 'person, place, or thing',
            'verb': 'action word',
            'verb_ing': 'verb ending in -ing',
            'verb_past': 'past tense verb',
            'adverb': 'describes how something is done',
            'name': 'person\'s name',
            'place': 'location or place',
            'animal': 'type of animal',
            'color': 'color',
            'number': 'number',
            'food': 'type of food',
            'time': 'time of day',
            'exclamation': 'exclamation (e.g., Wow!)',
            'plural_noun': 'plural noun (more than one)',
        }
        
        # Check if any hint key is in the placeholder
        for key, hint in hints.items():
            if key in placeholder.lower():
                return hint
        return "word"

    def get_random_word(self, placeholder):
        """Returns a random word appropriate for the placeholder."""
        placeholder_lower = placeholder.lower()
        
        # Check which category this placeholder belongs to
        for word_type, words in self.default_words.items():
            if word_type in placeholder_lower:
                return random.choice(words)
        
        # Default if no match
        return random.choice(self.default_words['default'])

    def get_user_inputs(self, placeholders, game_mode=None, show_hints=True):
        """Prompts the user to input placeholder words and returns a dictionary."""
        user_inputs = {}
        
        if game_mode is None:
            game_mode = self.game_modes['balanced']
        
        # Determine how many words to ask for
        if game_mode['words_needed'] == 'all':
            words_to_ask = len(placeholders)
        elif isinstance(game_mode['words_needed'], int):
            words_to_ask = min(len(placeholders), game_mode['words_needed'])
        else:
            words_to_ask = len(placeholders)
        
        auto_fill_count = len(placeholders) - words_to_ask
        
        # Display mode info
        print(f"\n{game_mode['name']}")
        print(f"{'─' * 50}")
        
        if auto_fill_count > 0:
            print(f"📝 Please provide {words_to_ask} words!")
            print(f"   ({auto_fill_count} others will be auto-filled)")
        else:
            print(f"📝 Please provide all {words_to_ask} words!")
        
        print(f"💡 Hints: {'Enabled' if game_mode['show_hints'] else 'Disabled'}\n")
        
        # Ask for words
        for idx in range(words_to_ask):
            placeholder = placeholders[idx]
            clean_placeholder = placeholder.replace('_', ' ').title()
            hint = self.get_placeholder_hint(placeholder) if game_mode['show_hints'] else ''
            
            if game_mode['show_hints']:
                user_input = input(f"  {idx + 1}/{words_to_ask}. Enter a {clean_placeholder} ({hint}): ").strip()
            else:
                user_input = input(f"  {idx + 1}/{words_to_ask}. Enter a {clean_placeholder}: ").strip()
            
            if not user_input:
                user_input = self.get_random_word(placeholder)
            
            user_inputs[placeholder] = user_input
            self.total_words_entered += 1
        
        # Auto-fill remaining placeholders
        if auto_fill_count > 0:
            print(f"\n✨ Auto-filling {auto_fill_count} more words...")
            for idx in range(words_to_ask, len(placeholders)):
                placeholder = placeholders[idx]
                user_inputs[placeholder] = self.get_random_word(placeholder)
        
        return user_inputs

    def select_game_mode(self):
        """Show all available game modes and let player choose."""
        while True:
            print("\n" + "="*60)
            print("🎮 SELECT YOUR GAME MODE".center(60))
            print("="*60)
            
            modes = [
                ('1', 'lightning', '⚡ Lightning Mode', 'Ultra-fast (3 words)', 'Beginner'),
                ('2', 'fast', '🚀 Fast Mode', 'Quick game (8 words)', 'Easy'),
                ('3', 'balanced', '⚙️ Balanced Mode', 'Sweet spot (10 words)', 'Medium'),
                ('4', 'creative', '🎨 Creative Mode', 'All words + hints', 'Hard'),
                ('5', 'expert', '🧠 Expert Mode', 'All words, NO hints', 'Extreme'),
                ('6', 'custom', '🎯 Custom Mode', 'Design your own', 'Custom'),
                ('0', None, 'Back to Menu', '', '')
            ]
            
            for num, key, name, desc, level in modes:
                if key is None:
                    print(f"\n  {num}. {name}")
                else:
                    print(f"\n  {num}. {name}")
                    print(f"     └─ {desc}")
                    print(f"     └─ Difficulty: {level}")
            
            print("\n" + "="*60)
            choice = input("Enter your choice (0-6): ").strip()
            
            if choice == '0':
                return None
            elif choice == '1':
                self.current_mode = 'lightning'
                return self.game_modes['lightning']
            elif choice == '2':
                self.current_mode = 'fast'
                return self.game_modes['fast']
            elif choice == '3':
                self.current_mode = 'balanced'
                return self.game_modes['balanced']
            elif choice == '4':
                self.current_mode = 'creative'
                return self.game_modes['creative']
            elif choice == '5':
                self.current_mode = 'expert'
                return self.game_modes['expert']
            elif choice == '6':
                self.custom_mode = self.select_custom_mode()
                if self.custom_mode is None:
                    continue
                self.current_mode = 'custom'
                return self.custom_mode
            else:
                print("❌ Invalid choice. Please enter 0-6.")

    def select_custom_mode(self):
        """Let player create a custom mode."""
        print("\n" + "="*60)
        print("🎯 CUSTOM MODE SETUP".center(60))
        print("="*60)
        
        try:
            words = input("\nHow many words do you want to fill in? (1-100): ").strip()
            words_needed = int(words)
            
            if words_needed < 1 or words_needed > 100:
                print("❌ Please enter a number between 1 and 100.")
                return None
            
            print("\nShow hints?")
            print("  1. Yes (recommended)")
            print("  2. No (challenge mode)")
            hints = input("\nEnter your choice (1 or 2): ").strip()
            show_hints = hints == '1'
            
            custom_mode = {
                'name': f'🎯 Custom Mode ({words_needed} words)',
                'description': f'Custom challenge | {words_needed} words',
                'words_needed': words_needed,
                'show_hints': show_hints,
                'difficulty': 'Custom'
            }
            
            print(f"\n✅ Custom mode created: {custom_mode['name']}")
            print(f"   Words to fill: {words_needed}")
            print(f"   Hints: {'Yes' if show_hints else 'No'}")
            return custom_mode
            
        except ValueError:
            print("❌ Invalid input. Please enter a number.")
            return None

    def display_menu(self):
        """Displays the main menu."""
        print("\n" + "="*60)
        print("🎮 MAD LIBS ADVENTURE 🎮".center(60))
        print("="*60)
        print("\n  1. 🎯 Play a Story")
        print("  2. 📊 View Statistics")
        print("  3. 📖 Instructions & Modes")
        print("  4. 🚪 Quit Game")
        print("\n" + "="*60)

    def display_instructions(self):
        """Displays game instructions."""
        print("\n" + "="*60)
        print("📖 HOW TO PLAY".center(60))
        print("="*60)
        print("""
🎮 GAME OBJECTIVE:
   Fill in random words to create hilarious mad lib stories!

📋 6 GAME MODES TO CHOOSE FROM:

   ⚡ LIGHTNING MODE
      Ultra-fast challenge with only 3 words to fill
      Perfect for: Quick breaks, beginners
      Difficulty: Beginner

   🚀 FAST MODE
      Speed run with 8 words to fill
      Perfect for: Casual players who want speed
      Difficulty: Easy

   ⚙️ BALANCED MODE  
      The sweet spot with 10 words to fill
      Perfect for: Most players, great fun-to-effort ratio
      Difficulty: Medium

   🎨 CREATIVE MODE
      Fill in ALL words with helpful hints
      Perfect for: Maximum control, full creativity
      Difficulty: Hard

   🧠 EXPERT MODE
      Fill in ALL words with NO hints (challenge!)
      Perfect for: Seasoned players, maximum difficulty
      Difficulty: Extreme

   🎯 CUSTOM MODE
      Design your own challenge - choose word count & hints
      Perfect for: Personalized experience
      Difficulty: Custom

🎲 RANDOM STORY:
    Can't decide? Pick random for a surprise adventure!

💡 TIPS:
   • The sillier your words, the funnier the story!
   • Try different modes to find your favorite
   • Empty answers get auto-filled with random words
   • Press Ctrl+C to quit anytime
   
""")
        print("="*60)
        input("\nPress Enter to return to menu...")
        return True

    def display_statistics(self):
        """Displays game statistics."""
        print("\n" + "="*60)
        print("📊 YOUR STATISTICS".center(60))
        print("="*60)
        print(f"\n  Games Played: {self.games_played}")
        print(f"  Total Words Entered: {self.total_words_entered}")
        print(f"  Stories Completed: {len(self.stories_completed)}")
        
        if self.stories_completed:
            print(f"\n  Stories & Modes:")
            for idx, story in enumerate(self.stories_completed, 1):
                print(f"    {idx:2d}. {story}")
        
        print("\n" + "="*60)
        input("\nPress Enter to return to menu...")
        return True

    def play_mad_libs(self):
        """Main function to play a Mad Libs game."""
        story_files = self.get_story_files()
        if not story_files:
            print("No stories available. Add .txt files to the 'stories' folder and try again.")
            return False
        
        print("\n" + "="*60)
        print("🎯 SELECT A STORY".center(60))
        print("="*60 + "\n")
        
        for idx, file in enumerate(story_files, 1):
            story_name = file[:-4].replace('_', ' ').title()
            print(f"  {idx:2d}. {story_name}")
        
        print(f"\n  {len(story_files) + 1}. 🎲 Random Story")
        print(f"  0. Back to Menu")

        choice = input("\nEnter your choice: ").strip()
        if choice == '0':
            return True
        
        if choice == str(len(story_files) + 1):
            selected_file = random.choice(story_files)
        else:
            try:
                index = int(choice) - 1
                selected_file = story_files[index]
            except (ValueError, IndexError):
                print("❌ Invalid choice. Please try again.")
                return True
        
        # Read the story template
        template = self.load_story(os.path.join("stories", selected_file))

        # Extract placeholders
        placeholders = self.extract_placeholders(template)

        if not placeholders:
            print("❌ This story has no placeholders. Try another one!")
            return True

        # Let player choose game mode
        game_mode = self.select_game_mode()
        if game_mode is None:
            return True
        
        # Get user inputs for placeholders
        user_inputs = self.get_user_inputs(placeholders, game_mode=game_mode, show_hints=game_mode['show_hints'])

        # Fill the template with user inputs
        completed_story = template.format(**user_inputs)
        
        # Auto-fill any remaining unfilled placeholders
        remaining_placeholders = re.findall(r'\{(.*?)\}', completed_story)
        for placeholder in remaining_placeholders:
            random_word = self.get_random_word(placeholder)
            completed_story = completed_story.replace(f'{{{placeholder}}}', random_word, 1)

        # Display the completed story
        print("\n" + "="*60)
        print("✨ HERE'S YOUR MAD LIBS STORY! ✨".center(60))
        print("="*60 + "\n")
        print(completed_story)
        print("\n" + "="*60 + "\n")

        # Update statistics
        self.games_played += 1
        story_name = selected_file[:-4].replace('_', ' ').title()
        mode_display = f"{self.current_mode.title() if self.current_mode else 'Unknown'} Mode"
        self.stories_completed.append(f"{story_name} ({mode_display})")

        return True

    def main_menu(self):
        """Main menu loop."""
        try:
            while True:
                self.display_menu()
                try:
                    choice = input("Enter your choice (1-4): ").strip()
                except EOFError:
                    print("\n⚠️  Input stream closed. Exiting...")
                    break;
                
                if choice == '1':
                    self.play_mad_libs()
                elif choice == '2':
                    self.display_statistics()
                elif choice == '3':
                    self.display_instructions()
                elif choice == '4':
                    print("\n🎉 Thanks for playing Mad Libs Adventure! Goodbye! 🎉\n")
                    break
                else:
                    print("❌ Invalid choice. Please enter 1, 2, 3, or 4.")
        except KeyboardInterrupt:
            print("\n\n🎉 Thanks for playing Mad Libs Adventure! Goodbye! 🎉\n")

def main():
    """Entry point for the game."""
    game = MadLibsGame()
    try:
        game.main_menu()
    except KeyboardInterrupt:
        print("\n\n🎉 Thanks for playing Mad Libs Adventure! Goodbye! 🎉\n")

if __name__ == "__main__":
    main()