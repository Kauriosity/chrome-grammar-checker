//Runs inside a web page and fetches the text gives to popup.html and logic of popup s in the js file.
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "getText") {
        let activeElement = document.activeElement;

        if (
            activeElement &&
            (activeElement.tagName === "TEXTAREA" ||
                activeElement.tagName === "INPUT")
        ) {
            sendResponse({ text: activeElement.value });
        } else {
            sendResponse({ text: "" });
        }
    }
});
