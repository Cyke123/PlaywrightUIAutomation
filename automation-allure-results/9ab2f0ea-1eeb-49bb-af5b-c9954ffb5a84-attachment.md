# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: otherTests\sliders.spec.js >> test sliders
- Location: tests\otherTests\sliders.spec.js:4:5

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByText('Close')
    - locator resolved to <p class="card-text">↵                  Displays an modal ad on page l…</p>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <iframe width="" height="" vspace="0" hspace="0" tabindex="0" id="aswift_10" scrolling="no" frameborder="0" marginwidth="0" name="aswift_10" marginheight="0" title="Advertisement" allowtransparency="true" data-load-complete="true" aria-label="Advertisement" data-google-container-id="a!b" allow="attribution-reporting; run-ad-auction" data-google-query-id="CPrt2Mbf5JUDFSGIrAIdfcoXoA" sandbox="allow-forms allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-top-navigation-by-…></iframe> from <ins tabindex="0" aria-hidden="false" data-ad-status="filled" data-vignette-loaded="true" data-adsbygoogle-status="done" class="adsbygoogle adsbygoogle-noablate">…</ins> subtree intercepts pointer events
    - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <iframe width="" height="" vspace="0" hspace="0" tabindex="0" id="aswift_10" scrolling="no" frameborder="0" marginwidth="0" name="aswift_10" marginheight="0" title="Advertisement" allowtransparency="true" data-load-complete="true" aria-label="Advertisement" data-google-container-id="a!b" allow="attribution-reporting; run-ad-auction" data-google-query-id="CPrt2Mbf5JUDFSGIrAIdfcoXoA" sandbox="allow-forms allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-top-navigation-by-…></iframe> from <ins tabindex="0" aria-hidden="false" data-ad-status="filled" data-vignette-loaded="true" data-adsbygoogle-status="done" class="adsbygoogle adsbygoogle-noablate">…</ins> subtree intercepts pointer events
  2 × retrying click action
      - waiting 100ms
      - waiting for element to be visible, enabled and stable
      - element is not stable
  4 × retrying click action
      - waiting 500ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <iframe width="" height="" vspace="0" hspace="0" tabindex="0" id="aswift_10" scrolling="no" frameborder="0" marginwidth="0" name="aswift_10" marginheight="0" title="Advertisement" allowtransparency="true" data-load-complete="true" aria-label="Advertisement" data-google-container-id="a!b" allow="attribution-reporting; run-ad-auction" data-google-query-id="CPrt2Mbf5JUDFSGIrAIdfcoXoA" sandbox="allow-forms allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-top-navigation-by-…></iframe> from <ins tabindex="0" aria-hidden="false" data-ad-status="filled" data-vignette-loaded="true" data-adsbygoogle-status="done" class="adsbygoogle adsbygoogle-noablate">…</ins> subtree intercepts pointer events
  - retrying click action
    - waiting 500ms

```

# Test source

```ts
  1  | 
  2  | export async function removeAd(page){
  3  |     const allframes = page.frames();
  4  |     for(let frame of allframes){
  5  |            let closeButton = frame.getByText('Close');
  6  |            if(await closeButton.count()>0 && await closeButton.first().isVisible()){
> 7  |               await closeButton.click();
     |                                 ^ Error: locator.click: Target page, context or browser has been closed
  8  |            }  
  9  |     }
  10 | }
```