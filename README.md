# migrate-example

A small support-ticket helper that calls language models the usual ways. It is here to show, on a real
diff, what moving a project to [offrec](https://offrec.ai) changes.

It reads a ticket, labels it, summarizes it in one sentence and has a second model check the summary's tone.
It comes in two versions, so both kinds of project are covered:

| Folder | Calls |
|---|---|
| `python/` | OpenAI's SDK pointed at OpenRouter (the label and the summary), Anthropic's SDK (the check) |
| `typescript/` | OpenAI's SDK (the label, the summary and an embedding), Anthropic's SDK (the check) |

`main` is the code before the move. The move itself is a pull request, made by offrec's command-line tool:
the diff, the models it chose and why, and what the move cost.

## Run it

Each version reads its keys from the environment. `.env.example` lists them.

```sh
cd python
pip install -r requirements.txt
OPENROUTER_API_KEY=... ANTHROPIC_API_KEY=... python main.py
```

```sh
cd typescript
npm install
cp .env.example .env   # then fill it in
npm start              # Node 22.18 or later
```

## License

MIT
