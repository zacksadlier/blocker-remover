chrome.commands.onCommand.addListener((command) => {
    if (command === 'remove-blockers') {
        chrome.tabs.query(
            { active: true, currentWindow: true },
            function (tabs) {
                const tabId = tabs[0]?.id
                if (tabId !== undefined) {
                    chrome.tabs.sendMessage(tabId, { action: 'remove' })
                }
            },
        )
    }
})
