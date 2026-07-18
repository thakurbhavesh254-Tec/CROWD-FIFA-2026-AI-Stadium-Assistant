# Security Policy

## API Security
- Google Gemini API Key is stored using environment variables.
- API keys are never hardcoded into the source code.

## Input Validation
- User input is validated before processing.
- Empty or invalid messages are rejected.

## Error Handling
- All API requests use try/catch blocks.
- Users receive friendly error messages if a request fails.

## Privacy
- No personal user data is stored.
- No sensitive information is logged.

## Best Practices
- Environment variables are used for secrets.
- HTTPS deployment via Vercel.
- Secure frontend coding practices followed.
