from flask import Flask, render_template, request, jsonify, session
from mad_libs import MadLibsGame
import os
import json
import random
import re

app = Flask(__name__)
app.secret_key = 'mad_libs_secret_key_2026'

# Initialize game
game = MadLibsGame()

@app.route('/')
def index():
    """Home page"""
    return render_template('index.html')

@app.route('/api/modes')
def get_modes():
    """Get all available game modes"""
    modes = []
    for key, mode_info in game.game_modes.items():
        modes.append({
            'id': key,
            'name': mode_info['name'],
            'description': mode_info['description'],
            'difficulty': mode_info['difficulty'],
            'words_needed': mode_info['words_needed']
        })
    return jsonify(modes)

@app.route('/api/stories')
def get_stories():
    """Get all available stories"""
    stories = game.get_story_files()
    story_list = [{'id': i, 'name': f.replace('_', ' ').replace('.txt', '').title()} 
                  for i, f in enumerate(stories)]
    return jsonify(story_list)

@app.route('/api/game/start', methods=['POST'])
def start_game():
    """Start a new game with selected story and mode"""
    data = request.json
    story_idx = data.get('story_idx')
    mode_id = data.get('mode_id')
    
    stories = game.get_story_files()
    if story_idx < 0 or story_idx >= len(stories):
        return jsonify({'error': 'Invalid story'}), 400
    
    selected_file = stories[story_idx]
    template = game.load_story(os.path.join('stories', selected_file))
    placeholders = game.extract_placeholders(template)
    
    if not placeholders:
        return jsonify({'error': 'No placeholders in story'}), 400
    
    mode_info = game.game_modes.get(mode_id)
    if not mode_info:
        return jsonify({'error': 'Invalid mode'}), 400
    
    # Store in session
    session['story_file'] = selected_file
    session['template'] = template
    session['placeholders'] = placeholders
    session['mode_id'] = mode_id
    session['mode_info'] = mode_info
    
    # Calculate words to ask
    if mode_info['words_needed'] == 'all':
        words_to_ask = len(placeholders)
    elif isinstance(mode_info['words_needed'], int):
        words_to_ask = min(len(placeholders), mode_info['words_needed'])
    else:
        words_to_ask = len(placeholders)
    
    # Prepare prompts with word options
    prompts = []
    for i in range(words_to_ask):
        placeholder = placeholders[i]
        hint = game.get_placeholder_hint(placeholder) if mode_info['show_hints'] else ''
        
        # Get word options
        word_options = []
        placeholder_lower = placeholder.lower()
        
        # Find matching word category
        for word_type, words in game.default_words.items():
            if word_type in placeholder_lower:
                word_options = random.sample(words, min(4, len(words)))
                break
        
        # Fallback if no category match
        if not word_options:
            word_options = random.sample(game.default_words['default'], 4)
        
        prompts.append({
            'index': i,
            'placeholder': placeholder,
            'clean_name': placeholder.replace('_', ' ').title(),
            'hint': hint,
            'total': words_to_ask,
            'word_options': word_options
        })
    
    return jsonify({
        'story_name': selected_file.replace('.txt', '').replace('_', ' ').title(),
        'mode_name': mode_info['name'],
        'prompts': prompts,
        'total_prompts': len(prompts),
        'auto_fill_count': len(placeholders) - words_to_ask
    })

@app.route('/api/game/submit', methods=['POST'])
def submit_game():
    """Submit answers and generate story"""
    data = request.json
    user_inputs = data.get('answers', {})
    
    # Get from session
    template = session.get('template')
    placeholders = session.get('placeholders')
    mode_info = session.get('mode_info')
    
    if not template or not placeholders:
        return jsonify({'error': 'No active game'}), 400
    
    # Auto-fill remaining placeholders
    for placeholder in placeholders:
        if placeholder not in user_inputs:
            user_inputs[placeholder] = game.get_random_word(placeholder)
    
    # Fill template
    completed_story = template.format(**user_inputs)
    
    # Auto-fill any remaining unfilled placeholders
    remaining = re.findall(r'\{(.*?)\}', completed_story)
    for placeholder in remaining:
        random_word = game.get_random_word(placeholder)
        completed_story = completed_story.replace(f'{{{placeholder}}}', random_word, 1)
    
    # Update statistics
    game.games_played += 1
    game.total_words_entered += len([v for v in user_inputs.values() if v])
    
    return jsonify({
        'story': completed_story,
        'stats': {
            'games_played': game.games_played,
            'total_words': game.total_words_entered
        }
    })

@app.route('/api/stats')
def get_stats():
    """Get game statistics"""
    return jsonify({
        'games_played': game.games_played,
        'total_words_entered': game.total_words_entered,
        'stories_completed': len(game.stories_completed)
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
