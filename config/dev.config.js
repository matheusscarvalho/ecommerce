const { defineConfig } = require("cypress");

module.exports = defineConfig({
    e2e: {
        testIsolation: false,
        baseUrl: 'https://www.saucedemo.com',
        env: {
            environment: 'development',
            login: {
                validUsers: {
                    standard_user: {
                        username: 'standard_user',
                        password: 'secret_sauce'
                    },
                    problem_user: {
                        username: 'problem_user',
                        password: 'secret_sauce'
                    },
                    performance_glitch_user: {
                        username: 'performance_glitch_user',
                        password: 'secret_sauce'
                    },
                    error_user: {
                        username: 'error_user',
                        password: 'secret_sauce'
                    },
                    visual_user: {
                        username: 'visual_user',
                        password: 'secret_sauce'
                    }
                },
                invalidUsers: {
                    locked_out_user: {
                        username: 'locked_out_user',
                        password: 'secret_sauce'
                    }
                }
            }
        },
        integrationFolder: 'cypress/integration',
        supportFile: 'cypress/support/commands.js',
        setupNodeEvents(on, config) {
        }
    }
});
