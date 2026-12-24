# Complétion bash de cadenas. Installation : voir le README.
# Compatible avec bash 3.2, celui de macOS.

_cadenas() {
  local cur=${COMP_WORDS[COMP_CWORD]} prev=${COMP_WORDS[COMP_CWORD-1]}
  local command='' options='' i
  COMPREPLY=()

  for ((i = 1; i < COMP_CWORD; i++)); do
    case ${COMP_WORDS[i]} in
      lock | encrypt | unlock | decrypt | verify | rekey | passphrase) command=${COMP_WORDS[i]}; break ;;
    esac
  done

  case $prev in
    -o | --output | --password-file | --new-password-file) _cadenas_files ''; return ;;
    --lang) COMPREPLY=($(compgen -W 'fr en' -- "$cur")); return ;;
    -w | --words) return ;;
  esac

  if [[ -z $command && $cur != -* ]]; then
    COMPREPLY=($(compgen -W 'lock unlock verify rekey passphrase' -- "$cur"))
    return
  fi

  if [[ $cur == -* ]]; then
    case $command in
      lock | encrypt) options='--output --force --age --hide-name --password-file --password-stdin --help' ;;
      unlock | decrypt) options='--output --force --password-file --password-stdin --help' ;;
      verify) options='--password-file --password-stdin --help' ;;
      rekey) options='--password-file --password-stdin --new-password-file --help' ;;
      passphrase) options='--words --lang --help' ;;
      *) options='--help --version' ;;
    esac
    COMPREPLY=($(compgen -W "$options" -- "$cur"))
    return
  fi

  case $command in
    lock | encrypt) _cadenas_files '' ;;
    unlock | decrypt | verify | rekey) _cadenas_files encrypted ;;
  esac
}

# Fichiers et dossiers ; avec « encrypted », seulement les .cadenas et .age.
_cadenas_files() {
  local file
  compopt -o filenames 2>/dev/null
  while IFS= read -r file; do
    if [[ -z $1 || -d $file || $file == *.cadenas || $file == *.age ]]; then
      COMPREPLY+=("$file")
    fi
  done < <(compgen -f -- "$cur")
}

complete -F _cadenas cadenas
