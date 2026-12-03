
async function main() {
    const { removedListings = [] } = await browser.storage.local.get('removedListings');

    /*
     * Find all elements on the page which contain href, which is nested within each
     * tile.
     */

    // Loop over each href element.
    function processListings() {
        const allHrefLinks = document.querySelectorAll('a[href*="/marketplace/item"]');

        allHrefLinks.forEach(function (currentValue, currentIndex) {
            /*
            * Find the span element responsible for displaying the price.
            * It is located in:
            * the single div (children[0]) of the anchor element (currentValue)
            * And then
            * the second div (children[1]) of that div element. The first (children[0])
            * contains an irrelevant span element containing "Just listed" that interferes
            * with the desired placement of the button after the span element containing
            * the price.
            */
            // Create button.
            const button = document.createElement('button');

            button.addEventListener('click', function (event) {
                event.preventDefault();
                event.stopPropagation();
                previous.remove();
                removedListings.push(currentValue.href)
                browser.storage.local.set({ removedListings })
            });

            button.textContent = 'X';
            const outerDiv = currentValue.children[0];
            const innerDiv = outerDiv.children[1];

            let previous;
            let searchForTile = currentValue.parentElement;

            while (searchForTile.querySelectorAll('a[href*="/marketplace/item"]').length == 1) {
                previous = searchForTile;
                searchForTile = searchForTile.parentElement;
                console.log('Loop running:', searchForTile);
            }
            if (removedListings.includes(currentValue.href)) {
                previous.remove();
                return;
            }
            /*
            * The pricing span where we want to create a button in consists of the first
            * span element.
            */
            const priceSpan = innerDiv.querySelector('span');
            if (!priceSpan.querySelector('button')) {
                priceSpan.appendChild(button)
            }

            // Find the tile for deletion.

            console.log(priceSpan);

        })
    }
    const observer = new MutationObserver(processListings)
    const observerOptions = {
        childList: true,
        subtree: true,
    }
    observer.observe(document.documentElement, observerOptions)
    processListings()
};

main()