# AI Use Compass – web page

This branch holds the web page published at
https://eldenax.github.io/ai-use-compass/ and the maintainer script that keeps
the Claude Code plugin's texts in step with it. The plugin itself is on the
`main` branch.

`index.html` is the source of truth. After changing its texts or norms, run
the script and commit the result to `main`:

```
node scripts/extract-texts.js index.html > texts.md
```

then copy `texts.md` to `skills/ai-use-compass/references/texts.md` on
`main`, raise the version in `.claude-plugin/plugin.json`, and push.
