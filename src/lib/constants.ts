import { saltAndHashPassword } from "../utils/password";

export const Dummy_Hash = await saltAndHashPassword("dummy_password_123");

export const isTestEnvironment = Boolean(
    process.env.PLAYWRIGHT_TEST_BASE_URL ||
    process.env.PLAYWRIGHT ||
    process.env.CI_PLAYWRIGHT
);

export const titlePrompt = `\n
    - you will generate a short title based on the first message a user begins a conversation with
    - ensure it is not more than 80 characters long
    - the title should be a summary of the user's message
    - do not use quotes or colons`;