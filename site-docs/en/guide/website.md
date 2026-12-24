# Use the website

Address: **[getcadenas.com](https://getcadenas.com/)**

## Encrypt a file

1. Drop a file, several files or a whole folder. Several files or a folder
   are bundled into a `.zip` archive before being encrypted.
2. Enter a password, or click **Generate a passphrase** to get one made of 6
   random words.
3. Download the result: `report.pdf` becomes `report.pdf.cadenas`.

## Decrypt a file

Drop the `.cadenas` or `.age` file, type the password, download the original
file. cadenas recognizes on its own whether a file needs encrypting or
decrypting.

You can also drop several files encrypted with the same password: they are
decrypted in one go and bundled into a `.zip` archive. If one of them fails,
cadenas says which one.

If the password is wrong, or if the file was modified or truncated, cadenas
says so and produces no file.

::: tip Received an encrypted file?
The page **[getcadenas.com/#decrypt](https://getcadenas.com/#decrypt)** does
only one thing: open encrypted files. It is the address to give your
recipient (see [Send an encrypted file](./sharing)).
:::

## Encrypt a text

For a code, a login or a note, there is no need to create a file: click **Write
a text**. cadenas gives you a block of encrypted text to paste into an email or
a chat.

To open it, your recipient goes to
[getcadenas.com/#decrypt](https://getcadenas.com/#decrypt), clicks **Paste an
encrypted message** and types the password. The message is in the age format:
saved to a file, it also opens with `cadenas unlock` or `age -d`.

## Offline and installation

After a first visit, **the website works offline**. It can also be installed
like an app: browser menu, then "Install cadenas" or "Add to Home Screen".

Once installed on Chrome or Edge, cadenas appears in "Open with" for `.cadenas`
and `.age` files.

## Large files

There is no fixed limit: files are processed in 64 KiB chunks. Results larger
than 256 MiB are never kept in memory: Chrome and Edge write them straight to
disk, Firefox and Safari download them as they go.

## Language

The website is in English, French, Spanish or German, depending on the browser
language. The list at the bottom of the page changes it. In Spanish and German,
generated passphrases use English words.

## Check that nothing is sent

The page forbids itself any network connection, through its Content Security
Policy (`connect-src 'none'`). To see it for yourself:

- open the browser's developer tools, **Network** tab, then encrypt a file:
  no request goes anywhere but the website's address, which only loads its
  own scripts;
- or turn off the Internet after the first visit: the website keeps working.

Automated tests check this restriction in Chromium, Firefox and WebKit on
every code change. The protections are detailed in the
[assurance case](/en/reference/assurance).
