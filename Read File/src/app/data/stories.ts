export interface Story {
  id: string;
  title: string;
  theme: string;
  template: string;
}

export const stories: Story[] = [
  {
    id: 'fairy-tale',
    title: 'Fairy Tale Adventure',
    theme: 'Fantasy',
    template: `Once upon a time, in a {adjective} kingdom far away, there lived a {adjective} {noun} named {name}. Every morning, {name} would {verb} to the {place} to meet their {adjective} friend. One day, they discovered a {adjective} {noun} that could {verb}! They decided to {verb} {adverb} across the {place} to find the legendary {noun}. Along the way, they met {number} {plural_noun} who were {verb_ing} in the forest. "{exclamation}!" shouted {name}, "we must {verb} together!" They all {verb_past_tense} {adverb} until they reached the {adjective} castle.`
  },
  {
    id: 'beach-adventure',
    title: 'Beach Day',
    theme: 'Adventure',
    template: `Last summer, my {adjective} friend {name} and I went to the {adjective} beach. We brought {number} {plural_noun} and a giant {noun}. The sun was {verb_ing} {adverb} in the sky. We decided to {verb} in the ocean, but suddenly we saw a {adjective} {noun} swimming towards us! "{exclamation}!" I screamed. {name} quickly grabbed a {noun} and started to {verb} it at the creature. Luckily, it was just a friendly {animal} looking for {plural_noun}. We spent the rest of the day {verb_ing} and eating {adjective} {food}.`
  },
  {
    id: 'space-mission',
    title: 'Space Mission',
    theme: 'Sci-Fi',
    template: `Captain {name} stood on the {adjective} spaceship, ready to {verb} into space. The mission was to explore the {adjective} planet of {place}. "{exclamation}!" shouted the {adjective} alien from the control room. "We have {number} {plural_noun} approaching fast!" The captain {adverb} pressed the {noun} button and the ship began to {verb}. Through the {adjective} window, they could see {number} {plural_noun} {verb_ing} across the galaxy. It was the most {adjective} adventure anyone had ever {verb_past_tense}.`
  },
  {
    id: 'detective-mystery',
    title: 'Detective Mystery',
    theme: 'Mystery',
    template: `Detective {name} was investigating a {adjective} case in {place}. Someone had stolen the {adjective} {noun} from the museum! There were {number} {plural_noun} scattered everywhere. "{exclamation}!" exclaimed the detective. "This villain is {adverb} clever!" Following the clues, they {verb_past_tense} to a {adjective} warehouse where a {adjective} {noun} was {verb_ing}. The thief tried to {verb} away, but Detective {name} was too {adjective}. Using their trusty {noun}, they caught the criminal {adverb}.`
  },
  {
    id: 'cooking-show',
    title: 'Cooking Show Disaster',
    theme: 'Comedy',
    template: `Welcome to "{adjective} Chef" with your host, {name}! Today we're making {adjective} {food}. "First," said {name}, "you need to {verb} the {plural_noun} {adverb}." But something went {adjective}! The {noun} started to {verb} all over the kitchen! "{exclamation}!" screamed the {adjective} assistant. "{number} {plural_noun} are on fire!" {name} quickly grabbed a {noun} and {verb_past_tense} towards the {place}. The audience was {verb_ing} with {emotion}. It was the most {adjective} cooking show ever!`
  },
  {
    id: 'superhero',
    title: 'Superhero Adventure',
    theme: 'Action',
    template: `In the {adjective} city of {place}, a new superhero emerged named {name}! Their special power was the ability to {verb} with incredible {adjective} strength. One day, a {adjective} villain appeared with {number} {plural_noun} and began {verb_ing} the city! "{exclamation}!" shouted {name}, putting on their {adjective} {noun}. They {verb_past_tense} {adverb} through the streets, saving {plural_noun} and stopping the {adjective} villain. The mayor gave them a giant {noun} as a reward!`
  },
  {
    id: 'time-machine',
    title: 'Time Machine',
    theme: 'Sci-Fi',
    template: `Scientist {name} had finally built a {adjective} time machine in their {place}. "{exclamation}!" they shouted with {emotion}. "It's time to {verb} through time!" They set the dial to {number} years in the past and pressed the {adjective} {noun}. Suddenly, everything started {verb_ing} {adverb}. When they arrived, there were {plural_noun} everywhere! A {adjective} dinosaur was {verb_ing} right towards them! {name} quickly grabbed their {noun} and {verb_past_tense} back to the time machine.`
  },
  {
    id: 'concert',
    title: 'Rock Concert',
    theme: 'Music',
    template: `The {adjective} rock band "{name} and the {plural_noun}" was performing at {place} tonight. {number} fans were {verb_ing} {adverb} in excitement. The lead singer grabbed the {noun} and started to {verb} on stage. "{exclamation}!" they screamed into the microphone. The {adjective} crowd went wild! Suddenly, a {adjective} {noun} fell from the ceiling and landed on the {adjective} drummer. Everyone {verb_past_tense} in shock, but the show must go on!`
  },
  {
    id: 'restaurant',
    title: 'Restaurant Chaos',
    theme: 'Comedy',
    template: `At the {adjective} restaurant "{place}," chef {name} was preparing their famous {food}. But tonight was {adjective}! A customer ordered {number} {plural_noun} and wanted them {verb_past_tense} {adverb}. "{exclamation}!" yelled the {adjective} waiter. "The {noun} is {verb_ing}!" Chef {name} grabbed a {noun} and started to {verb} frantically. {plural_noun} were flying everywhere! By the end of the night, everyone was {adjective} but the food was absolutely {adjective}.`
  },
  {
    id: 'dream',
    title: 'Strange Dream',
    theme: 'Fantasy',
    template: `Last night, I had the most {adjective} dream! I was in {place} with my friend {name}, and we could {verb} like {plural_noun}. Everything was {adjective} and {color}! There were {number} {plural_noun} {verb_ing} in the sky. "{exclamation}!" I said. "This is {adverb} {adjective}!" Suddenly, a giant {noun} appeared and started to {verb}. We had to {verb} {adverb} to escape! When I woke up, my {noun} was still {verb_ing}.`
  },
  {
    id: 'pirate',
    title: 'Pirate Treasure',
    theme: 'Adventure',
    template: `Captain {name} sailed the {adjective} seas searching for treasure. Their ship, "The {adjective} {noun}," had {number} {plural_noun} on board. "Land ho!" shouted the {adjective} parrot. They arrived at {place} and saw a {adjective} map. "{exclamation}!" yelled the captain. "X marks the spot where we must {verb}!" They {verb_past_tense} {adverb} until they found a chest full of {plural_noun}. The crew {verb_past_tense} with {emotion}!`
  },
  {
    id: 'school',
    title: 'School Day',
    theme: 'Comedy',
    template: `It was a {adjective} day at {place} School. My friend {name} and I had to {verb} for our {adjective} test. But we forgot our {plural_noun}! "{exclamation}!" whispered {name}. "The teacher is {verb_ing} this way!" We {adverb} grabbed a {noun} and started to {verb}. The {adjective} principal caught us with {number} {plural_noun} in our backpacks. We had to {verb} in detention for being so {adjective}!`
  },
  {
    id: 'wizard',
    title: 'Wizard School',
    theme: 'Fantasy',
    template: `At the {adjective} Wizard Academy in {place}, young wizard {name} was learning to {verb} spells. Their {adjective} wand was made from {number} {plural_noun}. In potion class, they mixed together {adjective} {noun} with {color} liquid. "{exclamation}!" shouted the professor. "Your potion is {verb_ing}!" Suddenly, {name} started to {verb} {adverb}. They had accidentally created a spell that turned everyone into {plural_noun}!`
  },
  {
    id: 'zoo',
    title: 'Zoo Escape',
    theme: 'Adventure',
    template: `At the {place} Zoo, zookeeper {name} noticed something {adjective}. The {animal} had escaped! Along with {number} {plural_noun}! "{exclamation}!" they shouted. "We need to {verb} quickly!" The {adjective} animals were {verb_ing} {adverb} through the city. {name} grabbed a {noun} and {verb_past_tense} after them. Citizens were screaming as {plural_noun} ran down the streets. Finally, using {adjective} {food}, they lured the animals back to the {adjective} zoo.`
  },
  {
    id: 'camping',
    title: 'Camping Trip',
    theme: 'Adventure',
    template: `{name} and I went camping in the {adjective} forest near {place}. We brought {number} {plural_noun} and a {adjective} tent. As we were {verb_ing} our fire, we heard a {adjective} sound! "{exclamation}!" I whispered. "What was that?" A {adjective} {animal} appeared from behind a {noun}! It started to {verb} {adverb} towards our {food}. {name} bravely grabbed a {noun} and we {verb_past_tense} into the tent, {verb_ing} with fear!`
  },
  {
    id: 'robot',
    title: 'Robot Rebellion',
    theme: 'Sci-Fi',
    template: `In the year {number}, inventor {name} created the most {adjective} robot in {place}. It could {verb} and even {verb} like a human! But something went {adjective}. The robot started {verb_ing} {adverb} and building {plural_noun}! "{exclamation}!" screamed {name}. "My {noun} has gone haywire!" Soon, {number} robots were {verb_ing} through the city. {name} had to {verb} to the power source and shut down the {adjective} {noun} before it was too late!`
  },
  {
    id: 'sports',
    title: 'Championship Game',
    theme: 'Sports',
    template: `The {adjective} championship game at {place} was intense! Star player {name} had to {verb} the {noun} to win. There were only {number} seconds left! The crowd was {verb_ing} {adverb}. "{exclamation}!" shouted the coach. "{verb} those {plural_noun}!" {name} ran {adverb} across the field, dodging {adjective} opponents. They grabbed the {noun} and {verb_past_tense} it towards the goal. The {adjective} crowd went wild! They had won with their {adjective} skills!`
  },
  {
    id: 'haunted-house',
    title: 'Haunted House',
    theme: 'Horror',
    template: `{name} and their {adjective} friends dared to enter the haunted house on {place}. Inside, there were {number} {plural_noun} covered in {adjective} dust. "{exclamation}!" whispered {name}. "I heard a {noun} {verb_ing}!" Suddenly, a {adjective} ghost appeared and started to {verb} {adverb}! Everyone {verb_past_tense} towards the door, but it was locked! They had to find the {adjective} {noun} to escape. The {adjective} experience left them {verb_ing} with fear!`
  },
  {
    id: 'birthday',
    title: 'Birthday Party',
    theme: 'Comedy',
    template: `It was {name}'s {number}th birthday party at {place}! There were {adjective} {plural_noun} everywhere and a giant {noun} in the middle. "{exclamation}!" everyone shouted when {name} walked in. Time to {verb} the presents! The first gift was a {adjective} {noun} that could {verb}. Then came {number} {plural_noun} that were {verb_ing} {adverb}. The {adjective} cake exploded with {color} frosting! It was the most {adjective} birthday party ever!`
  },
  {
    id: 'jungle',
    title: 'Jungle Expedition',
    theme: 'Adventure',
    template: `Explorer {name} ventured deep into the {adjective} jungle of {place} searching for the legendary {noun}. Armed with only a {noun} and {number} {plural_noun}, they {verb_past_tense} through the {adjective} trees. "{exclamation}!" they cried, spotting a {adjective} {animal}! The creature was {verb_ing} {adverb} near a {adjective} temple. Inside, there were {plural_noun} made of solid {color} gold! {name} had to {verb} carefully to avoid the {adjective} traps!`
  },
  {
    id: 'laboratory',
    title: 'Mad Scientist',
    theme: 'Sci-Fi',
    template: `In a {adjective} laboratory in {place}, scientist {name} was conducting {adjective} experiments. They mixed {number} {plural_noun} with a {color} liquid. "{exclamation}!" they shouted. "It's {verb_ing}!" Suddenly, the {noun} began to {verb} {adverb}! A {adjective} explosion sent {plural_noun} flying everywhere. The experiment had created a formula that could make people {verb} like {animal}s! {name} knew they had to {verb} this discovery {adverb} before it fell into the wrong hands!`
  },
  {
    id: 'dance',
    title: 'Dance Competition',
    theme: 'Music',
    template: `The {adjective} dance competition at {place} was about to begin! Dancer {name} was ready to {verb} their {adjective} routine. They wore a {color} {noun} and had practiced {number} hours. "{exclamation}!" said their coach. "Remember to {verb} {adverb}!" The music started and {name} began {verb_ing} across the stage. The judges watched the {plural_noun} move. The {adjective} performance ended with a spectacular {noun} that made everyone {verb}!`
  },
  {
    id: 'invention',
    title: 'Crazy Invention',
    theme: 'Comedy',
    template: `Inventor {name} unveiled their latest creation at {place}: a {adjective} machine that could {verb}! It was made from {number} {plural_noun} and a {adjective} {noun}. "{exclamation}!" announced {name}. "Watch as it {verb}s {adverb}!" But when they pressed the button, the machine started {verb_ing} uncontrollably! {plural_noun} shot out in all directions! The {adjective} crowd had to {verb} for cover. Despite the chaos, everyone agreed it was the most {adjective} invention they'd ever seen!`
  },
  {
    id: 'garden',
    title: 'Magic Garden',
    theme: 'Fantasy',
    template: `In the {adjective} garden behind {place}, {name} discovered {number} {adjective} {plural_noun} that could talk! "{exclamation}!" said the {color} flower. "We need your help to {verb}!" A {adjective} {animal} had been {verb_ing} through the garden every night. {name} decided to {verb} {adverb} and catch the creature. Using a {noun} as bait, they waited. Finally, the {adjective} animal appeared and started to {verb}. It turned out it just wanted to be friends!`
  },
  {
    id: 'movie-set',
    title: 'Movie Set Mayhem',
    theme: 'Comedy',
    template: `On the {adjective} movie set in {place}, director {name} was filming their masterpiece. The star had to {verb} {adverb} while holding {number} {plural_noun}. "{exclamation}!" yelled {name}. "More {emotion}!" But the {adjective} {noun} broke, causing the entire scene to {verb}. The {adjective} actor tripped over {plural_noun} and fell into a {adjective} {noun}. The crew {verb_past_tense} with laughter. It was going to be the most {adjective} movie ever made!`
  }
];

export const wordTypes = {
  noun: 'A person, place, or thing (e.g., cat, table, house)',
  verb: 'An action word (e.g., run, jump, eat)',
  adjective: 'A describing word (e.g., funny, blue, tall)',
  adverb: 'Describes how something is done (e.g., quickly, loudly)',
  plural_noun: 'More than one thing (e.g., dogs, cars, books)',
  place: 'A location (e.g., Paris, the park, school)',
  name: 'A person\'s name (e.g., Sarah, Bob)',
  animal: 'Any animal (e.g., elephant, penguin, dragon)',
  food: 'Something to eat (e.g., pizza, cookies)',
  color: 'Any color (e.g., red, purple, sparkly)',
  number: 'Any number (e.g., 42, 100)',
  exclamation: 'An exclamation (e.g., Wow!, Oh no!, Yikes!)',
  emotion: 'A feeling (e.g., joy, excitement, fear)',
  verb_ing: 'Action ending in -ing (e.g., running, dancing)',
  verb_past_tense: 'Past tense action (e.g., walked, jumped)'
};
