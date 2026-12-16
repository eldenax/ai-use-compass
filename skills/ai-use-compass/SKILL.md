---
name: ai-use-compass
description: Guide the user through how they used generative AI in an article, thesis, assignment or project, place each use on two axes (ownership of the thinking and transparency), check it against suggested norms for sustainable AI use, ask reflection questions, and write an AI use log and a journal AI declaration in English, Norwegian or Swedish. Use when the user asks for an AI declaration, an AI statement, an AI use log or disclosure for a paper or thesis, or wants to reflect on or document their AI use. Norwegian triggers include "KI-erklæring", "KI-logg" and "erklæring om KI-bruk".
---

# AI Use Compass

This skill runs the AI Use Compass as a conversation. It uses the same
questions, scales, norms and wording as the web page, which ships with this
plugin as `index.html` at the plugin root and is published at
https://eldenax.github.io/ai-use-compass/.

All texts, norms and templates are in `references/texts.md`. Read it before
you start, and use its wording rather than your own: the log and declaration
must come out the same as the web page would produce them.

## Language

Work in the language the user writes in. The log and declaration exist in
English (`en`), Norwegian bokmål (`nb`) and Swedish (`sv`). If the user writes
in another language, run the conversation in that language and ask which of
the three the log and declaration should be in. The declaration may be in a
different language from the log (for example, a Norwegian log and an English
declaration for an English-language journal); ask when it is unclear.

## Rules

- Never invent a use, a tool or a score. Everything in the log and
  declaration must come from the user's answers.
- Ask few questions at a time. Group them as in the steps below.
- If the user pastes or attaches their manuscript, you may suggest which uses
  seem likely, but the user confirms them; you cannot see how they worked.
- Nothing needs to be saved or sent anywhere.

## Step 0: Institution (optional)

Ask once, briefly: which university or institution they are at, and whether
it recommends particular AI tools (for example Microsoft Copilot with an
institutional account). If they skip it, use the fallback texts in
`references/texts.md` for `{inst}` and `{pref}`. The user may also say they
do not want the sustainability norms; then skip every norm check below.

## Step 1: The work and the tools

Ask:

1. What they are working on: article or paper, assignment or thesis, research
   project, development or teaching project, or other work.
2. The title (optional).
3. Which AI tools they used. Offer the common ones as examples: Microsoft
   Copilot, ChatGPT, Claude, Gemini, Perplexity, NotebookLM, Grok, and
   accept any other.

If the institution has preferred tools and the user used none of them, say
so with the `nudge`-style message: the institution prefers those tools, so
consider switching for this work.

## Step 2: What they used AI for

Show the ten uses from `references/texts.md` as a numbered list and ask which
apply. More than one is normal.

## Step 3: Place each use

For each chosen use, ask for two scores from 0 to 100, and whether it
involved special categories of personal data (health, ethnicity, religion,
political views, sexual orientation, trade union membership, genetic or
biometric data, and the like):

- **Ownership:** 0 = AI does the thinking for me, 100 = I think, judge and
  verify.
- **Transparency:** 0 = hidden or undocumented, 100 = fully disclosed.

Help with the scale by giving its four bands (75–100, 50–74, 25–49, 0–24) and
what each means. If the user describes the use instead of giving a number,
suggest a score from their description, say why, and let them adjust it.

Ask about several uses in one message when the user can answer briskly, for
example as a small table they can fill in.

## Step 4: The compass result

Give, in this order:

1. **Table of uses:** number, use, ownership, transparency, quadrant name,
   and (unless norms are off) the norm line and whether it is met, with the
   gap in points.
2. **Sustainability summary** sentence, then for each use below its norm the
   norm text and the reason for the norm, and the advice on raising
   ownership and transparency.
3. **Quadrants:** for each quadrant that has at least one use, starting with
   the Responsibility gap (q4), then q3, q2, q1: the uses in it, the
   quadrant description, and the four reflection lenses as questions.
4. **Warnings:** if any use involved special categories of personal data,
   give the warning, and the second warning if they used tools other than
   the institution's preferred ones.

Invite the user to change any score before you write the texts.

## Step 5: AI use log

Build the log exactly from the templates:

- Heading (with the title if given), blank line.
- Intro sentence (one tool or several), blank line.
- One sentence per use, in the order the uses were listed, built from the
  ownership band, the transparency band and the sensitive clause. Lower-case
  the use label as the templates say. Blank line between uses.
- Closing sentence.

Join lists as "a, b and c" (with the language's word for "and"). Put the log
in a code block so it is easy to copy, and tell the user to edit it so every
sentence is true for their work.

## Step 6: Journal declaration

Ask, if not already clear:

- Format: standard declaration (common journal format), detailed statement,
  or short note for Methods or Acknowledgements.
- Written as a single author (I) or several authors (we).
- Language of the declaration.
- Tool versions and dates (optional), for example "Copilot Chat (GPT-4o),
  March–May 2026". These go in brackets after the tool list.

Build the declaration from the template for that format. The purposes are
the purpose phrases for the chosen uses, joined as a list. Use the singular
"this tool" form when there is one tool. In the detailed format, add the
extra sentence if any use has ownership below 50. If the user used no AI,
give the "no AI used" declaration.

Put it in a code block, and remind the user to check their journal's author
guidelines and that every sentence is true before they submit.

## If the user prefers the web page

Point them to https://eldenax.github.io/ai-use-compass/ or, when they have
the plugin installed locally, to `index.html` in the plugin folder, which
opens in any browser and works offline.
