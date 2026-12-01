# zsh Options
setopt HIST_IGNORE_ALL_DUPS

# Display logo
[ -f "$HOME/.logo.txt" ] && cat ~/.logo.txt

#export key for gpg
export GPG_TTY=$(tty)

#Custom zsh
[ -f "$HOME/.config/zsh/custom.zsh" ] && source "$HOME/.config/zsh/custom.zsh"

# Aliases
[ -f "$HOME/.config/zsh/aliases.zsh" ] && source "$HOME/.config/zsh/aliases.zsh"

# NVM Configuration
unset NPM_CONFIG_PREFIX  # Unset this to avoid conflicts with nvm
export NVM_DIR="$HOME/.nvm"
[ -s "/opt/homebrew/opt/nvm/nvm.sh" ] && \. "/opt/homebrew/opt/nvm/nvm.sh"  # This loads nvm
[ -s "/opt/homebrew/opt/nvm/etc/bash_completion.d/nvm" ] && \. "/opt/homebrew/opt/nvm/etc/bash_completion.d/nvm"  # This loads nvm bash_completion
# Unity CLI
. "/Users/wadsonvaval/.unity/env"
