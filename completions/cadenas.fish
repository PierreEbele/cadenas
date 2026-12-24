# Complétion fish de cadenas. Installation : voir le README.

# Dossiers, et fichiers .cadenas ou .age seulement.
function __cadenas_encrypted_files
    __fish_complete_path (commandline -ct) | string match -re '(?:/|\.cadenas|\.age)(?:\t|$)'
end

set -l commands lock encrypt unlock decrypt verify rekey passphrase

complete -c cadenas -f
complete -c cadenas -n "not __fish_seen_subcommand_from $commands" -a lock -d 'Encrypt files or a folder'
complete -c cadenas -n "not __fish_seen_subcommand_from $commands" -a unlock -d 'Decrypt .cadenas or .age files'
complete -c cadenas -n "not __fish_seen_subcommand_from $commands" -a verify -d 'Check a file and its password'
complete -c cadenas -n "not __fish_seen_subcommand_from $commands" -a rekey -d 'Change the password of a file'
complete -c cadenas -n "not __fish_seen_subcommand_from $commands" -a passphrase -d 'Generate a random passphrase'
complete -c cadenas -s h -l help -d 'Show the help'
complete -c cadenas -n "not __fish_seen_subcommand_from $commands" -s v -l version -d 'Show the version'

complete -c cadenas -n '__fish_seen_subcommand_from lock encrypt' -F
complete -c cadenas -n '__fish_seen_subcommand_from lock encrypt' -l age -d 'Encrypt in the age format'
complete -c cadenas -n '__fish_seen_subcommand_from lock encrypt' -l hide-name -d 'Hide the file name'
complete -c cadenas -n '__fish_seen_subcommand_from unlock decrypt verify rekey' -a '(__cadenas_encrypted_files)'

complete -c cadenas -n '__fish_seen_subcommand_from lock encrypt unlock decrypt' -s o -l output -r -F -d 'Output file'
complete -c cadenas -n '__fish_seen_subcommand_from lock encrypt unlock decrypt' -s f -l force -d 'Overwrite the output file'
complete -c cadenas -n '__fish_seen_subcommand_from lock encrypt unlock decrypt verify rekey' -l password-file -r -F -d 'Read the password from a file'
complete -c cadenas -n '__fish_seen_subcommand_from lock encrypt unlock decrypt verify rekey' -l password-stdin -d 'Read the password from standard input'
complete -c cadenas -n '__fish_seen_subcommand_from rekey' -l new-password-file -r -F -d 'Read the new password from a file'

complete -c cadenas -n '__fish_seen_subcommand_from passphrase' -s w -l words -x -d 'Number of words'
complete -c cadenas -n '__fish_seen_subcommand_from passphrase' -l lang -x -a 'fr en' -d 'Language of the words'
