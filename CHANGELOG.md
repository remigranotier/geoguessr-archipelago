# 0.2.6

This release includes:
- geoguessr-archipelago extension v0.2.6
- Geoguessr apworld v0.2.2

## Bugfixes

- Fixed Next medal panel disappearing on load (#65)
- Fixed typo in tips (#66)
- Fixed refused connections on other hosts than archipelago.gg (#67)

# 0.2.5

This release includes:
- geoguessr-archipelago extension v0.2.5
- Geoguessr apworld v0.2.2

## Features
- Adds sending death link on 0 score (#63)

## Bugfixes
- Fixes a platinum medal displayed when not collectible (#61)
- Some balancing fixes (#62)
- Fixes geoguessr GUI update (#64)

# 0.2.4

This release includes:
- geoguessr-archipelago extension v0.2.4
- Geoguessr apworld v0.2.2

## Features
- Add an icon to replace 5K text (#60)

## Bugfixes
- Fixes a connection issue on self-hosted games (#59)

# 0.2.3

This release includes:
- geoguessr-archipelago extension v0.2.3
- Geoguessr apworld v0.2.2

## Features
- Added SVG icons for medals (#56)
- Make client tab more beautiful (#57)

## Bugfixes
- Fixed default maps sent during game (#55)
- Fixed display of hints in french (#55)
- Fixed various small balancing issues (#55)
- Fixed class names that changed (#58)
- Fixed clarity of remaining locations and collected medals (#56)

# 0.2.2

This release includes:
- geoguessr-archipelago extension v0.2.2
- Geoguessr apworld v0.2.1

## Features
- Added disclaimer about extension auto-updates (#52)
- Added new maps at game start, to fix early BK (#54)

## Bugfixes
- Fixed default values for YAML generator (#53)

# 0.2.1

This release includes:
- geoguessr-archipelago extension v0.2.1
- Geoguessr apworld v0.2.0

## Bugfixes
- Fixed a missing translation for continent locked (#50)
- Fixed a compatibility issue for games created in 0.1.1 (#51)

# 0.2.0

This release includes:
- geoguessr-archipelago extension v0.2.0
- Geoguessr apworld v0.2.0

## Features
- Added DeathLink enabled parameter (#44)
- Added a Retry button in-game (#46)
- Added option groups for clarity in YAML generation (#47)
- Added new translations and tips (#48)
- Added new hint filler item and hint table (#49)

## Bugfixes
- Fixed status display component overwriting statuses not voluntarily (#43)
- Fixed Firefox extension statuses (#43)
- Fixed default presets accessible countries number too high for balance (#45)

# 0.1.1

This release includes:
- geoguessr-archipelago extension v0.1.1
- Geoguessr apworld v0.1.1

## Features
- Added Chrome extension links (#42)
- Added some better documentation on options (#42)

## Bugfixes
- Fixed Turkiye map overlay not working (#42)
- Fixed connection display issues (#42)

# 0.1.0

This release includes:
- geoguessr-archipelago extension v0.1.0 
- Geoguessr apworld v0.1.0

## Features
- Add zoom item for 25k score logic (#3)
- Colorful text client (#4)
- Add sound effects on events (#5)
- Trigger win when goal condition reached (#9)
- Adapt row background color to logic state (#10)
- Added installation steps in README (#11)
- Add the questionable tip filler item and add browser notifications for tips (#12)
- Made the medal count goal possible to use (#15)
- Add i18n labels (#16)
- Only display maps if something is unlocked (#18)
- Add all countries maps (#19)
- Add a volume bar (#20)
- Add a manual submission of game/challenge form (#21)
- Add checks for continent unlock before unlocking a map (#22)
- Add a difficulty option affecting country drawing (#25)
- Store game state in local storage and unsync locations/scores (#26)
- Add a small goal tracker (#27)
- Add debug buttons (#28)
- Add missing docs for tests (#29)
- Only embed useful maps in save data (#30)
- Separate maps by continent (#31)
- Add a How to Play tab (#32)
- Add a YAML generation page (#33)
- Display the next medal to get on geoguessr tab when playing (#34)
- Add threshold balancing for several countries (#36)
- Add a decently sized list of tips in english and french (#38)
- Add some presets (#39)
- Add option to customize the scaling of thresholds (#41)

## Bugfixes
- Added error log on game generation failure (#6)
- Fixed logs not working on chrome (#7)
- Lint code (#8)
- Fixed extra logs and sounds when connecting or re-connecting (#13)
- Fixed item 0 having no name (#14)
- Fixed service worker going off after a while (#17)
- Fixed HTML placeholders still present on client tab (#23)
- Fixed light mode by removing it (#24)
- Fixed color conditions with 5k and include_platinums options (#34)
- Fixed chrome not accepting certain patterns in web_accessible_resources (#37)
- Fixed some minor issues and reconnect on service-worker restart (#40)