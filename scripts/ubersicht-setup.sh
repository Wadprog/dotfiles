#!/bin/bash

# Get the absolute path of the directory where the script is located
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DOTFILES_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"

. "$SCRIPT_DIR/utils.sh"

UBERSICHT_DIR="$DOTFILES_DIR/ubersicht"
WIDGETS_DIR="$HOME/Library/Application Support/Übersicht/widgets"

# These links are not in symlinks.conf because symlink.sh deletes existing
# files when overwriting, whereas these must be backed up first.
link_with_backup() {
    local source=$1
    local target=$2

    if [ ! -f "$source" ]; then
        error "Source file not found: $source"
        return 1
    fi

    if [ -L "$target" ]; then
        if [ "$(readlink "$target")" = "$source" ]; then
            warning "Symbolic link already exists: $target"
            return 0
        fi
        info "Replacing link to $(readlink "$target")"
        rm "$target" || return 1
    elif [ -e "$target" ]; then
        local backup
        backup="$target.backup.$(date +%Y%m%d_%H%M%S)"
        if [ -e "$backup" ]; then
            error "Backup already exists: $backup"
            return 1
        fi
        mv "$target" "$backup" || return 1
        warning "Backed up existing file: $backup"
    fi

    ln -s "$source" "$target" || return 1
    success "Created symbolic link: $target"
}

setup_ubersicht() {
    local status=0
    local widget

    info "Linking Übersicht widgets..."
    mkdir -p "$WIDGETS_DIR" "$HOME/.config" || return 1

    for widget in "$UBERSICHT_DIR"/widgets/*.jsx; do
        link_with_backup "$widget" "$WIDGETS_DIR/$(basename "$widget")" || status=1
    done
    # A folder widget is linked as <folder>.jsx, which is the name Übersicht uses as its ID
    for widget in "$UBERSICHT_DIR"/widgets/*/index.jsx; do
        [ -e "$widget" ] || continue
        link_with_backup "$widget" "$WIDGETS_DIR/$(basename "$(dirname "$widget")").jsx" || status=1
    done
    link_with_backup "$UBERSICHT_DIR/config/pr-widget.json" "$HOME/.config/pr-widget.json" || status=1

    # Übersicht only picks up new symlinks when it starts
    info "Restart Übersicht if it is running to load newly linked widgets."
    return $status
}

if [ "$(basename "$0")" = "$(basename "${BASH_SOURCE[0]}")" ]; then
    setup_ubersicht
fi
