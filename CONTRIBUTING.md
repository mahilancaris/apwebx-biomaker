# Contributing to APWEBX BioMaker

Thank you for your interest in contributing to **APWEBX BioMaker**!

## Guidelines

1. Keep the project **100% dependency-free** (pure HTML5, CSS3, and Vanilla JavaScript).
2. Ensure everything runs directly from `index.html` and remains compatible with GitHub Pages.
3. Do not introduce tracking, external storage, API keys, or backend requirements.
4. Keep user-generated content safely rendered (use `textContent` or `BioApp.escapeHtml()`).
5. When adding new UI text, update all three languages (`en`, `ta`, `si`) in `data/translations.json` and sync `assets/js/language.js`.
6. When adding new templates, update `data/templates.json` and sync `assets/js/templates.js`.

## Pull Request Process

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/amazing-improvement`).
3. Test all tools locally across desktop and mobile viewports.
4. Confirm zero JavaScript console errors.
5. Open a pull request describing your changes clearly.
