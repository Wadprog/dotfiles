# Dotfiles

Personal macOS development environment configuration files and setup scripts.

## Features

- **Automated Setup**: One-command installation for a fresh Mac
- **Package Management**: Homebrew with Brewfile for reproducible installs
- **Terminal**: Alacritty with custom configuration
- **Shell**: Zsh with zsh4humans framework for better UX
- **Modular Scripts**: Organized installation scripts for easy maintenance
- **Safe Installation**: Automatic backups of existing configurations

## Quick Start

### Fresh Installation

On a fresh Mac, run:

```bash
git clone https://github.com/YOUR_USERNAME/dotfiles.git ~/.dotfiles
cd ~/.dotfiles
./install.sh
```

The script will:
1. Install Homebrew (if not present)
2. Install all packages from Brewfile
3. Install zsh4humans
4. Create backups of existing configs
5. **Symlink** configurations (not copy - changes sync automatically!)
6. Set zsh as default shell

### How Symlinks Work

This dotfiles setup uses **symbolic links (symlinks)** instead of copying files. This means:

- `~/.zshrc` → points to `~/.dotfiles/.zshrc`
- `~/.p10k.zsh` → points to `~/.dotfiles/.p10k.zsh`
- `~/.logo.txt` → points to `~/.dotfiles/.logo.txt`
- `~/.config/alacritty/alacritty.toml` → points to `~/.dotfiles/config/alacritty/alacritty.toml`

**Benefits:**
- Edit any config file and changes are automatically in your git repo
- Keep your dotfiles in sync across machines
- No need to manually copy files back and forth
- Your Powerlevel10k customizations are portable!

**Important:** When you edit these files, you're actually editing the files in your dotfiles repo. Don't forget to commit and push your changes!

### What Gets Installed

**CLI Tools:**
- git, zsh, neovim, wget, curl
- eza (modern ls replacement)
- fzf (fuzzy finder)
- bat (better cat)
- ripgrep, fd (fast search tools)
- nvm (Node version manager)
- docker, docker-compose

**Applications:**
- Alacritty (terminal emulator)
- Visual Studio Code
- Docker Desktop

**Fonts:**
- MesloLGS Nerd Font

## File Structure

```
dotfiles/
├── install.sh              # Main installation script
├── Brewfile               # Homebrew packages
├── .zshrc                 # Zsh configuration
├── .p10k.zsh              # Powerlevel10k theme configuration
├── .logo.txt              # Terminal startup logo
├── config/
│   └── alacritty/
│       └── alacritty.toml # Alacritty terminal config
└── scripts/
    ├── utils.sh           # Utility functions
    ├── brew.sh            # Homebrew setup
    ├── symlink.sh         # Symlink configurations
    └── macos.sh           # macOS system preferences (optional)
```

## Configuration Files

### Zsh (.zshrc)

Using zsh4humans framework which provides:
- Fast startup time
- Command auto-suggestions
- Syntax highlighting
- Fuzzy file completion with fzf
- Git integration
- **Powerlevel10k theme** (pre-configured)

Custom additions:
- NVM integration
- Eza aliases for better file listing
- Useful functions (e.g., `md` to mkdir and cd)

### Powerlevel10k (.p10k.zsh)

Powerlevel10k is a fast and customizable prompt theme included with zsh4humans.

Your custom configuration is saved in `.p10k.zsh`. To reconfigure your prompt:
```bash
p10k configure
```

The symlinked file means your prompt settings are version-controlled and portable across machines!

### Alacritty

Custom terminal configuration featuring:
- 70% opacity with blur effect
- Custom blue/orange color scheme
- MesloLGS Nerd Font
- Optimized padding and appearance

### Übersicht widgets

Desktop widgets for [Übersicht](https://tracesof.net/uebersicht/), stored in `ubersicht/`:

- `widgets/github-prs/`: open GitHub PRs to review and your own (uses `gh`)
- `widgets/calender.jsx`: today's calendar events (uses `icalBuddy`)
- `widgets/today/`: small GTD system: Today, Inbox, Plan and Week tabs (see below)
- `lib/`: code shared by the widgets: `settings.js` (font, size, default theme, paths), `theme.js`, `components.js`, `storage.js`, `card.js` and `position.js` (drag to move)
- `styles/`: CSS (`className`) for the single-file widgets, plus the shared `base.js`; folder widgets keep their own `styles.js`
- `config/theme.json`: the flavour and colors (accent, danger, warning, success, info) of every widget, linked to `~/.config/ubersicht-theme.json`
- `config/pr-widget.json`: PR widget repo picks and position, linked to `~/.config/pr-widget.json`

**Dependencies** (all in `homebrew/Brewfile`): `ubersicht`, `gh`, `ical-buddy`,
`reminders-cli` (tap `keith/formulae`) and `jq`. The weekly review also needs [Claude Code](https://claude.com/claude-code). The widgets
call `/opt/homebrew/bin` directly, so they need an Apple Silicon Mac.

**Install on a new Mac** (`./install.sh` also covers steps 1 and 3), from the repo root:

1. `brew install --cask ubersicht && brew install gh jq ical-buddy keith/formulae/reminders-cli`
2. `gh auth login`
3. `./scripts/ubersicht-setup.sh`
4. Open Übersicht, or restart it if it was already running, and allow calendar access when prompted.

#### Today widget (GTD)

Everything syncs through iCloud, so it also shows on your iPhone:

- **Inbox**: the Reminders list `Inbox`. Capture items from the widget or the phone. **Expand** opens a
  large panel with notes, due date and tag (saved as a last `#tag` line), and complete, delete and open buttons.
- **Plan**: pick an Inbox item or Linear issue, then a day. It becomes an all-day event in the iCloud
  calendar `Tasks`, and the reminder is completed.
- **Today**: today's tasks, unfinished earlier ones and upcoming deadlines (school, Linear, reminders).
- **Week**: an AI note written by `ubersicht/scripts/weekly-review.sh` every Sunday at 15:00.

The setup script creates `Inbox` and `Tasks` if missing and installs the launchd agent. The school
calendar name is `SCHOOL_CAL` in `ubersicht/scripts/gtd-data.sh`.

**Linear:** put `LINEAR_API_KEY=...` in `~/.config/today-widget.env` and run `chmod 600` on it.

**Permissions:** click Regenerate in the Week tab once and allow the Calendar and Reminders prompts.
Scheduled runs need their own permission, and may ask again after a Homebrew upgrade.

**Privacy:** the review sends event, task, reminder and issue titles with their times to Claude, from
all calendars. Notes, locations and attendees are left out. The widget itself shows the notes of Inbox items only. Never commit `~/.config/today-widget*`.

To add a widget, put `<name>.jsx` or `<name>/index.jsx` in `widgets/`, import shared code from `../lib/`, rerun the
setup script and restart Übersicht. Wrap the content in `<Card position={state} onMove={...}
preferences={...}>` to get the shared theme, the position, the ⠿ drag grip and the right-click menu.

**Settings:** right-click a widget. **Theme** applies to every widget, and **Preferences** (if the widget has
any) only to that one. Changes are saved right away.

The setup script is safe to rerun. It backs up existing files with a
`.backup.YYYYMMDD_HHMMSS` suffix before linking. Saving settings in the PR widget
edits `ubersicht/config/pr-widget.json` in this repo. If you move the repo, rerun the script.

## Optional: macOS System Preferences

To configure macOS system preferences (UI/UX, Finder, Dock, etc.), run:

```bash
./scripts/macos.sh
```

This will configure settings like:
- Fast keyboard repeat rate
- Show all file extensions in Finder
- Auto-hide Dock
- Enable tap-to-click
- And more...

**Note:** Some changes require logout/restart to take effect.

## Customization

### Adding More Packages

Edit `Brewfile` and add packages:

```ruby
# CLI tool
brew "package-name"

# GUI application
cask "application-name"

# Font
cask "font-name"
```

Then run:
```bash
brew bundle --file=~/dotfiles/Brewfile
```

### Modifying Shell Configuration

Your configuration files are **symlinked**, meaning `~/.zshrc` points directly to `~/.dotfiles/.zshrc`.

You can edit either location:
- `~/.zshrc` (in your home directory)
- `~/.dotfiles/.zshrc` (in your dotfiles repo)

Both point to the same file! Changes made to one are automatically reflected in the other.

Edit to customize:
- Aliases
- Functions
- Environment variables
- PATH additions

Changes take effect on new terminal sessions or run:
```bash
source ~/.zshrc
```

To commit your changes to git:
```bash
cd ~/.dotfiles
git add .zshrc
git commit -m "Update zsh config"
git push
```

## Maintenance

### Update Packages

```bash
brew update
brew upgrade
brew cleanup
```

### Update zsh4humans

```bash
z4h update
```

### Backup Current Configuration

Your configs are symlinked from the dotfiles directory, so they're already backed up in git. Commit changes:

```bash
cd ~/.dotfiles
git add .
git commit -m "Update configurations"
git push
```

## Troubleshooting

### NVM not working

Make sure NVM is installed via Homebrew:
```bash
brew install nvm
mkdir ~/.nvm
```

Then restart your terminal.

### Eza command not found

Install eza via Homebrew:
```bash
brew install eza
```

### Alacritty not using custom config

Check if config exists:
```bash
ls -la ~/.config/alacritty/alacritty.toml
```

If missing, rerun the install script or manually symlink:
```bash
ln -sf ~/.dotfiles/config/alacritty/alacritty.toml ~/.config/alacritty/alacritty.toml
```

### Shell not changed to zsh

Manually change shell:
```bash
chsh -s $(which zsh)
```

Then restart your terminal.

## Uninstall

To restore previous configurations:

1. Remove symlinks:
```bash
rm ~/.zshrc ~/.logo.txt
rm ~/.config/alacritty/alacritty.toml
```

2. Restore from backups (they have `.backup.YYYYMMDD_HHMMSS` suffix):
```bash
ls ~/*.backup.*
mv ~/.zshrc.backup.YYYYMMDD_HHMMSS ~/.zshrc
```

## License

MIT

## Credits

- [zsh4humans](https://github.com/romkatv/zsh4humans) - Zsh configuration framework
- [Homebrew](https://brew.sh/) - Package manager for macOS
- [Alacritty](https://alacritty.org/) - GPU-accelerated terminal emulator
