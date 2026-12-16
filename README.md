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

## What this plugin runs and sends

- **The skill** contains only instructions and text templates. It runs no
  code, installs nothing, starts no servers and sends no data anywhere of its
  own. It works on the answers you give Claude in the conversation.
- **The web page** is not part of the plugin. It runs only in your browser,
  makes no network requests, and stores your choices in your browser's local
  storage so they are still there next time. Use *Reset* on the page to
  clear them.

## For maintainers

The web page is the source of truth for the texts and norms. It lives on the
`gh-pages` branch, together with the instructions for regenerating
`skills/ai-use-compass/references/texts.md` from it.

## License

MIT
