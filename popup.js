const restoreListingsButton = document.querySelector('#restoreListings')
restoreListingsButton.addEventListener("click", async () => {
    chrome.tabs.reload()
    browser.storage.local.set({ removedListings : [] })
})

