# AI Use Compass

For anyone writing an article, an assignment or a thesis, or working on a
research or development project. Choose the AI tools you used and what you
used them for, and place each use by who did the thinking and how openly it
is reported. The compass checks each use against suggested norms for
sustainable AI use, gives you reflection questions, and writes an AI use log
and a journal AI declaration in English, Norwegian or Swedish.

It comes in two forms with the same questions, norms and wording.

## Web page

Open **https://eldenax.github.io/ai-use-compass/** in any browser. Nothing is
sent anywhere; your choices are saved only in your browser.

To set it up for an institution, open *Set up for your institution*, enter
the name and preferred tools, and share the setup link.

## Claude Code plugin

```
/plugin marketplace add eldenax/eldenax-claude-plugins
/plugin install ai-use-compass@eldenax
```

Then ask, for example, "Write an AI declaration for my article" or
"Lag en KI-erklæring for artikkelen min". Claude asks the same questions as
the web page and writes the log and the declaration.

## For maintainers

`index.html` is the source of truth. After changing its texts or norms, run

```
node scripts/extract-texts.js index.html > skills/ai-use-compass/references/texts.md
```

so the plugin uses the same wording as the page.

## License

MIT
