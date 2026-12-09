# language-learning-visualization

Word Map helps English speakers learning another language see how similar words differ. Choose a language, search an English word, pick the meaning you intend, and explore the words for it on a map of formality and emotion.

## Installation and running

Setup takes about 5 minutes. Run each command in a terminal (Terminal on macOS, PowerShell on Windows).

### 1. Check the requirements

You need:

- **Node.js 22.12 or later**, which includes npm. Check your version with:

  ```bash
  node -v
  ```

  If the command isn't found, or it prints a version below `v22.12.0`, install the LTS version from [nodejs.org](https://nodejs.org). Then open a new terminal and check again. If you use nvm, run `nvm install` in the `language-visualization` folder to get the version listed in `.nvmrc`.
- **Git**, to clone the repository.
- **An Anthropic API key**, which starts with `sk-ant-`. Create one at [platform.claude.com/settings/keys](https://platform.claude.com/settings/keys). The app uses Claude to generate every word map, so it can't look up words without a key. Each new lookup costs a few cents.

### 2. Get the code and install dependencies

```bash
git clone https://github.com/ucla-cs188-fall26/language-learning-visualization.git
cd language-learning-visualization/language-visualization
npm install
```

The app is in the `language-visualization` folder. Run all the remaining commands from there.

### 3. Add your API key

Copy the example settings file:

```bash
cp .env.example .env
```

In Windows Command Prompt, use `copy .env.example .env` instead.

Open `.env` in a text editor and paste your key after the equals sign, with no quotes or spaces:

```
ANTHROPIC_API_KEY=sk-ant-...
```

Git ignores `.env`, so the key won't be committed. Don't share it anywhere else.

### 4. Start the app

```bash
npm run dev
```

This starts the web app and the API server together. Wait until the terminal shows both of these lines:

```
[api] [server] listening on http://127.0.0.1:8787 using claude-opus-5-5
[web]   ➜  Local:   http://localhost:5173/
```

Then open **http://localhost:5173** in your browser. Keep the terminal open while you use the app. To stop it, press `Ctrl+C` in the terminal.

### 5. Try the core scenario

1. Choose a language next to **Learning** at the top, for example Spanish.
2. Type an English word, such as `sad`, and select **Search**.
3. Pick the meaning you intend, such as "feeling unhappy".
4. Pick a situation, such as **Boss**, or skip this step.
5. Explore the map. Select a word to see how it differs from the others.
6. Select **Add to compare** on 2 or 3 words, then select **Compare**.
7. Select **Save to my map** on a few words, then open **My map** at the top.

The first lookup of a word takes about 15 to 30 seconds while Claude generates the map. After that, the result is cached, so the same lookup appears immediately.

## Troubleshooting

| Problem | Fix |
| ------- | --- |
| `npm error Missing script: "dev"` | You're in the wrong folder. From the repository root, run `cd language-visualization`, then try again. |
| `npm install` warns about an unsupported engine, or `npm run dev` fails right away | Your Node.js is older than 22.12. Install the LTS version from [nodejs.org](https://nodejs.org) and open a new terminal. |
| The app says the server has no Anthropic API key | `.env` is missing, or the key line is empty. Check step 3, then stop the app with `Ctrl+C` and run `npm run dev` again. |
| The app says the server has an invalid Anthropic API key | The key is mistyped or has been revoked. Copy it again from the Anthropic console into `.env`, then restart the app. |
| `Port 5173 is in use` | Another copy of the app is running. Close it, or open the other URL the terminal shows, such as http://localhost:5174. |
| The API server fails with `EADDRINUSE` on port 8787 | Another program is using port 8787. Add `PORT=8788` on its own line in `.env`, then restart the app. |
| A lookup fails partway through | Select **Try again**. If it keeps failing, look in the terminal running `npm run dev` for the reason. |

## Other commands

Run these from the `language-visualization` folder:

| Command           | What it does                                                      |
| ----------------- | ----------------------------------------------------------------- |
| `npm run build`   | Type-checks the app and builds it into `dist/`                    |
| `npm run preview` | Serves the production build locally                               |
| `npm run server`  | Runs only the API server, which `preview` needs for word lookups  |
| `npm run lint`    | Runs the linter (Oxlint)                                          |

See the [app README](language-visualization/README.md) for how the code is organized.
