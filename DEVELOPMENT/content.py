# Shared player-facing manuscript for the print and in-game editions.
pages = [
dict(id='cover', title='Echoes of the Deep', sub='The Hollow Crown', kicker='THE OFFICIAL PLAYER HANDBOOK', art='guild-splash.jpg', intro='Twelve quests. Four heroes. One kingdom in peril.', sections=[]),
dict(id='contents',title='The adventurer’s index',sub='A companion to the campaign',intro='Welcome to Raven’s Hollow. This handbook explains the rules without revealing the locations of secrets or the endings of quests.', sections=[]),
dict(id='begin',title='Your first expedition',sub='Beginner tutorial',intro='Malachar has a story to tell. Listen to his briefing, then prepare your party for the dark corridors ahead.',sections=[
('01 · Begin','Start or resume your campaign. Let the story finish, then choose Continue or Begin Quest when offered. Play in landscape for the best view.'),
('02 · Choose a hero','The Barbarian begins. Before committing an action or roll, choose an unused living hero if the interface allows it. Each living hero gets one turn each round.'),
('03 · Roll and explore','Tap DICE for movement, then use the arrows or Board view to plan a route. Approach a doorway, object or enemy.'),
('04 · Act and end','Choose a primary action, such as attacking or searching, then End turn. Repeat for the other heroes. The Dungeon Master controls enemies after your party has acted.')],note='You do not need to rush. Read the status bar, check the board and think before committing.'),
dict(id='controls',title='Reading the dungeon',sub='Controls and views',intro='The same adventure can be seen through a hero’s eyes or from the tactical board.',sections=[
('Hero portraits','Health is shown beneath each portrait. The highlighted hero is active; a check mark means the hero has finished their turn.'),
('DICE & movement','Roll movement once; the meter shows squares used and allowed. Turn left or right, move forward, or pick a discovered destination on the board.'),
('Board view','Pinch to zoom and drag to pan. Centre board returns to the active hero; Room names briefly labels revealed rooms. First person returns to the dungeon.'),
('Action buttons','Interact changes with nearby objects and enemies. Search room, Spells / Abilities, History and Menu are available when appropriate.')],note='A dimmed button means that action is not currently permitted. Check range, room clearance, remaining movement and action availability.'),
dict(id='heroes1',title='Steel and resolve',sub='The frontline',intro='Lead with a shield or a strong blade, and keep the party’s vulnerable members behind you.',heroes=[
('hero0.jpg','Barbarian','The vanguard · 8 starting HP','A powerful melee fighter with three base attack dice. Lead risky advances, protect weaker allies and concentrate damage on dangerous enemies.','Berserker Strike later adds two attack dice; Unyielding provides automatic protection.'),
('hero2.jpg','Dwarf','The engineer · 7 starting HP','A resilient warrior and the safest expert for disarming discovered traps. Take point when exploring suspicious floors and treasure rooms.','Stoneguard later improves defence; Hammerfall weakens an enemy’s ability to defend and move.')],sections=[],note='Starting health is shown for the first quest; earned bonuses and equipment can change the party’s stats.'),
dict(id='heroes2',title='Grace and sorcery',sub='The supporting heroes',intro='Use movement, precise attacks and magic to control difficult encounters.',heroes=[
('hero1.jpg','Elf','The skirmisher · 6 starting HP','A flexible melee hero. Use open routes to reach vulnerable foes or cover allies; avoid becoming separated when a room awakens.','Fleetfoot later grants extra movement; Precision Strike adds damage after a successful melee hit.'),
('hero3.jpg','Wizard','The spellcaster · 4 starting HP','Use ranged spells through a clear line of sight. Heal wounded heroes and freeze dangerous enemies. The Wizard can attempt trap disarming, but is fragile.','Arcane Focus later strengthens an offensive spell; Spell Recall recovers an eligible spent charge.')],sections=[],note='A healthy frontline is often the Wizard’s best defence.'),
dict(id='turns',title='The order of battle',sub='Rounds, movement and actions',intro='Every round is a sequence of decisions. Your heroes act, then the Dungeon Master acts.',sections=[
('Roll movement','The movement dice determine how many squares you may travel. Movement is orthogonal, never diagonal. Turning to inspect is free.'),
('Move with purpose','Walls, blocked doors and furnishings stop routes. Allies may step aside where possible; never finish on an occupied square. Unknown rooms must be revealed before routing farther.'),
('One primary action','Attack, cast a spell, search, open a chest, disarm, or operate a mechanism as allowed. Taking your action after rolling forfeits remaining movement; an action before rolling can leave movement available.'),
('End the turn','Finish explicitly. After all eligible living heroes finish, discovered active enemies move and attack automatically. Wait for their phase and cinematic sequences to finish.')],note='The safest habit: plan your destination and target before rolling or spending an action.'),
dict(id='combat',title='The crimson dice',sub='Attacking and defending',intro='Combat dice measure success, not a simple numerical total. Watch the faces and the result.',sections=[
('Attack','Move orthogonally adjacent for a melee strike. Tap Attack, choose a target and confirm. Spells use their own rules and range.'),
('Three faces of fate','Skulls are hits. Heroes defend with ivory hero shields; monsters defend with gold enemy shields. A normal combat die has three skulls, two hero shields and one enemy shield.'),
('Damage','Subtract the defender’s successful shields from the attacker’s skulls; never below zero. Hero attacks can gain a critical bonus after positive damage.'),
('Worked example','Three skulls against one enemy shield = two damage before special effects. No skulls means no ordinary hit; a full defence blocks it.')],note='Choose a target with a clear approach. Focus attacks on one threat rather than leaving several enemies alive.'),
dict(id='magic',title='The arcane arts',sub='The Wizard’s starting spellbook',intro='Magic works at range but requires an eligible target and clear sight. Diagonal spell sight is possible; walking diagonally is not.',sections=[
('Runeblast · unlimited','One attack die, range 3 squares. A reliable spell when limited charges should be conserved.'),
('Frostbind · 2 charges','Two attack dice, range 2. If it damages a surviving enemy, that enemy misses its next Dungeon Master turn. A blocked hit does not freeze.'),
('Lifeweave · 2 charges','Range 3; restore up to 3 HP to a living injured ally or yourself. Healing cannot revive the fallen.'),
('Learned spells','Later merchants and discoveries expand the spellbook. A spell’s own description gives range, charges and effect. Walls, closed doors and obstructing characters or solid objects can block sight.')],note='Limited spell charges refill for a new quest. Save Frostbind for the most dangerous surviving enemy.'),
dict(id='explore',title='A world behind the walls',sub='Exploration, objectives and secrets',intro='The dungeon is not only a battlefield. Listen, observe, revisit and investigate.',sections=[
('Doors and discovery','Open accessible doors from nearby. New rooms reveal their occupants; a preview down a corridor is not the same as discovering a room.'),
('Search room','Stand inside a revealed room that is clear of living enemies. Searching uses a primary action even if nothing is found. Repeat on later turns to investigate more possibilities.'),
('Observe the architecture','Fireplaces, carved panels, odd masonry and levers may conceal a route. Some passages connect faraway rooms; others hide rewards or danger.'),
('Follow the story','Read journals and optional scroll tables, review the Quest log and investigate locks. Keys, seals and quest items can be mandatory. Complete the listed objectives before attempting to escape.')],note='The board only shows revealed space. An unremarkable wall may be more interesting than it appears.'),
dict(id='traps',title='Treasure and treachery',sub='Chests, traps and keys',intro='Reward awaits the patient adventurer — but the most tempting chest may be the most dangerous.',sections=[
('Find traps','Search a cleared room for hidden threats. An armed floor trap can damage a hero and end their turn. Do not assume an unexplored square is safe.'),
('Disarm','Dwarf: guaranteed normal disarm. Wizard: 75% chance. Use Disarm trap while on or beside an eligible discovered trap. Failure can trigger it.'),
('Open and collect','Stand beside a chest in a clear room and use the available interaction. Locked chests may need a key. Collect each reward; uncollected rewards can be revisited.'),
('Room-local danger','Combat in a different room does not automatically block treasure or searching here. The room containing the object must be clear when the action requires it.')],note='Keep the Dwarf close when entering a new area. Collect and distribute useful gear before moving on.'),
dict(id='equipment',title='The adventurer’s pack',sub='Inventory and equipment',intro='Equipment changes your stats, not just your appearance. Inspect an item before you spend gold or equip it.',sections=[
('Inventory','Open the inventory icon and select a hero. Inspect item benefits, restrictions, equipment slots and backpack capacity. Gold belongs to the whole party.'),
('Weapons and shields','Weapons improve attack; shields improve defence. Two-handed weapons require the shield to be stowed. A change during combat may spend the primary action.'),
('Armour and accessories','Helmets, armour, robes, rings and amulets grant their listed upgrades when equipped; they are displayed in previews rather than applied to the animated outfit.'),
('Potions and transfers','A standard health potion restores up to 3 HP. Share supplies with eligible nearby allies. Use appropriate slots and make room before collecting more loot.')],note='A powerful two-handed weapon trades away shield defence. Compare both stats, not merely attack dice.'),
dict(id='abilities',title='Power earned in darkness',sub='Skills and progression',intro='The party develops new abilities at campaign milestones. Each named hero ability is normally available once per quest.',sections=[
('After Quest 3','Barbarian: Berserker Strike (+2 attack dice). Dwarf: Stoneguard (+2 defence until enemy phase ends). Elf: Fleetfoot (+3 movement after rolling, before stepping). Wizard: Arcane Focus (+1 offensive spell die).'),
('After Quest 7','Unyielding, Hammerfall, Precision Strike and Spell Recall add further options. Unyielding is automatic; others are triggered through the appropriate action.'),
('Use abilities carefully','Choose an offensive skill before attacking; Stoneguard consumes the primary action. Spell Recall restores one eligible spent charge. Read the ability text and watch the status line.'),
('Beyond the eighth quest','A new learned spell can restore an eligible fallen hero. It is limited and does not automatically restore their lost possessions.')],note='Do not spend every powerful ability in the first room. Save one for when an encounter turns against you.'),
dict(id='guild',title='Raven’s Hollow',sub='Your sanctuary between quests',art='guild-hall.jpg',intro='After a successful expedition, the Guild Hall is your chance to rest, invest and prepare.',sections=[
('Visit the merchants','Silas Blackwood supplies everyday items; Hadrik sells weapons and armour; the magic merchant supplies spells and potions. The Gilded Stranger offers rarer discoveries. Stock expands over the campaign.'),
('Prepare together','Review each hero’s health, gear and spellbook. Buy wisely with shared gold, equip upgrades and distribute potions. Hidden merchants may also appear in the dungeon.'),
('Advance the story','Choose Begin Quest when ready. Equipment, gold and learned spells carry forward; listen to each new briefing and completion narrative.')],note='Make a separate manual save at the Guild Hall before beginning every quest.'),
dict(id='saves',title='Preserve your adventure',sub='Menu, progress, saves and survival',intro='Use Menu whenever it is available. It pauses the normal expedition while you manage your campaign.',sections=[
('Save / load','Use a numbered save slot at a safe checkpoint. Autosave records progress; manual slots preserve chosen checkpoints. Loading replaces active progress. Saves belong to this browser/device.'),
('Progress and settings','Progress shows campaign milestones, party statistics, discoveries and the Quest log. Settings controls graphics, brightness and audio; Player guide opens this handbook.'),
('When a hero falls','A fallen hero cannot act. Recover their dropped belongings with an adjacent living hero where permitted. Recovery costs an action in combat; make space in the backpack.'),
('Defeat or victory','If all heroes fall, retry the quest or load a save. Fulfil objectives and escort living heroes to the exit. The final quest concludes with Malachar’s epilogue and a return to the menu.')],note='Never clear browser/site data if you want to keep your saves. New campaign resets active progress; save first.'),
dict(id='enemies1',title='Creatures of the dark',sub='Field bestiary · common threats',intro='Illustrated enemy archetypes are included as a field guide, not a list of encounters or locations.',enemy=[
('Goblin','Small and deceptive. Finish isolated foes quickly.'),
('Orc','A brutal melee opponent. Avoid unnecessary exposure.'),
('Skeleton','Undead swordsman. Do not neglect their numbers.'),
('Gravebound','Heavily corrupted undead; face with prepared heroes.'),
('Sentinel','Armoured guardian. Watch the battle’s special rules.'),
('Wraith','Unnatural foe. Check terrain and enemy warnings.')],sections=[],note='Enemy health, attack, defence and special behaviour vary by encounter. Watch the actual status and narration.'),
dict(id='enemies2',title='Beyond the torchlight',sub='Field bestiary · deeper dangers',intro='Greater threats await as the party descends. The bestiary intentionally leaves their names and locations a mystery.',enemy=[
('Stone guardian','Imposing construct. Respect marked danger zones.'),
('Cultist','Ritual magic and allies may complicate a fight.'),
('Revenant','A relentless undead threat. Use anti-undead bonuses.'),
('Corrupted knight','An armoured foe; exploit good positioning.'),
('Shadow mage','Watch spells, phases and summoned enemies.'),
('The crowned dead','A legendary danger. Listen to Malachar’s warnings.')],sections=[],note='Treat boss phases and marked tiles as meaningful warnings. Learn conditions before committing the party.'),
dict(id='tips',title='Secrets of survival',sub='Field advice',intro='The best adventurers know when to strike and when to stop.',sections=[
('Keep a formation','Use tough heroes in front, the Wizard behind. Do not leave injured companions alone or block escape routes.'),
('Trade actions efficiently','Attack an already-wounded enemy to remove its next turn. If threatened, attack before rolling and use movement afterwards where possible.'),
('Explore patiently','Roll near a door, look both ways, read the journal, search clear rooms and revisit unusual walls. Some dead ends reward curiosity.'),
('Prepare for guardians','Save a healing potion and a powerful skill for major battles. Pay attention to the floor, boss messages, prerequisites and the enemy phase.')],note='If a door will not open, read the current quest objectives. A missing key or seal is often the answer.'),
dict(id='quick',title='At a glance',sub='Quick reference',intro='Keep this page open beside you while you explore.',sections=[
('A hero turn','Choose hero → roll & move → primary action → End turn. Or act before rolling. All living heroes finish → Dungeon Master phase.'),
('Melee & magic','Melee: orthogonally adjacent. Magic: legal range and line of sight. Skulls = attack; matching shields = defence.'),
('Search & loot','Clear the relevant room → Search or approach treasure → inspect / disarm / open → collect. Dwarf 100%, Wizard 75% for normal disarm.'),
('Remember','Runeblast unlimited · Frostbind 2 uses/range 2 · Lifeweave 2 uses/range 3/+3 HP. Potions +3 HP. Save at the Guild Hall.')],note='Explore. Learn. Protect your companions. Return to Raven’s Hollow.'),
dict(id='back',title='The deep remembers.',sub='Echoes of the Deep · The Hollow Crown',art='guild-splash.jpg',intro='May the torchlight guide your way.',sections=[])
]
