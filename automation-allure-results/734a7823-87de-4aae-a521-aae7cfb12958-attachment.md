# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: otherTests\jQueryMenu.spec.js >> jquery menu
- Location: tests\otherTests\jQueryMenu.spec.js:4:5

# Error details

```
Error: locator.check: SyntaxError: Failed to execute 'querySelectorAll' on 'Element': 'li[text()="CSV"]' is not a valid selector.
    at query (<anonymous>:5448:41)
    at <anonymous>:5458:7
    at SelectorEvaluatorImpl._cached (<anonymous>:5235:20)
    at SelectorEvaluatorImpl._queryCSS (<anonymous>:5445:17)
    at SelectorEvaluatorImpl._querySimple (<anonymous>:5325:19)
    at <anonymous>:5273:29
    at SelectorEvaluatorImpl._cached (<anonymous>:5235:20)
    at SelectorEvaluatorImpl.query (<anonymous>:5266:19)
    at Object.query (<anonymous>:5480:44)
    at <anonymous>:5438:21
Call log:
  - waiting for getByText('PDF CSV Excel', { exact: true }).locator('li[text()="CSV"]')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - paragraph [ref=e3]:
    - link "PMP Practice" [ref=e4] [cursor=pointer]:
      - /url: https://pmp.expandtesting.com/
    - text: "| Free PMP Certification Mock Exam Test +900 Questions & Quizzes"
    - link "Software Testing Resources" [ref=e5] [cursor=pointer]:
      - img [ref=e7]
      - text: Software Testing Resources
  - banner [ref=e10]:
    - navigation "Main navigation" [ref=e11]:
      - link "SUT" [ref=e12] [cursor=pointer]:
        - /url: /
        - 'img "Best Website for Practice Automation Testing: Free UI and REST API Examples and Apps. Using Cypress, Playwright, Selenium, WebdriverIO and Postman." [ref=e13]'
        - text: Practice
      - generic [ref=e14]:
        - list [ref=e15]:
          - listitem [ref=e16]:
            - button "Demos" [ref=e17] [cursor=pointer]
          - listitem [ref=e18]:
            - link "Tools" [ref=e19] [cursor=pointer]:
              - /url: /#tools
          - listitem [ref=e20]:
            - link "Tips" [ref=e21] [cursor=pointer]:
              - /url: /tips
          - listitem [ref=e22]:
            - link "Test Cases" [ref=e23] [cursor=pointer]:
              - /url: /test-cases
          - listitem [ref=e24]:
            - link "API Testing" [ref=e25] [cursor=pointer]:
              - /url: /notes/api/api-docs/
          - listitem [ref=e26]:
            - link "About" [ref=e27] [cursor=pointer]:
              - /url: /about
        - list
        - link "Free ISTQB Mock Exams" [ref=e28] [cursor=pointer]:
          - /url: https://istqb.expandtesting.com/
  - main [ref=e29]:
    - insertion [ref=e33]:
      - generic [ref=e36]:
        - heading "These are topics related to the article that might interest you" [level=2] [ref=e38]: Discover more
        - link "Technical Reference" [ref=e39] [cursor=pointer]:
          - generic "Technical Reference" [ref=e40]
          - img [ref=e42]
        - link "Computers & Electronics" [ref=e44] [cursor=pointer]:
          - generic "Computers & Electronics" [ref=e45]
          - img [ref=e47]
        - link "Scripting Languages" [ref=e49] [cursor=pointer]:
          - generic "Scripting Languages" [ref=e50]
          - img [ref=e52]
    - paragraph [ref=e55]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e56] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e60]:
      - navigation "breadcrumb mb-2" [ref=e61]:
        - list [ref=e62]:
          - listitem [ref=e63]:
            - link "Home" [ref=e64] [cursor=pointer]:
              - /url: /
          - listitem [ref=e65]: / jQuery UI Menu
      - heading "jQuery UI Menu page for Automation Testing Practice" [level=1] [ref=e66]
      - paragraph [ref=e67]:
        - link "JQuery UI Menus" [ref=e68] [cursor=pointer]:
          - /url: https://api.jqueryui.com/menu/
        - text: are a nice UI element from a user perspective, but poses an interesting automation challenge since it requires mouse operations and synchronization between them.
        - link "Scripting Languages" [ref=e69] [cursor=pointer]:
          - img [ref=e71]
          - text: Scripting Languages
      - paragraph [ref=e73]: Another 'fun' aspect is that the visibility of elements is actually not in the html itself, but done magically by JQuery so you cannot trust exactly what the html is telling you. A user cannot fire click events at certain UI elements, but you might -- if you have a big enough hammer to hit it with.
      - menu [ref=e74]:
        - menuitem "Disabled" [disabled] [ref=e75]: Disabled
        - menuitem "Enabled" [ref=e77] [cursor=pointer]: Enabled
        - menu [ref=e79]:
          - menuitem "Downloads" [ref=e80] [cursor=pointer]: Downloads
          - menu [ref=e82]:
            - menuitem "PDF" [ref=e83] [cursor=pointer]
            - menuitem "CSV" [ref=e84] [cursor=pointer]
            - menuitem "Excel" [ref=e85] [cursor=pointer]
          - menuitem "Back to JQuery UI" [ref=e86] [cursor=pointer]
  - contentinfo [ref=e87]:
    - generic [ref=e92]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e93]
      - paragraph [ref=e94]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e95] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e97] [cursor=pointer]
  - insertion [ref=e99]:
    - iframe [ref=e102]:
      - generic [ref=f33e2]:
        - link "Advertisement" [ref=f33e4] [cursor=pointer]:
          - /url: https://ad.doubleclick.net/pcs/click?xai=AKAOjstHCbEnMRaHTHHZzI-QjCYHHGYIcqTFi2F8jGKN7-gVMmBVX-U1ztVrr12j2qawSuMo8bFgMEJCA9e4O0-MikAue4lO8IXkiLkzlWyoqWPeo-ou5ZheBCJbHAi7P6GkZjmgdqKIOJuVSua8YunacmE5uzq2oeauUgo0t8J7b4QgzB8skwyUb87auXQY_sv12S2IoHQ25kVLUyC_L6PxDLFF_p1juEu6CjMNNyOocacd27tLdkaknNEnJE_Tkb1C76199yq4HsMb_YSSOK_lrTV_Fj07K1pvjRslK9LL9pkblAlVoETDaPVv6vSlaGYbldaYzc4mkIlEYbeSjDs_oDzM_jlTYELVBmnSbhSyWNOdXpATDSiZt7xfelTu-_KUZMOPLTqMZjeLiYoSo86k5kBMt-UYMaHiS08h0IHchrN3pqZ4JKjvELk1PD7fuR7mOzhcndc9TU_h-8QVXpOOyJXZFO3st8QXBGnYjFU_9lPKxDlDTTEgufIl03mTdn8sCvBlz-_H5xXl6NYn6cB-D-IC-zAvjkZvaoDnvJxEcBm-ZEle_q1d1N58OmKBKCQr8CqCz3_GiNYUKnkURujkPPZCvkAHA4fThnhI_lIkZvJMYtCzKWuUkSRiIn-WCiIMRUve8J3JiPSO_H8kYxYMvJazQCcA59kP9McFJNSnTCa_VXiP1JuyCPivu-pnssSBhJw_nHq_it1NI3mGFy2JPt-TinabLAQhIOe4TCxd4ZEv6Jaxj5U6PtELEPJUTeVL0zL98iPnsx728JzsbvQfsREbSMht33tAao5K9m15kH92CoZG3lnkw2Aq9iPo39MbFJl6i9xmLdgHe1WOddP_upafyaU4CsGh08JVPhmjQ9z-2EW3asTMl4zHp0tnjVBAb2WU4uT0Ruy72pBjHG-sfP43s4HPAqY6hvywJmfrxK7m5bWOj1lTkzz-NhL6l_fpOocf4tjmiGenDG50p4TqwN3Ev7gGskFNwnIEtEp1Nj1kHNZBCb92bwFz9Y3EGiW7T5mjowJ3R4Su9FyeiV9IJ6XKWaJFtAgvq08ieMeNCvaNOTrFJ-sxgB0H6XN7jDi3_4CRvcEtF07Zf2QUxd6v82OP-KmLmkLNPWY2poiM0ahmCVNiSkmv01gtVv5zhkxK1NqhZ2RTioSxa7ELZXz7h690r_6LYeJZ14CfA9Md1UGGoipw6RpWNVy1gljkA37CmjTf-iDRoIVK5pZovpxEqwmDonzdj0pVMNSEA-45RMDf4hHmZ9LKzLsiiBzNEGu1s61aeknYp9Tm7VuhJ0HkSGwnX_O1tM8nEaPWfjO-_9R81a5TQ-qKJ6AJAvLbT5lK8WsWQ2m4_IDErV9_T4siPpSLQQzpX4Tm0GZ9ODmxvHYg0txWRINnuILSiyFPnGyz6mDGzlVo_3Vlj2APaZpad3SVF9C4CI4-xgTAPjvdku86_SRjD-r3MijUlQi3RnMb3K0cLWwMIQSBIviQX_wZux_V3D9Ri1v7jRW1NWM57VMHNMp-lis_AT3TTPiJL9nHB7AbD3p7449L9uAGKJMXRMaDM7X3uQvVkjx-fLbc25-DLJoKyxSedyxUhjgEFMzV-5XFt-x_ATvMFR71sCkvB_rWkEcXdTDN5cwW6T_Hk2Ygkj4ZCaqAck3a1_V99dgumYKscDpcanpkOxDBEIHBjr29a2Fc3gFxenXiCg0qTCtcnFhh4OIQoBZxxYWQNLITgPSlMeUPHEHaIy44-RJservycIMrxkCQddksoFju1_D21Q2pDe5tO4M3mBoOhlrT_METkMZZ0Y-FanTsBScsSoGV5wGXIBjisrc2cDuUgmVIZTVQ8_cPI08LGF0-2VssW-8B3Xf2DnBpPqMgRwrLnIsBifFkayKfsziv7-uZ-sM3aXIpwcZlzcOUGr3k37dA_3aZzGpHX_NZkGZyKZATxRwt2c01xMqKqts9zA-8jznRW4VPHxB-M7K9ryHXS7CqBa1_oVAW&sai=AMfl-YTTGoG35sTC1KyOq6D-UvYdNsR6MA96gIwfoD3jNEnNeWYn8sq0aPekTtt-ZZJ5S3Ixl-z2aKSERSneTnkJMo6cnfQrhJEIHGovc8UKNdkF0XV7iK9hahac-WfTA6TRF5Uvh4QokBqpqQyc41LDW3M9REg1Tq4Y-YHDITE7VqE3AlA-0tD-ba8-VllYvRlCZI1hXWRe2xPvte4mGP49znpPP0d8Na7FwGp-gc1NSP5B2BwJC-q7kwGUkZZwYVEBWTwweTChE6cph_BHoSMD3QcVu0cnwegdJyIUoygJz-m72t48D4BcFcIvDtEXkqU8JS7dhqXMJZHtTjl77GMEh3p2mthilB8pQJjPqEH5HAqMnzsxIfsbfbG2SC9G6reP-RPQHglmt63BwwgRWKg4Ssylgsk_eUeVhHVNksmu0w035xuR7hlNP7KLOdLSR0C18xVJcWAM5Bg9xGyWE0CoFAseQF2JuSSRxpagVDWwQFYVwu66pFGCEBN0Z3M--Az_skQqKBnUXTSwrqtSDV5AQ8Tz0iYrtHMLFNX7G-wQ17tzTsj5j_gF5fsizBgjBAovg05s5ZHQeyktVtIASrt8NU7UQQ0QaiLZAu8fI76r_nB3qGr-IdUQfRFxktRqzVXuy9n8BVRq17I4bBtNt_jHkGccTgDuzA2U-mquUS6g7kQSxoeiono6l1FvaURCyjIQoz52DDGHmzAdC65QUneHmBuYVC_9XdNmG4Gn6Rmxy967fFZTyrsHVXjBwl0HxzLo880jKkhbaHTcqU6DE0uFhxd25yE4V1FXZohQUTBrAmZSI4RKVEeltPg0DzCQ9sC9wxyIWS-Xa7ogxW15wMkcPWRnj9vb8-pbyYZe5VILeOs9pJWsbcSPx1bTm2dcAMPpptZbroA1TFP0drjWouuxOm9BiFCl0VPL6wUgye1sWgbKd9IaTGyjzVVRsQ&sig=Cg0ArKJSzI_nrX21Eqsm&fbs_aeid=%5Bgw_fbsaeid%5D&crd=aHR0cHM6Ly9jaXRpLmNvbQ&urlfix=1&adurl=https://jobs.citi.com/employment/pune-maharashtra-india-technology-jobs/287/19627/1269750-1264418-8133375-1259229/4%3Fsource%3DAPPLICANT_SOURCE-3-266%26utm_source%3Drd_programmatic_display%26utm_medium%3Ddisplay%26utm_campaign%3Dglobal_technology%26utm_content%3Dnetwork%26utm_term%3D446353905
          - img "Advertisement" [ref=f33e5]
        - generic [ref=f33e6]:
          - generic:
            - img [ref=f33e10] [cursor=pointer]
            - button [ref=f33e12] [cursor=pointer]:
              - img [ref=f33e13]
  - generic [ref=e103]:
    - generic [ref=e104] [cursor=pointer]:
      - img [ref=e106]
      - link "Go to shopping options for Software" [ref=e108]: Software
    - button "Close shopping anchor" [ref=e109]
```