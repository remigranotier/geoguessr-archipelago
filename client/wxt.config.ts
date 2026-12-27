import { defineConfig } from 'wxt';

// See https://wxt.dev/api/config.html
export default defineConfig({
    manifestVersion: 3,
    manifest: {
        permissions: [
            "storage",
            "tabs",
            "notifications",
            "unlimitedStorage"
        ],
        browser_specific_settings: {
            gecko: {
                id: "{057c1530-0caf-4f22-8d70-f651697364e9}",
                data_collection_permissions: {
                    required: ['websiteContent']
                }
            }
        },
        action: {},
        default_locale: "en",
        name: "__MSG_extName__",
        description: "__MSG_extDescription__",
        content_security_policy: {
            "extension_pages": "script-src 'self'; object-src 'self'; connect-src 'self' ws://localhost:* ws://127.0.0.1:* wss://* wss://*:* http://*.geoguessr.com/ ws://archipelago.gg:*/"
        },
        web_accessible_resources: [
            { matches: ["*://*.geoguessr.com/*"], resources: ["/icon/128.png"] }
        ]
    }
});
