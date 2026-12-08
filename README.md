# Sample Node.js Application

A tiny HTTP application you can use to practise GitHub Actions.

## Requirements

- Node.js 18 or newer
- npm (included with Node.js)

## Run locally

```bash
npm start
```

Open these URLs in your browser:

- http://localhost:3000/ — welcome message
- http://localhost:3000/health — health check

Stop the server with `Ctrl+C`.

## Run tests

```bash
npm test
```

The tests use Node.js's built-in test runner, so no extra packages are required.

## GitHub Actions practice

This project intentionally does not include a workflow file. Add your own YAML file under
`.github/workflows/` and try running the tests with `npm test`.

A typical CI workflow will:

1. Check out the repository.
2. Set up Node.js.
3. Install dependencies (there are currently no external dependencies).
4. Run `npm test`.
