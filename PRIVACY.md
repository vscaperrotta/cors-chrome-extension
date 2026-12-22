# Privacy Policy for Accesso

Accesso is a browser extension for testing cross-origin requests during development. This policy describes how the extension handles information when you use it.

## Information used and stored

Accesso stores your selected HTTP methods in Chrome's local extension storage. It uses this setting to configure the response headers allowed by its browser rule. Chrome also retains the extension's dynamic rule, which determines whether Accesso is enabled.

When enabled, Accesso instructs Chrome to modify selected CORS response headers for matching requests across sites. The extension requests access to all URLs so the rule can operate on pages and requests you test. The browser continues to send requests to their intended destinations; Accesso's code does not send copies of requests, browsing activity, or page contents to the developer.

## Sharing and third parties

Accesso does not transmit your settings or browsing data to the developer or to analytics or advertising services. Websites and services you visit continue to receive requests made by your browser under their own privacy policies. Modifying CORS headers can affect how pages access responses while Accesso is enabled.

Accesso's use of information received from Chrome APIs complies with the Chrome Web Store User Data Policy, including its Limited Use requirements.

## Retention and deletion

Your method selection and dynamic rule remain in browser-managed extension storage until you change the settings, disable or remove the relevant rule, clear extension data, or uninstall Accesso. You can disable Accesso and restore default methods from its popup.

## Changes and contact

This policy may be updated if Accesso's data practices change. The updated policy will be published in the project repository. For privacy questions, contact the developer through the [Accesso repository](https://github.com/vscaperrotta/cors-chrome-extension).
