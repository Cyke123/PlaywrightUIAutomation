# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: otherTests\jQueryMenu.spec.js >> jquery menu
- Location: tests\otherTests\jQueryMenu.spec.js:4:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//li[@class = "ui-menu-item"]/child::a[text()="CSV"]')
    - locator resolved to <a id="ui-id-7" tabindex="-1" role="menuitem" class="ui-corner-all" href="/download/jqueryui/menu/menu.csv">CSV</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
      - waiting 100ms
    47 × waiting for element to be visible, enabled and stable
       - element is not visible
     - retrying click action
       - waiting 500ms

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
      - iframe [ref=e35]:
        - generic [active] [ref=f26e1]:
          - generic [ref=f26e5]:
            - generic [ref=f26e6]:
              - link [ref=f26e7] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=Cd7nb1rRkaseBMLCb4dkPhYDwsAGwmIaPiAG418Ha4xXtyY73sEoQASCVlJmjAWDlgoCAvA6gAffxgPY9yAEJqQLWFHpHJBOzPqgDAaoEpQJP0HNUoqvsWdomjrs8dyqV4C9b0inW9Ub7VhshdaUvyB8MrOmPQTREqNlsnpbmz2PtjoyL2YyCMBhBmf4gutORqlohGGHQ65o6BVhv_eKriwsOTNg86IdFR-ZCACLww6Mx1FyFlJm7M2tTjHl0xODTJ0CCivvKjgukTGZsgoERNgfJLFD7s7UNcp6JLp-epSasF_vwuJ1KigmslH7OMiDPktYZA4oXetCz3llwtBRftRFku2ziDVbQa6TySRHjV_Gs-RLHwCgtysPnorOZ_WPQiQjukWagkND4L6DOzExMhBKvPOn8GoNkHv9Tg-juCRPIoMPv5rmteYfphyAH-jF2EJUjKbx7hK5rUU_REblR4v5MLhKX0QHJLbLiNbbaYNzulMNCIcAEvYTbpuAF4AQDiAWE4umrWZAGAaAGLoAH96nR1RioB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WOX-h8Py7ZUDYAGACgGYCwHICwGADAGqDQJJTuoNEwiKyonD8u2VAxWwTTgFHQUAHBbwDQKIDgmwE86IlCO4E-QD2BMKiBQB2BQB0BUByhYCCgD4FgGAFwGyFxAYAioKNDk3MDIxMjIyMVAG6BcEqhgXCQAAAADgvPZAEgo0OTcwMjEyMjIxGAGyGAkSAuVrGC4iAQDQGQHYGQE&ae=1&num=1&cid=CAQSiwIAEQoqgWMd_RFq81AtCfavNX5xQH6k2VLrHJHGLzIGxCwc9OahqjUOEp3QcA_mdUH-ubNjmiXgSSXwiaGjJUnWlhQ707pm-9DGUGdY3N03ZMfgnH7Ya2H4QwZbTKvwqHblqwnDtkD9R_oRoYp1gAxaHkkLWf7q4xbh2YTGjfz4t2KJWf0KfbfJ9NBF7rxehjzh8tiI5RQLA7TsQWX7j6jAcrFQeA3ZFJfYlclbL424M-8ui7J2AWaPfA96jYFq-_B4v-op0off7VQ9EeJTO1g3CEuz5RskyTws0BcHjnooX1uOow3QDmMb6K2r_a7D1VEeA4u537jJ3M99B0zAGmPVVHrW_CXgeGtZFR0YAQ&sig=AOD64_2EFFD3mtMdk2Cwu_Tlq15POwh5RQ&client=ca-pub-1056034821646296&dbm_c=AKAmf-AXQVAt602capAM6XThJY-hVNviRVLEwn7v4HkPcxKGgriNXfTQTO9P3TzHANy_SRpNe36n8cdmnJa7hrW5pTzBAHwISaKBOeppRUIgTn8AkRriY3ugbdaDxX9tM7_p4sBqD0L7SPRkxa9VyGnpYzBr3wl2GG8-GoCQ5i2sta76kIZbO7n_Z9GhXjWQsCqjVFOfshtQQhJ6sm2crmEi9EzRcyBn6BC1jWqiboza-MLtQPuzyGeoDb0aaGQxhKUBYv7VQ3ksm07tSqijiYj-r5t4zzCakjv4O-w6mbMj96Czc-dPoHI&dbm_d=AKAmf-AOCDwE3jFrAz8_bseUQi3K262aYlPxN0ZeIdxBAw9X950nlTWYI2xhvjgqEhyLY-stksbewKakQ7x0wFSALShPJH8TqiGMM9tk0si9tWOVRY61rK5H1Erc8wHYKaD-siwuYZA7T7SvuCC2xogFWTPQz_k-1pqoNJLqq1An5OYTcpwWg9NJUJjPTzaSD1W2zMP194BZCsD33_GAMhRsLLPhL6SnglwRiCWIPY3wPmFNX15utKbsBoeoUqTPaIbxl1DUdxHBJ8hvX7WluKtQAnj2absrk7mMjxPCFN0rxYIKxZ_mXI2Up1XVEb1QfjXoOvhuWzvCg5JzRa2Yv1eZISTd9NtMjWJzWubOmEGcyF6V86dBYwN75WMvpohEwTOltmQyYTt2J8mCJbTASu4Tdkrb7J6yUNWGQIkikZz0Nk1_ofQObWs&rf=1&nb=9&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIx8SJw_LtlQMVsE04BR0FABwWEAEYASAAEgI3YPD_BwE
                - img [ref=f26e8]
              - link "The future of glass" [ref=f26e11] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=Cd7nb1rRkaseBMLCb4dkPhYDwsAGwmIaPiAG418Ha4xXtyY73sEoQASCVlJmjAWDlgoCAvA6gAffxgPY9yAEJqQLWFHpHJBOzPqgDAaoEpQJP0HNUoqvsWdomjrs8dyqV4C9b0inW9Ub7VhshdaUvyB8MrOmPQTREqNlsnpbmz2PtjoyL2YyCMBhBmf4gutORqlohGGHQ65o6BVhv_eKriwsOTNg86IdFR-ZCACLww6Mx1FyFlJm7M2tTjHl0xODTJ0CCivvKjgukTGZsgoERNgfJLFD7s7UNcp6JLp-epSasF_vwuJ1KigmslH7OMiDPktYZA4oXetCz3llwtBRftRFku2ziDVbQa6TySRHjV_Gs-RLHwCgtysPnorOZ_WPQiQjukWagkND4L6DOzExMhBKvPOn8GoNkHv9Tg-juCRPIoMPv5rmteYfphyAH-jF2EJUjKbx7hK5rUU_REblR4v5MLhKX0QHJLbLiNbbaYNzulMNCIcAEvYTbpuAF4AQDiAWE4umrWZAGAaAGLoAH96nR1RioB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WOX-h8Py7ZUDYAGACgGYCwHICwGADAGqDQJJTuoNEwiKyonD8u2VAxWwTTgFHQUAHBbwDQKIDgmwE86IlCO4E-QD2BMKiBQB2BQB0BUByhYCCgD4FgGAFwGyFxAYAioKNDk3MDIxMjIyMVAG6BcEqhgXCQAAAADgvPZAEgo0OTcwMjEyMjIxGAGyGAkSAuVrGC4iAQDQGQHYGQE&ae=1&num=1&cid=CAQSiwIAEQoqgWMd_RFq81AtCfavNX5xQH6k2VLrHJHGLzIGxCwc9OahqjUOEp3QcA_mdUH-ubNjmiXgSSXwiaGjJUnWlhQ707pm-9DGUGdY3N03ZMfgnH7Ya2H4QwZbTKvwqHblqwnDtkD9R_oRoYp1gAxaHkkLWf7q4xbh2YTGjfz4t2KJWf0KfbfJ9NBF7rxehjzh8tiI5RQLA7TsQWX7j6jAcrFQeA3ZFJfYlclbL424M-8ui7J2AWaPfA96jYFq-_B4v-op0off7VQ9EeJTO1g3CEuz5RskyTws0BcHjnooX1uOow3QDmMb6K2r_a7D1VEeA4u537jJ3M99B0zAGmPVVHrW_CXgeGtZFR0YAQ&sig=AOD64_2EFFD3mtMdk2Cwu_Tlq15POwh5RQ&client=ca-pub-1056034821646296&dbm_c=AKAmf-AXQVAt602capAM6XThJY-hVNviRVLEwn7v4HkPcxKGgriNXfTQTO9P3TzHANy_SRpNe36n8cdmnJa7hrW5pTzBAHwISaKBOeppRUIgTn8AkRriY3ugbdaDxX9tM7_p4sBqD0L7SPRkxa9VyGnpYzBr3wl2GG8-GoCQ5i2sta76kIZbO7n_Z9GhXjWQsCqjVFOfshtQQhJ6sm2crmEi9EzRcyBn6BC1jWqiboza-MLtQPuzyGeoDb0aaGQxhKUBYv7VQ3ksm07tSqijiYj-r5t4zzCakjv4O-w6mbMj96Czc-dPoHI&dbm_d=AKAmf-AOCDwE3jFrAz8_bseUQi3K262aYlPxN0ZeIdxBAw9X950nlTWYI2xhvjgqEhyLY-stksbewKakQ7x0wFSALShPJH8TqiGMM9tk0si9tWOVRY61rK5H1Erc8wHYKaD-siwuYZA7T7SvuCC2xogFWTPQz_k-1pqoNJLqq1An5OYTcpwWg9NJUJjPTzaSD1W2zMP194BZCsD33_GAMhRsLLPhL6SnglwRiCWIPY3wPmFNX15utKbsBoeoUqTPaIbxl1DUdxHBJ8hvX7WluKtQAnj2absrk7mMjxPCFN0rxYIKxZ_mXI2Up1XVEb1QfjXoOvhuWzvCg5JzRa2Yv1eZISTd9NtMjWJzWubOmEGcyF6V86dBYwN75WMvpohEwTOltmQyYTt2J8mCJbTASu4Tdkrb7J6yUNWGQIkikZz0Nk1_ofQObWs&rf=1&nb=0&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIx8SJw_LtlQMVsE04BR0FABwWEAEYASAAEgI3YPD_BwE
            - generic [ref=f26e12]:
              - link [ref=f26e13] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=Cd7nb1rRkaseBMLCb4dkPhYDwsAGwmIaPiAG418Ha4xXtyY73sEoQASCVlJmjAWDlgoCAvA6gAffxgPY9yAEJqQLWFHpHJBOzPqgDAaoEpQJP0HNUoqvsWdomjrs8dyqV4C9b0inW9Ub7VhshdaUvyB8MrOmPQTREqNlsnpbmz2PtjoyL2YyCMBhBmf4gutORqlohGGHQ65o6BVhv_eKriwsOTNg86IdFR-ZCACLww6Mx1FyFlJm7M2tTjHl0xODTJ0CCivvKjgukTGZsgoERNgfJLFD7s7UNcp6JLp-epSasF_vwuJ1KigmslH7OMiDPktYZA4oXetCz3llwtBRftRFku2ziDVbQa6TySRHjV_Gs-RLHwCgtysPnorOZ_WPQiQjukWagkND4L6DOzExMhBKvPOn8GoNkHv9Tg-juCRPIoMPv5rmteYfphyAH-jF2EJUjKbx7hK5rUU_REblR4v5MLhKX0QHJLbLiNbbaYNzulMNCIcAEvYTbpuAF4AQDiAWE4umrWZAGAaAGLoAH96nR1RioB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WOX-h8Py7ZUDYAGACgGYCwHICwGADAGqDQJJTuoNEwiKyonD8u2VAxWwTTgFHQUAHBbwDQKIDgmwE86IlCO4E-QD2BMKiBQB2BQB0BUByhYCCgD4FgGAFwGyFxAYAioKNDk3MDIxMjIyMVAG6BcEqhgXCQAAAADgvPZAEgo0OTcwMjEyMjIxGAGyGAkSAuVrGC4iAQDQGQHYGQE&ae=1&num=1&cid=CAQSiwIAEQoqgWMd_RFq81AtCfavNX5xQH6k2VLrHJHGLzIGxCwc9OahqjUOEp3QcA_mdUH-ubNjmiXgSSXwiaGjJUnWlhQ707pm-9DGUGdY3N03ZMfgnH7Ya2H4QwZbTKvwqHblqwnDtkD9R_oRoYp1gAxaHkkLWf7q4xbh2YTGjfz4t2KJWf0KfbfJ9NBF7rxehjzh8tiI5RQLA7TsQWX7j6jAcrFQeA3ZFJfYlclbL424M-8ui7J2AWaPfA96jYFq-_B4v-op0off7VQ9EeJTO1g3CEuz5RskyTws0BcHjnooX1uOow3QDmMb6K2r_a7D1VEeA4u537jJ3M99B0zAGmPVVHrW_CXgeGtZFR0YAQ&sig=AOD64_2EFFD3mtMdk2Cwu_Tlq15POwh5RQ&client=ca-pub-1056034821646296&dbm_c=AKAmf-AXQVAt602capAM6XThJY-hVNviRVLEwn7v4HkPcxKGgriNXfTQTO9P3TzHANy_SRpNe36n8cdmnJa7hrW5pTzBAHwISaKBOeppRUIgTn8AkRriY3ugbdaDxX9tM7_p4sBqD0L7SPRkxa9VyGnpYzBr3wl2GG8-GoCQ5i2sta76kIZbO7n_Z9GhXjWQsCqjVFOfshtQQhJ6sm2crmEi9EzRcyBn6BC1jWqiboza-MLtQPuzyGeoDb0aaGQxhKUBYv7VQ3ksm07tSqijiYj-r5t4zzCakjv4O-w6mbMj96Czc-dPoHI&dbm_d=AKAmf-AOCDwE3jFrAz8_bseUQi3K262aYlPxN0ZeIdxBAw9X950nlTWYI2xhvjgqEhyLY-stksbewKakQ7x0wFSALShPJH8TqiGMM9tk0si9tWOVRY61rK5H1Erc8wHYKaD-siwuYZA7T7SvuCC2xogFWTPQz_k-1pqoNJLqq1An5OYTcpwWg9NJUJjPTzaSD1W2zMP194BZCsD33_GAMhRsLLPhL6SnglwRiCWIPY3wPmFNX15utKbsBoeoUqTPaIbxl1DUdxHBJ8hvX7WluKtQAnj2absrk7mMjxPCFN0rxYIKxZ_mXI2Up1XVEb1QfjXoOvhuWzvCg5JzRa2Yv1eZISTd9NtMjWJzWubOmEGcyF6V86dBYwN75WMvpohEwTOltmQyYTt2J8mCJbTASu4Tdkrb7J6yUNWGQIkikZz0Nk1_ofQObWs&rf=1&nb=19&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIx8SJw_LtlQMVsE04BR0FABwWEAEYASAAEgI3YPD_BwE
                - img [ref=f26e14]
              - link "glasstec Düsseldorf" [ref=f26e16] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=Cd7nb1rRkaseBMLCb4dkPhYDwsAGwmIaPiAG418Ha4xXtyY73sEoQASCVlJmjAWDlgoCAvA6gAffxgPY9yAEJqQLWFHpHJBOzPqgDAaoEpQJP0HNUoqvsWdomjrs8dyqV4C9b0inW9Ub7VhshdaUvyB8MrOmPQTREqNlsnpbmz2PtjoyL2YyCMBhBmf4gutORqlohGGHQ65o6BVhv_eKriwsOTNg86IdFR-ZCACLww6Mx1FyFlJm7M2tTjHl0xODTJ0CCivvKjgukTGZsgoERNgfJLFD7s7UNcp6JLp-epSasF_vwuJ1KigmslH7OMiDPktYZA4oXetCz3llwtBRftRFku2ziDVbQa6TySRHjV_Gs-RLHwCgtysPnorOZ_WPQiQjukWagkND4L6DOzExMhBKvPOn8GoNkHv9Tg-juCRPIoMPv5rmteYfphyAH-jF2EJUjKbx7hK5rUU_REblR4v5MLhKX0QHJLbLiNbbaYNzulMNCIcAEvYTbpuAF4AQDiAWE4umrWZAGAaAGLoAH96nR1RioB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WOX-h8Py7ZUDYAGACgGYCwHICwGADAGqDQJJTuoNEwiKyonD8u2VAxWwTTgFHQUAHBbwDQKIDgmwE86IlCO4E-QD2BMKiBQB2BQB0BUByhYCCgD4FgGAFwGyFxAYAioKNDk3MDIxMjIyMVAG6BcEqhgXCQAAAADgvPZAEgo0OTcwMjEyMjIxGAGyGAkSAuVrGC4iAQDQGQHYGQE&ae=1&num=1&cid=CAQSiwIAEQoqgWMd_RFq81AtCfavNX5xQH6k2VLrHJHGLzIGxCwc9OahqjUOEp3QcA_mdUH-ubNjmiXgSSXwiaGjJUnWlhQ707pm-9DGUGdY3N03ZMfgnH7Ya2H4QwZbTKvwqHblqwnDtkD9R_oRoYp1gAxaHkkLWf7q4xbh2YTGjfz4t2KJWf0KfbfJ9NBF7rxehjzh8tiI5RQLA7TsQWX7j6jAcrFQeA3ZFJfYlclbL424M-8ui7J2AWaPfA96jYFq-_B4v-op0off7VQ9EeJTO1g3CEuz5RskyTws0BcHjnooX1uOow3QDmMb6K2r_a7D1VEeA4u537jJ3M99B0zAGmPVVHrW_CXgeGtZFR0YAQ&sig=AOD64_2EFFD3mtMdk2Cwu_Tlq15POwh5RQ&client=ca-pub-1056034821646296&dbm_c=AKAmf-AXQVAt602capAM6XThJY-hVNviRVLEwn7v4HkPcxKGgriNXfTQTO9P3TzHANy_SRpNe36n8cdmnJa7hrW5pTzBAHwISaKBOeppRUIgTn8AkRriY3ugbdaDxX9tM7_p4sBqD0L7SPRkxa9VyGnpYzBr3wl2GG8-GoCQ5i2sta76kIZbO7n_Z9GhXjWQsCqjVFOfshtQQhJ6sm2crmEi9EzRcyBn6BC1jWqiboza-MLtQPuzyGeoDb0aaGQxhKUBYv7VQ3ksm07tSqijiYj-r5t4zzCakjv4O-w6mbMj96Czc-dPoHI&dbm_d=AKAmf-AOCDwE3jFrAz8_bseUQi3K262aYlPxN0ZeIdxBAw9X950nlTWYI2xhvjgqEhyLY-stksbewKakQ7x0wFSALShPJH8TqiGMM9tk0si9tWOVRY61rK5H1Erc8wHYKaD-siwuYZA7T7SvuCC2xogFWTPQz_k-1pqoNJLqq1An5OYTcpwWg9NJUJjPTzaSD1W2zMP194BZCsD33_GAMhRsLLPhL6SnglwRiCWIPY3wPmFNX15utKbsBoeoUqTPaIbxl1DUdxHBJ8hvX7WluKtQAnj2absrk7mMjxPCFN0rxYIKxZ_mXI2Up1XVEb1QfjXoOvhuWzvCg5JzRa2Yv1eZISTd9NtMjWJzWubOmEGcyF6V86dBYwN75WMvpohEwTOltmQyYTt2J8mCJbTASu4Tdkrb7J6yUNWGQIkikZz0Nk1_ofQObWs&rf=1&nb=1&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIx8SJw_LtlQMVsE04BR0FABwWEAEYASAAEgI3YPD_BwE
              - link "Get Your Ticket" [ref=f26e17] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=Cd7nb1rRkaseBMLCb4dkPhYDwsAGwmIaPiAG418Ha4xXtyY73sEoQASCVlJmjAWDlgoCAvA6gAffxgPY9yAEJqQLWFHpHJBOzPqgDAaoEpQJP0HNUoqvsWdomjrs8dyqV4C9b0inW9Ub7VhshdaUvyB8MrOmPQTREqNlsnpbmz2PtjoyL2YyCMBhBmf4gutORqlohGGHQ65o6BVhv_eKriwsOTNg86IdFR-ZCACLww6Mx1FyFlJm7M2tTjHl0xODTJ0CCivvKjgukTGZsgoERNgfJLFD7s7UNcp6JLp-epSasF_vwuJ1KigmslH7OMiDPktYZA4oXetCz3llwtBRftRFku2ziDVbQa6TySRHjV_Gs-RLHwCgtysPnorOZ_WPQiQjukWagkND4L6DOzExMhBKvPOn8GoNkHv9Tg-juCRPIoMPv5rmteYfphyAH-jF2EJUjKbx7hK5rUU_REblR4v5MLhKX0QHJLbLiNbbaYNzulMNCIcAEvYTbpuAF4AQDiAWE4umrWZAGAaAGLoAH96nR1RioB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WOX-h8Py7ZUDYAGACgGYCwHICwGADAGqDQJJTuoNEwiKyonD8u2VAxWwTTgFHQUAHBbwDQKIDgmwE86IlCO4E-QD2BMKiBQB2BQB0BUByhYCCgD4FgGAFwGyFxAYAioKNDk3MDIxMjIyMVAG6BcEqhgXCQAAAADgvPZAEgo0OTcwMjEyMjIxGAGyGAkSAuVrGC4iAQDQGQHYGQE&ae=1&num=1&cid=CAQSiwIAEQoqgWMd_RFq81AtCfavNX5xQH6k2VLrHJHGLzIGxCwc9OahqjUOEp3QcA_mdUH-ubNjmiXgSSXwiaGjJUnWlhQ707pm-9DGUGdY3N03ZMfgnH7Ya2H4QwZbTKvwqHblqwnDtkD9R_oRoYp1gAxaHkkLWf7q4xbh2YTGjfz4t2KJWf0KfbfJ9NBF7rxehjzh8tiI5RQLA7TsQWX7j6jAcrFQeA3ZFJfYlclbL424M-8ui7J2AWaPfA96jYFq-_B4v-op0off7VQ9EeJTO1g3CEuz5RskyTws0BcHjnooX1uOow3QDmMb6K2r_a7D1VEeA4u537jJ3M99B0zAGmPVVHrW_CXgeGtZFR0YAQ&sig=AOD64_2EFFD3mtMdk2Cwu_Tlq15POwh5RQ&client=ca-pub-1056034821646296&dbm_c=AKAmf-AXQVAt602capAM6XThJY-hVNviRVLEwn7v4HkPcxKGgriNXfTQTO9P3TzHANy_SRpNe36n8cdmnJa7hrW5pTzBAHwISaKBOeppRUIgTn8AkRriY3ugbdaDxX9tM7_p4sBqD0L7SPRkxa9VyGnpYzBr3wl2GG8-GoCQ5i2sta76kIZbO7n_Z9GhXjWQsCqjVFOfshtQQhJ6sm2crmEi9EzRcyBn6BC1jWqiboza-MLtQPuzyGeoDb0aaGQxhKUBYv7VQ3ksm07tSqijiYj-r5t4zzCakjv4O-w6mbMj96Czc-dPoHI&dbm_d=AKAmf-AOCDwE3jFrAz8_bseUQi3K262aYlPxN0ZeIdxBAw9X950nlTWYI2xhvjgqEhyLY-stksbewKakQ7x0wFSALShPJH8TqiGMM9tk0si9tWOVRY61rK5H1Erc8wHYKaD-siwuYZA7T7SvuCC2xogFWTPQz_k-1pqoNJLqq1An5OYTcpwWg9NJUJjPTzaSD1W2zMP194BZCsD33_GAMhRsLLPhL6SnglwRiCWIPY3wPmFNX15utKbsBoeoUqTPaIbxl1DUdxHBJ8hvX7WluKtQAnj2absrk7mMjxPCFN0rxYIKxZ_mXI2Up1XVEb1QfjXoOvhuWzvCg5JzRa2Yv1eZISTd9NtMjWJzWubOmEGcyF6V86dBYwN75WMvpohEwTOltmQyYTt2J8mCJbTASu4Tdkrb7J6yUNWGQIkikZz0Nk1_ofQObWs&rf=1&nb=8&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIx8SJw_LtlQMVsE04BR0FABwWEAEYASAAEgI3YPD_BwE
                - generic [ref=f26e19]: Get Your Ticket
          - img [ref=f26e23] [cursor=pointer]
          - button [ref=f26e25] [cursor=pointer]:
            - img [ref=f26e26]
    - paragraph [ref=e37]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e38] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e39]:
      - insertion [ref=e41]:
        - generic [ref=e44]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e46]: Discover more
          - link "Web Apps & Online Tools" [ref=e47] [cursor=pointer]:
            - generic "Web Apps & Online Tools" [ref=e48]
            - img [ref=e50]
          - link "Internet Software" [ref=e52] [cursor=pointer]:
            - generic "Internet Software" [ref=e53]
            - img [ref=e55]
          - link "Web Browsers" [ref=e57] [cursor=pointer]:
            - generic "Web Browsers" [ref=e58]
            - img [ref=e60]
          - link "Dictionaries & Encyclopedias" [ref=e62] [cursor=pointer]:
            - generic "Dictionaries & Encyclopedias" [ref=e63]
            - img [ref=e65]
          - link "Factory Automation" [ref=e67] [cursor=pointer]:
            - generic "Factory Automation" [ref=e68]
            - img [ref=e70]
          - link "Development Tools" [ref=e72] [cursor=pointer]:
            - generic "Development Tools" [ref=e73]
            - img [ref=e75]
          - link "Networking" [ref=e77] [cursor=pointer]:
            - generic "Networking" [ref=e78]
            - img [ref=e80]
          - link "Technical Reference" [ref=e82] [cursor=pointer]:
            - generic "Technical Reference" [ref=e83]
            - img [ref=e85]
      - generic [ref=e89]:
        - navigation "breadcrumb mb-2" [ref=e90]:
          - list [ref=e91]:
            - listitem [ref=e92]:
              - link "Home" [ref=e93] [cursor=pointer]:
                - /url: /
            - listitem [ref=e94]: / jQuery UI Menu
        - heading "jQuery UI Menu page for Automation Testing Practice" [level=1] [ref=e95]
        - paragraph [ref=e96]:
          - link "JQuery UI Menus" [ref=e97] [cursor=pointer]:
            - /url: https://api.jqueryui.com/menu/
          - text: are a nice UI element from a user perspective, but poses an interesting automation challenge since it requires mouse operations and synchronization between them.
          - link "Scripting Languages" [ref=e98] [cursor=pointer]:
            - img [ref=e100]
            - text: Scripting Languages
        - paragraph [ref=e102]: Another 'fun' aspect is that the visibility of elements is actually not in the html itself, but done magically by JQuery so you cannot trust exactly what the html is telling you. A user cannot fire click events at certain UI elements, but you might -- if you have a big enough hammer to hit it with.
        - menu [ref=e103]:
          - menuitem "Disabled" [disabled] [ref=e104]: Disabled
          - menuitem "Enabled" [ref=e106] [cursor=pointer]: Enabled
          - menu [ref=e108]:
            - menuitem "Downloads" [ref=e109] [cursor=pointer]: Downloads
            - menuitem "Back to JQuery UI" [ref=e111] [cursor=pointer]
      - insertion [ref=e113]:
        - generic [ref=e116]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e118]: Discover more
          - link "Software" [ref=e119] [cursor=pointer]:
            - generic "Software" [ref=e120]
            - img [ref=e122]
          - link "Web Design & Development" [ref=e124] [cursor=pointer]:
            - generic "Web Design & Development" [ref=e125]
            - img [ref=e127]
          - link "Programming" [ref=e129] [cursor=pointer]:
            - generic "Programming" [ref=e130]
            - img [ref=e132]
          - link "Computers & Electronics" [ref=e134] [cursor=pointer]:
            - generic "Computers & Electronics" [ref=e135]
            - img [ref=e137]
          - link "REST API Examples" [ref=e139] [cursor=pointer]:
            - generic "REST API Examples" [ref=e140]
            - img [ref=e142]
          - link "WebdriverIO Training" [ref=e144] [cursor=pointer]:
            - generic "WebdriverIO Training" [ref=e145]
            - img [ref=e147]
          - link "API Development Services" [ref=e149] [cursor=pointer]:
            - generic "API Development Services" [ref=e150]
            - img [ref=e152]
          - link "E-commerce Bookstore Website" [ref=e154] [cursor=pointer]:
            - generic "E-commerce Bookstore Website" [ref=e155]
            - img [ref=e157]
  - contentinfo [ref=e159]:
    - generic [ref=e164]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e165]
      - paragraph [ref=e166]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e167] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e169] [cursor=pointer]
  - generic [ref=e171]:
    - generic [ref=e172] [cursor=pointer]:
      - img [ref=e174]
      - link "Go to shopping options for Web Browsers" [ref=e176]: Web Browsers
    - button "Close shopping anchor" [ref=e177]
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { removeAd } from './manageAdd';
  3  | 
  4  | test('jquery menu', async ({page})=>{
  5  | 
  6  |     await page.goto('https://practice.expandtesting.com/')
  7  |     console.log(await page.title());
  8  | 
  9  |     await page.locator('//a[@href="/jqueryui/menu" and text()="Try it out"]').click();
  10 | 
  11 |     await removeAd(page);
  12 | 
  13 |     await expect(page.getByText('jQuery UI Menu page for Automation Testing Practice')).toBeVisible();
  14 | 
  15 |     const disabled_menu_item = page.locator('a#ui-id-1');  
  16 |     const enabled_menu_item = page.locator('a#ui-id-2'); 
  17 |     const downloads_menu_item = page.locator('a#ui-id-4'); 
  18 | 
  19 |     console.log(await disabled_menu_item.allInnerTexts());
  20 |     console.log('Item Disabled: ' + await disabled_menu_item.isDisabled());
  21 |     await expect(disabled_menu_item).toBeDisabled();
  22 | 
  23 |     console.log(await enabled_menu_item.allInnerTexts());
  24 |     console.log('Item Disabled: ' + await enabled_menu_item.isDisabled());
  25 |     await expect(enabled_menu_item).toBeEnabled();
  26 | 
  27 |     await enabled_menu_item.hover();
  28 |     await downloads_menu_item.hover();
  29 | 
  30 |     const download_menu_item_value='CSV';
  31 |     const download_menu_item = page
  32 |     .locator('//li[@class = "ui-menu-item"]/child::a[text()="'+download_menu_item_value+'"]');
> 33 |     await download_menu_item.click();
     |                              ^ Error: locator.click: Test timeout of 30000ms exceeded.
  34 | 
  35 | 
  36 |   
  37 | })
```