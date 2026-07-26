# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: otherTests\jQueryMenu.spec.js >> jquery menu
- Location: tests\otherTests\jQueryMenu.spec.js:4:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('ul.ui-menu')
Expected: visible
Error: strict mode violation: locator('ul.ui-menu') resolved to 4 elements:
    1) <ul id="menu" role="menu" tabindex="0" aria-activedescendant="ui-id-4" class="ui-menu ui-widget ui-widget-content ui-corner-all">…</ul> aka getByText('Disabled Should not see this Enabled Downloads PDF CSV Excel Back to JQuery UI')
    2) <ul role="menu" aria-hidden="true" aria-expanded="false" class="ui-menu ui-widget ui-widget-content ui-corner-all">…</ul> aka locator('li').filter({ hasText: 'Disabled Should not see this' }).locator('ul')
    3) <ul role="menu" aria-expanded="true" class="ui-menu ui-widget ui-widget-content ui-corner-all">…</ul> aka getByText('Downloads PDF CSV Excel Back')
    4) <ul role="menu" aria-hidden="true" aria-expanded="false" class="ui-menu ui-widget ui-widget-content ui-corner-all">…</ul> aka getByText('PDF CSV Excel')

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('ul.ui-menu')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - paragraph [ref=e3]:
    - link "PMP Practice" [ref=e4] [cursor=pointer]:
      - /url: https://pmp.expandtesting.com/
    - text: "| Free PMP Certification Mock Exam Test +900 Questions & Quizzes"
    - link "Mock Exam Questions" [ref=e5] [cursor=pointer]:
      - img [ref=e7]
      - text: Mock Exam Questions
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
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CQNaDRbFkasn_A5GVmtIP4P3FyQewmIaPiAG418Ha4xXtyY73sEoQASCVlJmjAWDlgoCAvA6gAffxgPY9yAEJqQLWFHpHJBOzPqgDAaoEpQJP0IK8_63P5mjkjvLnKYptzLZ-i1En6IAzaC7y1B2HAUs4lgUJNefdV9_kkMZNbn68htMpDmhzgiwMaqA8ku__cjtP5zVGutmmKjNJtiJZQleFwcTthiZu5R2_YDzC5zA1KjAKC-PQvzCHsMXvQl4MV1C6nuW8SbgtuQpk2P4EwpDg8y4dtPbz0fpGyotccRuwlc6qwnxQbLox0wLq1MR4NSuMOkAdEUyeahY5IzwDVdvWrmH3rAk4wR5LB1-c4EQ11MH-m39dwi2QakP29oCtCNiVZKmhxGOtfqzKOdfRTfUBmDW1DIG4Kq0MgHx3as1wwLU46WsCcctPXm6eb3-o2sNyAwbL1-GmQURkRQQew-eB2r-SFF0i3PWNQ9NgQeKy2CmMxsAEvYTbpuAF4AQDiAWE4umrWZAGAaAGLoAH96nR1RioB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WKPJro_v7ZUDYAGACgGYCwHICwGADAGqDQJJTuoNEwifu7CP7-2VAxWRikYEHeB-MXnwDQKIDgmwE86IlCO4E-QD2BMKiBQB2BQB0BUByhYCCgD4FgGAFwGyFxAYAioKNDk3MDIxMjIyMVAG6BcEqhgXCQAAAADwMPVAEgo0OTcwMjEyMjIxGAGyGAkSAuVrGC4iAQDQGQHYGQE&ae=1&num=1&cid=CAQSiwIAEQoqgQP7YmMLmJG6gpTs7Iu-sysxECuK_yBLP0DXtzf0cK0X5u9UZPksYqkdjOUMW4llyMBK6xn9u20L8xDiFjvE_TmoO5EKMJvhFglBvdt1ZnbM3jqg8o9Ky6J-eBIbT0sKPnrSiCvZVKDeRt-wtcK0kHehsfGHaEd69u4ZE-e7_LbJmsc1cSZ7cOg8OCH89FNCFvpBUOi43c7zVLD4Dp5y3DKoa_PP_RZL5YTKPiD62TNZe9QygpKBzQQtvyf6bW4UV9aq_SjuzMvHqMTB-2LAnU-xrXQr6N0fPXT5tFSIJs-Kze0Q3Dca_kIEZ0yDWnDHsf5tKamFgPx6evUCOQYuxHWTAHI1nTEYAQ&sig=AOD64_2Su7X9MVQ5MwQrZEBfKl55l_YpAA&client=ca-pub-1056034821646296&dbm_c=AKAmf-Cg_U7nYeXimJZbMRJdXbNqFfuM2Xze48uQQcCwslFJGaX-825pzW7f5nd8KZXt0szE6UsLcb8S9zf4V0rvFrGOwTpyygGmViGO9Gc7iYqHYQiQ4T67mdyztmqmNQA-ecRa_-fvGtyGnZDhUnqLTT34J1_JQ-vHX66RxgQTzcp0lHxZAs5gwV3Tb7GCxQNQ6UYMc1SdIEsFUmbMqlnWUs-6KiHZj2g5hNhOM2LTy-nnuXlEakcr5InKGh-SQVhttl4oM39nUhGXzW-7kA8JE_KBDr-1fYaNmMatwrSNinMx2f_UMjo&dbm_d=AKAmf-AENX0gRm6LwvhoqYt3X_MEbvkHaZYkhR5NM5-rl0Z3Sp_CNQQqLZL9qNcbKijpNQEPyr4nfHBeonkog7YxWwPaCH8EGKCeezWhlUJa5KQC5plQ0aHOOvooSD11RC-p5SSAPrJQq-jxD3OeCE21VUNJf4hRZbq8iccRYqzxJrMs-21vVGvX3hQ9qJ2gV_JGhRPfYK0RP8jLRq5GMLvR1XdzMM7X6Y1BucQyYSuCr4R2l-joB2ycnF8jZp8z55umQQQGBS5fE2uvLYsIECk_ZoBk5hRUIvb7m4qtZqWcc6QVUCr6Pv36ZR_fBzeqvH2bQrUcdUk2c7aItTRLXRDLzx_Ta-Gc8nC2ni0NtwcxtbkMWnr5BkEnXosqKA0hQ5c080uOt09y9y6Og1lWx1eTzKeOBzplLf-wsAe0fIXYmRE8jnEFoKk&rf=1&nb=9&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIibawj-_tlQMVkYpGBB3gfjF5EAEYASAAEgI6QfD_BwE
                - img [ref=f26e8]
              - link "The future of glass" [ref=f26e11] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CQNaDRbFkasn_A5GVmtIP4P3FyQewmIaPiAG418Ha4xXtyY73sEoQASCVlJmjAWDlgoCAvA6gAffxgPY9yAEJqQLWFHpHJBOzPqgDAaoEpQJP0IK8_63P5mjkjvLnKYptzLZ-i1En6IAzaC7y1B2HAUs4lgUJNefdV9_kkMZNbn68htMpDmhzgiwMaqA8ku__cjtP5zVGutmmKjNJtiJZQleFwcTthiZu5R2_YDzC5zA1KjAKC-PQvzCHsMXvQl4MV1C6nuW8SbgtuQpk2P4EwpDg8y4dtPbz0fpGyotccRuwlc6qwnxQbLox0wLq1MR4NSuMOkAdEUyeahY5IzwDVdvWrmH3rAk4wR5LB1-c4EQ11MH-m39dwi2QakP29oCtCNiVZKmhxGOtfqzKOdfRTfUBmDW1DIG4Kq0MgHx3as1wwLU46WsCcctPXm6eb3-o2sNyAwbL1-GmQURkRQQew-eB2r-SFF0i3PWNQ9NgQeKy2CmMxsAEvYTbpuAF4AQDiAWE4umrWZAGAaAGLoAH96nR1RioB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WKPJro_v7ZUDYAGACgGYCwHICwGADAGqDQJJTuoNEwifu7CP7-2VAxWRikYEHeB-MXnwDQKIDgmwE86IlCO4E-QD2BMKiBQB2BQB0BUByhYCCgD4FgGAFwGyFxAYAioKNDk3MDIxMjIyMVAG6BcEqhgXCQAAAADwMPVAEgo0OTcwMjEyMjIxGAGyGAkSAuVrGC4iAQDQGQHYGQE&ae=1&num=1&cid=CAQSiwIAEQoqgQP7YmMLmJG6gpTs7Iu-sysxECuK_yBLP0DXtzf0cK0X5u9UZPksYqkdjOUMW4llyMBK6xn9u20L8xDiFjvE_TmoO5EKMJvhFglBvdt1ZnbM3jqg8o9Ky6J-eBIbT0sKPnrSiCvZVKDeRt-wtcK0kHehsfGHaEd69u4ZE-e7_LbJmsc1cSZ7cOg8OCH89FNCFvpBUOi43c7zVLD4Dp5y3DKoa_PP_RZL5YTKPiD62TNZe9QygpKBzQQtvyf6bW4UV9aq_SjuzMvHqMTB-2LAnU-xrXQr6N0fPXT5tFSIJs-Kze0Q3Dca_kIEZ0yDWnDHsf5tKamFgPx6evUCOQYuxHWTAHI1nTEYAQ&sig=AOD64_2Su7X9MVQ5MwQrZEBfKl55l_YpAA&client=ca-pub-1056034821646296&dbm_c=AKAmf-Cg_U7nYeXimJZbMRJdXbNqFfuM2Xze48uQQcCwslFJGaX-825pzW7f5nd8KZXt0szE6UsLcb8S9zf4V0rvFrGOwTpyygGmViGO9Gc7iYqHYQiQ4T67mdyztmqmNQA-ecRa_-fvGtyGnZDhUnqLTT34J1_JQ-vHX66RxgQTzcp0lHxZAs5gwV3Tb7GCxQNQ6UYMc1SdIEsFUmbMqlnWUs-6KiHZj2g5hNhOM2LTy-nnuXlEakcr5InKGh-SQVhttl4oM39nUhGXzW-7kA8JE_KBDr-1fYaNmMatwrSNinMx2f_UMjo&dbm_d=AKAmf-AENX0gRm6LwvhoqYt3X_MEbvkHaZYkhR5NM5-rl0Z3Sp_CNQQqLZL9qNcbKijpNQEPyr4nfHBeonkog7YxWwPaCH8EGKCeezWhlUJa5KQC5plQ0aHOOvooSD11RC-p5SSAPrJQq-jxD3OeCE21VUNJf4hRZbq8iccRYqzxJrMs-21vVGvX3hQ9qJ2gV_JGhRPfYK0RP8jLRq5GMLvR1XdzMM7X6Y1BucQyYSuCr4R2l-joB2ycnF8jZp8z55umQQQGBS5fE2uvLYsIECk_ZoBk5hRUIvb7m4qtZqWcc6QVUCr6Pv36ZR_fBzeqvH2bQrUcdUk2c7aItTRLXRDLzx_Ta-Gc8nC2ni0NtwcxtbkMWnr5BkEnXosqKA0hQ5c080uOt09y9y6Og1lWx1eTzKeOBzplLf-wsAe0fIXYmRE8jnEFoKk&rf=1&nb=0&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIibawj-_tlQMVkYpGBB3gfjF5EAEYASAAEgI6QfD_BwE
            - generic [ref=f26e12]:
              - link [ref=f26e13] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CQNaDRbFkasn_A5GVmtIP4P3FyQewmIaPiAG418Ha4xXtyY73sEoQASCVlJmjAWDlgoCAvA6gAffxgPY9yAEJqQLWFHpHJBOzPqgDAaoEpQJP0IK8_63P5mjkjvLnKYptzLZ-i1En6IAzaC7y1B2HAUs4lgUJNefdV9_kkMZNbn68htMpDmhzgiwMaqA8ku__cjtP5zVGutmmKjNJtiJZQleFwcTthiZu5R2_YDzC5zA1KjAKC-PQvzCHsMXvQl4MV1C6nuW8SbgtuQpk2P4EwpDg8y4dtPbz0fpGyotccRuwlc6qwnxQbLox0wLq1MR4NSuMOkAdEUyeahY5IzwDVdvWrmH3rAk4wR5LB1-c4EQ11MH-m39dwi2QakP29oCtCNiVZKmhxGOtfqzKOdfRTfUBmDW1DIG4Kq0MgHx3as1wwLU46WsCcctPXm6eb3-o2sNyAwbL1-GmQURkRQQew-eB2r-SFF0i3PWNQ9NgQeKy2CmMxsAEvYTbpuAF4AQDiAWE4umrWZAGAaAGLoAH96nR1RioB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WKPJro_v7ZUDYAGACgGYCwHICwGADAGqDQJJTuoNEwifu7CP7-2VAxWRikYEHeB-MXnwDQKIDgmwE86IlCO4E-QD2BMKiBQB2BQB0BUByhYCCgD4FgGAFwGyFxAYAioKNDk3MDIxMjIyMVAG6BcEqhgXCQAAAADwMPVAEgo0OTcwMjEyMjIxGAGyGAkSAuVrGC4iAQDQGQHYGQE&ae=1&num=1&cid=CAQSiwIAEQoqgQP7YmMLmJG6gpTs7Iu-sysxECuK_yBLP0DXtzf0cK0X5u9UZPksYqkdjOUMW4llyMBK6xn9u20L8xDiFjvE_TmoO5EKMJvhFglBvdt1ZnbM3jqg8o9Ky6J-eBIbT0sKPnrSiCvZVKDeRt-wtcK0kHehsfGHaEd69u4ZE-e7_LbJmsc1cSZ7cOg8OCH89FNCFvpBUOi43c7zVLD4Dp5y3DKoa_PP_RZL5YTKPiD62TNZe9QygpKBzQQtvyf6bW4UV9aq_SjuzMvHqMTB-2LAnU-xrXQr6N0fPXT5tFSIJs-Kze0Q3Dca_kIEZ0yDWnDHsf5tKamFgPx6evUCOQYuxHWTAHI1nTEYAQ&sig=AOD64_2Su7X9MVQ5MwQrZEBfKl55l_YpAA&client=ca-pub-1056034821646296&dbm_c=AKAmf-Cg_U7nYeXimJZbMRJdXbNqFfuM2Xze48uQQcCwslFJGaX-825pzW7f5nd8KZXt0szE6UsLcb8S9zf4V0rvFrGOwTpyygGmViGO9Gc7iYqHYQiQ4T67mdyztmqmNQA-ecRa_-fvGtyGnZDhUnqLTT34J1_JQ-vHX66RxgQTzcp0lHxZAs5gwV3Tb7GCxQNQ6UYMc1SdIEsFUmbMqlnWUs-6KiHZj2g5hNhOM2LTy-nnuXlEakcr5InKGh-SQVhttl4oM39nUhGXzW-7kA8JE_KBDr-1fYaNmMatwrSNinMx2f_UMjo&dbm_d=AKAmf-AENX0gRm6LwvhoqYt3X_MEbvkHaZYkhR5NM5-rl0Z3Sp_CNQQqLZL9qNcbKijpNQEPyr4nfHBeonkog7YxWwPaCH8EGKCeezWhlUJa5KQC5plQ0aHOOvooSD11RC-p5SSAPrJQq-jxD3OeCE21VUNJf4hRZbq8iccRYqzxJrMs-21vVGvX3hQ9qJ2gV_JGhRPfYK0RP8jLRq5GMLvR1XdzMM7X6Y1BucQyYSuCr4R2l-joB2ycnF8jZp8z55umQQQGBS5fE2uvLYsIECk_ZoBk5hRUIvb7m4qtZqWcc6QVUCr6Pv36ZR_fBzeqvH2bQrUcdUk2c7aItTRLXRDLzx_Ta-Gc8nC2ni0NtwcxtbkMWnr5BkEnXosqKA0hQ5c080uOt09y9y6Og1lWx1eTzKeOBzplLf-wsAe0fIXYmRE8jnEFoKk&rf=1&nb=19&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIibawj-_tlQMVkYpGBB3gfjF5EAEYASAAEgI6QfD_BwE
                - img [ref=f26e14]
              - link "glasstec Düsseldorf" [ref=f26e16] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CQNaDRbFkasn_A5GVmtIP4P3FyQewmIaPiAG418Ha4xXtyY73sEoQASCVlJmjAWDlgoCAvA6gAffxgPY9yAEJqQLWFHpHJBOzPqgDAaoEpQJP0IK8_63P5mjkjvLnKYptzLZ-i1En6IAzaC7y1B2HAUs4lgUJNefdV9_kkMZNbn68htMpDmhzgiwMaqA8ku__cjtP5zVGutmmKjNJtiJZQleFwcTthiZu5R2_YDzC5zA1KjAKC-PQvzCHsMXvQl4MV1C6nuW8SbgtuQpk2P4EwpDg8y4dtPbz0fpGyotccRuwlc6qwnxQbLox0wLq1MR4NSuMOkAdEUyeahY5IzwDVdvWrmH3rAk4wR5LB1-c4EQ11MH-m39dwi2QakP29oCtCNiVZKmhxGOtfqzKOdfRTfUBmDW1DIG4Kq0MgHx3as1wwLU46WsCcctPXm6eb3-o2sNyAwbL1-GmQURkRQQew-eB2r-SFF0i3PWNQ9NgQeKy2CmMxsAEvYTbpuAF4AQDiAWE4umrWZAGAaAGLoAH96nR1RioB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WKPJro_v7ZUDYAGACgGYCwHICwGADAGqDQJJTuoNEwifu7CP7-2VAxWRikYEHeB-MXnwDQKIDgmwE86IlCO4E-QD2BMKiBQB2BQB0BUByhYCCgD4FgGAFwGyFxAYAioKNDk3MDIxMjIyMVAG6BcEqhgXCQAAAADwMPVAEgo0OTcwMjEyMjIxGAGyGAkSAuVrGC4iAQDQGQHYGQE&ae=1&num=1&cid=CAQSiwIAEQoqgQP7YmMLmJG6gpTs7Iu-sysxECuK_yBLP0DXtzf0cK0X5u9UZPksYqkdjOUMW4llyMBK6xn9u20L8xDiFjvE_TmoO5EKMJvhFglBvdt1ZnbM3jqg8o9Ky6J-eBIbT0sKPnrSiCvZVKDeRt-wtcK0kHehsfGHaEd69u4ZE-e7_LbJmsc1cSZ7cOg8OCH89FNCFvpBUOi43c7zVLD4Dp5y3DKoa_PP_RZL5YTKPiD62TNZe9QygpKBzQQtvyf6bW4UV9aq_SjuzMvHqMTB-2LAnU-xrXQr6N0fPXT5tFSIJs-Kze0Q3Dca_kIEZ0yDWnDHsf5tKamFgPx6evUCOQYuxHWTAHI1nTEYAQ&sig=AOD64_2Su7X9MVQ5MwQrZEBfKl55l_YpAA&client=ca-pub-1056034821646296&dbm_c=AKAmf-Cg_U7nYeXimJZbMRJdXbNqFfuM2Xze48uQQcCwslFJGaX-825pzW7f5nd8KZXt0szE6UsLcb8S9zf4V0rvFrGOwTpyygGmViGO9Gc7iYqHYQiQ4T67mdyztmqmNQA-ecRa_-fvGtyGnZDhUnqLTT34J1_JQ-vHX66RxgQTzcp0lHxZAs5gwV3Tb7GCxQNQ6UYMc1SdIEsFUmbMqlnWUs-6KiHZj2g5hNhOM2LTy-nnuXlEakcr5InKGh-SQVhttl4oM39nUhGXzW-7kA8JE_KBDr-1fYaNmMatwrSNinMx2f_UMjo&dbm_d=AKAmf-AENX0gRm6LwvhoqYt3X_MEbvkHaZYkhR5NM5-rl0Z3Sp_CNQQqLZL9qNcbKijpNQEPyr4nfHBeonkog7YxWwPaCH8EGKCeezWhlUJa5KQC5plQ0aHOOvooSD11RC-p5SSAPrJQq-jxD3OeCE21VUNJf4hRZbq8iccRYqzxJrMs-21vVGvX3hQ9qJ2gV_JGhRPfYK0RP8jLRq5GMLvR1XdzMM7X6Y1BucQyYSuCr4R2l-joB2ycnF8jZp8z55umQQQGBS5fE2uvLYsIECk_ZoBk5hRUIvb7m4qtZqWcc6QVUCr6Pv36ZR_fBzeqvH2bQrUcdUk2c7aItTRLXRDLzx_Ta-Gc8nC2ni0NtwcxtbkMWnr5BkEnXosqKA0hQ5c080uOt09y9y6Og1lWx1eTzKeOBzplLf-wsAe0fIXYmRE8jnEFoKk&rf=1&nb=1&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIibawj-_tlQMVkYpGBB3gfjF5EAEYASAAEgI6QfD_BwE
              - link "Get Your Ticket" [ref=f26e17] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CQNaDRbFkasn_A5GVmtIP4P3FyQewmIaPiAG418Ha4xXtyY73sEoQASCVlJmjAWDlgoCAvA6gAffxgPY9yAEJqQLWFHpHJBOzPqgDAaoEpQJP0IK8_63P5mjkjvLnKYptzLZ-i1En6IAzaC7y1B2HAUs4lgUJNefdV9_kkMZNbn68htMpDmhzgiwMaqA8ku__cjtP5zVGutmmKjNJtiJZQleFwcTthiZu5R2_YDzC5zA1KjAKC-PQvzCHsMXvQl4MV1C6nuW8SbgtuQpk2P4EwpDg8y4dtPbz0fpGyotccRuwlc6qwnxQbLox0wLq1MR4NSuMOkAdEUyeahY5IzwDVdvWrmH3rAk4wR5LB1-c4EQ11MH-m39dwi2QakP29oCtCNiVZKmhxGOtfqzKOdfRTfUBmDW1DIG4Kq0MgHx3as1wwLU46WsCcctPXm6eb3-o2sNyAwbL1-GmQURkRQQew-eB2r-SFF0i3PWNQ9NgQeKy2CmMxsAEvYTbpuAF4AQDiAWE4umrWZAGAaAGLoAH96nR1RioB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WKPJro_v7ZUDYAGACgGYCwHICwGADAGqDQJJTuoNEwifu7CP7-2VAxWRikYEHeB-MXnwDQKIDgmwE86IlCO4E-QD2BMKiBQB2BQB0BUByhYCCgD4FgGAFwGyFxAYAioKNDk3MDIxMjIyMVAG6BcEqhgXCQAAAADwMPVAEgo0OTcwMjEyMjIxGAGyGAkSAuVrGC4iAQDQGQHYGQE&ae=1&num=1&cid=CAQSiwIAEQoqgQP7YmMLmJG6gpTs7Iu-sysxECuK_yBLP0DXtzf0cK0X5u9UZPksYqkdjOUMW4llyMBK6xn9u20L8xDiFjvE_TmoO5EKMJvhFglBvdt1ZnbM3jqg8o9Ky6J-eBIbT0sKPnrSiCvZVKDeRt-wtcK0kHehsfGHaEd69u4ZE-e7_LbJmsc1cSZ7cOg8OCH89FNCFvpBUOi43c7zVLD4Dp5y3DKoa_PP_RZL5YTKPiD62TNZe9QygpKBzQQtvyf6bW4UV9aq_SjuzMvHqMTB-2LAnU-xrXQr6N0fPXT5tFSIJs-Kze0Q3Dca_kIEZ0yDWnDHsf5tKamFgPx6evUCOQYuxHWTAHI1nTEYAQ&sig=AOD64_2Su7X9MVQ5MwQrZEBfKl55l_YpAA&client=ca-pub-1056034821646296&dbm_c=AKAmf-Cg_U7nYeXimJZbMRJdXbNqFfuM2Xze48uQQcCwslFJGaX-825pzW7f5nd8KZXt0szE6UsLcb8S9zf4V0rvFrGOwTpyygGmViGO9Gc7iYqHYQiQ4T67mdyztmqmNQA-ecRa_-fvGtyGnZDhUnqLTT34J1_JQ-vHX66RxgQTzcp0lHxZAs5gwV3Tb7GCxQNQ6UYMc1SdIEsFUmbMqlnWUs-6KiHZj2g5hNhOM2LTy-nnuXlEakcr5InKGh-SQVhttl4oM39nUhGXzW-7kA8JE_KBDr-1fYaNmMatwrSNinMx2f_UMjo&dbm_d=AKAmf-AENX0gRm6LwvhoqYt3X_MEbvkHaZYkhR5NM5-rl0Z3Sp_CNQQqLZL9qNcbKijpNQEPyr4nfHBeonkog7YxWwPaCH8EGKCeezWhlUJa5KQC5plQ0aHOOvooSD11RC-p5SSAPrJQq-jxD3OeCE21VUNJf4hRZbq8iccRYqzxJrMs-21vVGvX3hQ9qJ2gV_JGhRPfYK0RP8jLRq5GMLvR1XdzMM7X6Y1BucQyYSuCr4R2l-joB2ycnF8jZp8z55umQQQGBS5fE2uvLYsIECk_ZoBk5hRUIvb7m4qtZqWcc6QVUCr6Pv36ZR_fBzeqvH2bQrUcdUk2c7aItTRLXRDLzx_Ta-Gc8nC2ni0NtwcxtbkMWnr5BkEnXosqKA0hQ5c080uOt09y9y6Og1lWx1eTzKeOBzplLf-wsAe0fIXYmRE8jnEFoKk&rf=1&nb=8&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIibawj-_tlQMVkYpGBB3gfjF5EAEYASAAEgI6QfD_BwE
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
          - link "Scripting Languages" [ref=e47] [cursor=pointer]:
            - generic "Scripting Languages" [ref=e48]
            - img [ref=e50]
          - link "Programming" [ref=e52] [cursor=pointer]:
            - generic "Programming" [ref=e53]
            - img [ref=e55]
          - link "Networking" [ref=e57] [cursor=pointer]:
            - generic "Networking" [ref=e58]
            - img [ref=e60]
          - link "Web Apps & Online Tools" [ref=e62] [cursor=pointer]:
            - generic "Web Apps & Online Tools" [ref=e63]
            - img [ref=e65]
          - link "Technical Reference" [ref=e67] [cursor=pointer]:
            - generic "Technical Reference" [ref=e68]
            - img [ref=e70]
          - link "Software" [ref=e72] [cursor=pointer]:
            - generic "Software" [ref=e73]
            - img [ref=e75]
          - link "Internet Software" [ref=e77] [cursor=pointer]:
            - generic "Internet Software" [ref=e78]
            - img [ref=e80]
          - link "Computers & Electronics" [ref=e82] [cursor=pointer]:
            - generic "Computers & Electronics" [ref=e83]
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
        - paragraph [ref=e98]: Another 'fun' aspect is that the visibility of elements is actually not in the html itself, but done magically by JQuery so you cannot trust exactly what the html is telling you. A user cannot fire click events at certain UI elements, but you might -- if you have a big enough hammer to hit it with.
        - menu [ref=e99]:
          - menuitem "Disabled" [disabled] [ref=e100]: Disabled
          - menuitem "Enabled" [ref=e102] [cursor=pointer]: Enabled
          - menu [ref=e104]:
            - menuitem "Downloads" [ref=e105] [cursor=pointer]: Downloads
            - menu [ref=e107]:
              - menuitem "PDF" [ref=e108] [cursor=pointer]
              - menuitem "CSV" [ref=e109] [cursor=pointer]
              - menuitem "Excel" [ref=e110] [cursor=pointer]
            - menuitem "Back to JQuery UI" [ref=e111] [cursor=pointer]
      - insertion [ref=e113]:
        - generic [ref=e116]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e118]: Discover more
          - link "Dictionaries & Encyclopedias" [ref=e119] [cursor=pointer]:
            - generic "Dictionaries & Encyclopedias" [ref=e120]
            - img [ref=e122]
          - link "Factory Automation" [ref=e124] [cursor=pointer]:
            - generic "Factory Automation" [ref=e125]
            - img [ref=e127]
          - link "Web Browsers" [ref=e129] [cursor=pointer]:
            - generic "Web Browsers" [ref=e130]
            - img [ref=e132]
          - link "Web Design & Development" [ref=e134] [cursor=pointer]:
            - generic "Web Design & Development" [ref=e135]
            - img [ref=e137]
          - link "Development Tools" [ref=e139] [cursor=pointer]:
            - generic "Development Tools" [ref=e140]
            - img [ref=e142]
          - link "E-commerce Bookstore Website" [ref=e144] [cursor=pointer]:
            - generic "E-commerce Bookstore Website" [ref=e145]
            - img [ref=e147]
          - link "Playwright Login Scenarios" [ref=e149] [cursor=pointer]:
            - generic "Playwright Login Scenarios" [ref=e150]
            - img [ref=e152]
          - link "Free Test Automation" [ref=e154] [cursor=pointer]:
            - generic "Free Test Automation" [ref=e155]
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
  - insertion [ref=e171]:
    - iframe [ref=e174]:
      - generic [ref=f35e2]:
        - link "Advertisement" [ref=f35e4] [cursor=pointer]:
          - /url: https://ad.doubleclick.net/pcs/click?xai=AKAOjssNu0MfOfEaLruqO6qnooeKR7gtzz8aQgDp2d7zyYojH662fC1PifOf0QX7mS2f0TP_t3ODexrUbHVPkgrco5axu9T5cCEHBhc_pVboA1AhegBYVtATgC5NCsiRgZ4Ig277vwxu8tiV2R_mY831KhPr3d48RTphXoh32voZowTvJIuuKGL9BMXtwsvZ9ArOu9enyGB3qf3idDppSonFn0rNOXqmPSjR745eVqjkNcwnO0K4lPeGojCb8V3OI-5w2aHezVYb__aq1MucOUf931MVkqrB8xraQ0LXTKnZ1uFXTCZaRT3M0wwiulRCBHStAGko5E7cO2uCORqA4FW2SWnx0Fv5UKARt3AXL8ARKvEDsj_hVUTnOR4MjhchC6db690l85SA6Y7492CDw93qH-nhdXyBpOCVAEBGtThaofBsT3Pff_5hCUW6ZT-VdLdPC9cgr99snqGJXrk3PorrPERvZFfsJ3he1x4MFpl-lxBGyzOnEFaS-v1ZOcMIh3eIkq2xvx1vkQM2-pB6Txm0l_KSF0iEb5q4JyRsbfqoapclRJYQ8k_s407ibfkEbDcyBv_XgNCZY4zcH9k-vYUgzgIWNoeNT6J-O5ee3wf8YY2MlMmoJi-K-GCeqBtS3zDNo9fo7kJNlNizYa_Rx0Nus38rDPSIdYWQOAr36qqFa8IZrUcStfjutDgZTnLBFX_iO2KDshHWJQfSo_3kOFGv2DtUHXpDre5OYMiIVGio5yNSfe5AJAYgziZCrmmEJZ6RsWP-W-fjS2J1C3JOX1dOsKyA-NtPN10n4ffXdWpvgvRvUHdl6hMzhahBQ81EiIGEbrKUsyoe2A6vxLHUFzN4iKAyKuFaAa3e2sQHtJ_HMZt3VWMv6c-xUoUwk0l7tv7WZpQXFHQLcQnpAxDnlf7X6qNl-OA4wvOYhcayYE1UtJhG3CpDcfHFtj28Petwh8RKPzhQV8qLf5eEkqRjXqYe-1RVf9auf-EfC4w37ADfculqnZnVaD9oHk3EyfNCEFieZFHhODH4z5Btwo9NMC78oMhdsuINDq89glEpbUzQsgRszap9JwA4oPzVmgpM9EibG4f2H8UfieyvMfxjOssG3pRn3vh0EizuoDvEgMwhjl3ZX-3VwebeH9pMGnnSZUXaZqBDyQ9wXCc-_-_wVt4iLxyNrIexgxG84tEDR928HkO7l9ntj_NfZuPVMVVmg9dcptLuBbZmvK36CDyk0kphnSMpcFabdn0kk2D_adaeZnLXZDVcNNFecbwdsrhEcWzLCPFCYVbF5jcRX0-jIEvfjcPZOhhFG2vwTcoNWA0LfkJSdq4lDPM42Lt5BQ7j0Nx4CCGem7gFB_DuHoA--sIBxrDNtlhATEfqwPILOXgvhluk3upsnywrkq9ykQTL6TjB-VRFvSvxXeQT2DsMmVS6wBzAJH9y5jvKCnQDocfYgUFfTRqhBNppuYCKDRqi9qiDc0LGyPHK-1dcYERy9lqGFL42_7WxIeR3MSbdtTzlvtNw_7ZRwrO3C6y6btdHuxBC4fznee4ndS-1Mb4ySgn5Dzty51j3qsrDAV90g8oVLsHw2xSWPMJP6Oo5Kx0ViE7sIeVxqfkL8MbqO30cMjYjMKGaYds0-vnjId3D7ETA7Ho4k2aI0HC_71dGHxoe34eIQLIB83-eci1Mg9ktUpSXP93VgExNjSUtESwC6i1Z6gKhEy6n1Ee8rMDYJQc4_DSe9Mtd7dXk3FHx4UqfYHGJJmIx_wdu8dXl8__Ajxy__Dko5pkGgqOzf6ccnRWNBuczBNirLr3iPP1Cr-u3GZ-VSBnR1V_Rdn009YzcUfUiMwMuKFrZ7OODk8dHwN75aHEx3HrN8e-6S-DUpYYH5yAEpG96ikO1QOOssyaYKbkj1FomkHsiErOnewfC8nHY3woj5ogVXGx9oa0I9J9izx-nPuZQb8j_GZ3wqmZ4SdH5_8gDrOkNNrDE1FpGqgkZlDtOTSshpuGy&sai=AMfl-YQJmQxKz4ymC0HyAj47vwRc6TT9tLM1CLrfC-3WRX69IwbRfWyAdxriFZziT-7h5g529FM4-tOXXMyHlaoGxHlQobgHJdEvjKaD53aCddzXcwSw2wOckrYwwx8qI5B5ScEoz7Itil53BT2wVJi-SnrHVdzS6oTDt8YPK1s2HceMn4cWLw_tGQMeT7i2cmTkX8OzvDklTR0RjELzXR8jxY9w6s32DXwNQgvfzC79gHB9JMHbWahFHVEDke-QykNHcA6ok04n4IKPKvBEYuMlp2Hn9wmwn6SkqOw-YllsL3DRWh71zaMLr-WmCZjPZWF-IPfVRKzk-ij33wnHaOssXpUaTyNeqXxPOOjrygcChOuXl35OIb5FxN72WSFSJgurbvOUxV1WNpXDQulzXIXO0eFENtGFcWxqGby2Rwp0KYiV61UjRnu34fSZQNs8r3fCXFEjYwqXtOZIuW95n4Q-vzG10QkAHNH9j5JE0g7VWII3CFj8EiGKulg29FuvjPY9Zmvu5mjdr-vMrWgOT7GsruvRXWNPaT9fpfv3KciNfMiq_zmCsmFnZiWkvTAA3wJAftrFkoYuw63HTdi4_pI78wtRKFK3kM18JuxTwNM7Dk6s6sBbae1obtKNzaqDg48m0UShpBeMUSSHPccvygq4zKSiOX8izBmr_PRF41xuVvhtateyA2PsjCfMEZcb_-j2wEUFhTkuW1zXYX6ooJP1wd8LUDlONUiy10f5NVGYsFdRPuO29oxDCEBU6etQB_i9IPRteeqR7JfwJuJws9ykNjlTP-gPFzCU1czAqYnKyG4mAngN4nG90xgZPvwCfzm0GI4jNLMBU-cwkFM0bi0yiBhXqfh6rxiLAl3cuUqi1XrntIZ3GncEWDUjxx5ApFvO0i_UmZTg7kblu7dvrs0YJGiQ_zK63bCgbhLu1K_vG6mJ2X1577LAK88&sig=Cg0ArKJSzN4THVHMzPpo&fbs_aeid=%5Bgw_fbsaeid%5D&crd=aHR0cHM6Ly9jaXRpLmNvbQ&urlfix=1&adurl=https://jobs.citi.com/employment/pune-maharashtra-india-technology-jobs/287/19627/1269750-1264418-8133375-1259229/4%3Fsource%3DAPPLICANT_SOURCE-3-266%26utm_source%3Drd_programmatic_display%26utm_medium%3Ddisplay%26utm_campaign%3Dglobal_technology%26utm_content%3Dnetwork%26utm_term%3D446353905
          - img "Advertisement" [ref=f35e5]
        - generic [ref=f35e6]:
          - generic:
            - img [ref=f35e10] [cursor=pointer]
            - button [ref=f35e12] [cursor=pointer]:
              - img [ref=f35e13]
  - generic [ref=e175]:
    - generic [ref=e176] [cursor=pointer]:
      - img [ref=e178]
      - link "Go to shopping options for Networking" [ref=e180]: Networking
    - button "Close shopping anchor" [ref=e181]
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
  30 |     const select_download_type_menu = page.locator('ul.ui-menu');
> 31 |     expect(select_download_type_menu).toBeVisible();
     |                                       ^ Error: expect(locator).toBeVisible() failed
  32 | 
  33 | 
  34 |   
  35 | })
```