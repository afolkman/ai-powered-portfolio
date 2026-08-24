module.exports = {
    extends: ['@commitlint/config-conventional'],
    rules: {
        // Enforce a custom rule checking for a Jira issue key in the commit message
        'jira-issue-required': [2, 'always', /\[[A-Z]{2,}-\d+\]$/],
    },
    plugins: [
        {
            rules: {
                'jira-issue-required': (parsed, _when, value) => {
                    const { header } = parsed;

                    // Fallback to a default regex if none is provided
                    const jiraRegex = value || /[A-Z]{2,}-\d+/;
                    const isValid = jiraRegex.test(header);

                    return [
                        isValid,
                        `Commit message must include a Jira issue key (e.g., ABC-123).`,
                    ];
                },
            }
        },
    ],
};