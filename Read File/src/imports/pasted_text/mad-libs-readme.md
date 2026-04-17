# 🎮 Mad Libs Adventure

A hilarious **interactive story game** where you fill in random words to create funny, unexpected stories!

## ✨ Play with Style - Choose Your Interface

- 🌐 **Beautiful Web Interface** (Flask + HTML/CSS/JavaScript)
- 💻 **Command-Line Interface** (Pure Python)

---

## 🎯 Game Features

### 6 Game Modes with Different Difficulty Levels

| Mode              | Words | Difficulty | Best For |
|------              |-------|-----------|----------| 
| ⚡ **Lightning**   | 3 words | Beginner | Quick breaks |
| 🚀 **Fast**       | 8 words | Easy | Casual players |
| ⚙️ **Balanced**   | 10 words | Medium | Most players |
| 🎨 **Creative**   | All words | Hard | Full control |
| 🧠 **Expert**     | All words (NO hints!) | Extreme | Challenge seekers |
| 🎯 **Custom**     | Your choice | Custom | Personalized |

### Story Library

📖 **25+ unique stories** including:

- Fairy Tales & Fantasy Adventures
- Mystery Detective Stories
- Sci-Fi & Space Missions
- Cooking Shows & Restaurants
- Beach Adventures & Dreams
- And much more!

### Additional Features

✅ Auto-fill remaining words if you skip  
✅ Helpful hints for each word type  
✅ Statistics tracking (games played, words entered)  
✅ Beautiful, responsive UI design  
✅ Smooth animations and transitions  
✅ Mobile-friendly interface  
✅ Random story selection  

---

## 🚀 Quick Start

### Option 1: Web Interface (Recommended)

1. **Install dependencies:**

   ```bash
   pip install -r requirements.txt
   ```

2. **Run the Flask server:**

   ```bash
   python app.py
   ```

3. **Open your browser:**

   ```
   http://localhost:5000
   ```

4. **Start playing!** 🎮

### Option 2: Command-Line Interface

```bash
python mad_libs.py
```

Then follow the on-screen menu to select stories and modes.

---

## 📁 Project Structure

```
Mad_Libs/
├── 📄 app.py                 # Flask web server
├── 🎮 mad_libs.py            # Game logic & CLI
├── 📋 requirements.txt        # Python dependencies
├── 📖 README.md              # This file
│
├── 📂 templates/
│   └── index.html            # Web interface HTML
│
├── 📂 static/
│   ├── style.css             # Web styling (CSS)
│   └── script.js             # Web interactivity (JavaScript)
│
└── 📂 stories/               # Story collection (25+ files)
    ├── fairy_tale.txt
    ├── beach_adventure.txt
    ├── time_machine.txt
    ├── concert.txt
    ├── superhero_adventure.txt
    └── ... (and 20+ more!)
```

---

## 🎨 Web Interface Features

### Beautiful Design

- 🎨 Modern gradient UI
- 📱 Fully responsive (mobile & desktop)
- ✨ Smooth animations
- 🎯 Intuitive navigation

### Pages

1. **Home** - Main menu (Play, Stats, Instructions)
2. **Mode Selection** - Pick your difficulty
3. **Story Selection** - Browse or get random
4. **Game Play** - Fill in words interactively
5. **Results** - View your generated story
6. **Statistics** - Track your progress

---

## 💻 System Requirements

### Minimum

- **Python 3.7+**
- **Modern web browser** (Chrome, Firefox, Safari, Edge, etc.)
- **Internet connection** (localhost only, no internet needed)

### Dependencies

```
Flask==2.3.0
Werkzeug==2.3.0
```

---

## 📖 How to Play

### Step 1: Start the Game

- Web: Open <http://localhost:5000>
- CLI: Run `python mad_libs.py`

### Step 2: Choose Your Mode

Pick from 6 different difficulty levels

### Step 3: Select a Story

Browse 25+ stories or pick a random one

### Step 4: Fill in the Blanks

Answer prompts for nouns, verbs, adjectives, etc.

- 💡 Use hints to help (if available)
- ⏭️ Skip a word to auto-fill it

### Step 5: Read Your Story

Laugh at your hilarious creation!

### 💡 Pro Tips

- 🎯 The sillier your words, the funnier the story!
- ⚡ Lightning Mode = quick & fun
- 🧠 Expert Mode = real challenge
- 🎲 Random Story = surprise adventures
- 📊 Track your stats in the Statistics page

---

## 🎮 Game Modes Explained

### ⚡ Lightning Mode (3 Words)

Perfect for a quick laugh. Fill just 3 words, the rest auto-fill!

### 🚀 Fast Mode (8 Words)

Speed run mode. Answer 8 words and watch the magic happen.

### ⚙️ Balanced Mode (10 Words)

The sweet spot. 10 words to fill, 10 to auto-fill.

### 🎨 Creative Mode (ALL Words)

Full creative control! Answer every word with helpful hints.

### 🧠 Expert Mode (ALL Words + NO HINTS!)

The ultimate challenge! Fill every word without any guidance.

### 🎯 Custom Mode

Design your own challenge - choose word count and whether to show hints!

---

## 📊 Features Breakdown

| Feature | Web | CLI |
|---------|-----|-----|
| 6 Modes | ✅ | ✅ |
| 25+ Stories | ✅ | ✅ |
| Statistics | ✅ | ✅ |
| Auto-fill | ✅ | ✅ |
| Hints | ✅ | ✅ |
| Beautiful UI | ✅ | ❌ |
| Mobile Friendly | ✅ | ❌ |
| Random Story | ✅ | ✅ |

---

## 🛠️ Development

### Technologies Used

- **Backend:** Python, Flask
- **Frontend:** HTML, CSS, JavaScript
- **Game Logic:** Python with string manipulation & regex

### Code Highlights

- Object-oriented game class (`MadLibsGame`)
- RESTful API endpoints
- Responsive CSS Grid layout
- Smooth JavaScript animations
- Auto-fill algorithm for remaining placeholders

---

## 🎓 Learning Resources

This project is great for learning:

- ✅ Python fundamentals (functions, classes, loops)
- ✅ File I/O operations
- ✅ String manipulation & regex
- ✅ Web frameworks (Flask)
- ✅ REST APIs
- ✅ HTML, CSS, JavaScript
- ✅ User interface design

Perfect for beginners and educators!

---

## 🚀 Future Enhancements

Possible additions:

- 🎵 Sound effects & music
- 🌍 Difficulty ratings per story
- 👥 Multiplayer mode
- 🏆 Leaderboard system
- 📱 Mobile app version
- 🌐 Online multiplayer
- 🎨 Theme customization
- 📚 User-created stories

---

## 📝 License

Free to use, modify, and distribute!

---

## 👨‍💻 Created with ❤️

Designed for fun, learning, and laughter!

**Have an amazing time playing Mad Libs Adventure!** 🎉

---

### Quick Commands

```bash
# Install dependencies
pip install -r requirements.txt

# Run web version
python app.py

# Run CLI version
python mad_libs.py

# Access web interface
http://localhost:5000
```

**Enjoy! 🎮✨**
