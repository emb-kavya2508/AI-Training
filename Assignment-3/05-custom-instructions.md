# Customization Evidence

Added a repository instruction file:

`.github/copilot-instructions.md`

The file directs coding agents to:

- Inspect nearby source and tests before editing.
- Keep frontend and backend changes in their respective folders.
- Make focused changes.
- Preserve existing patterns.
- Add focused tests.
- Avoid unapproved dependencies and external MCP integrations.
- Never commit credentials or environment secrets.
- Run relevant tests and type checking.
- Report results honestly.

This instruction mechanism is repository-wide and will be available to
compatible Copilot agent sessions.
