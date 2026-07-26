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
  - waiting for getByText('PDF CSV Excel', { exact: true }).locator('//li[text()="CSV"]')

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
        - generic [active] [ref=f25e1]:
          - generic [ref=f25e5]:
            - generic [ref=f25e6]:
              - link [ref=f25e7] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CfsITa7NkauGXOZyOjeYPvJzQ6Q6wmIaPiAG418Ha4xXtyY73sEoQASCVlJmjAWDlgoCAvA6gAffxgPY9yAEJqQLWFHpHJBOzPqgDAaoEpQJP0Btjfow4lCVseoxdV2QFs8XEhkcqU4evOv6jd3dlpPQWm-ID16sMoJkUGr1ORFSnH_dLDBXnqo_GStrdOysDkCTyKnkaVg1i94CO8aOPhGgtXKH_MPjR4NlHOdDWzOP8ENtv1m7dUKDF_JeobiriSeGPspTpJulCL81A4PTcgqXn6uGAfcv2fv8Qavb-Gc3aiMFbjTLZPn4v7W_Dwpl2Np1he0Axp_itqx3qPSnSBF4IuRa6mzEdJ2oZpMxOUrLQ-cTp-bs0YMrmt9LEJeCQzOJML35p_CSMCYhUhokmINX-MINrBdn9RxYUgrh6P-h9R1mah5sR2FWkZiFirY2_ARmLbo_MkEWXx3xr4YSDTr--ecrlE15b4bxxmPwYyF3WmeA1jcAEvYTbpuAF4AQDiAWE4umrWZAGAaAGLoAH96nR1RioB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WMiyhJbx7ZUDYAGACgGYCwHICwGADAGqDQJJTuoNEwji_IaW8e2VAxUcR8MGHTwONO3wDQKIDgmwE86IlCO4E-QD2BMKiBQB2BQB0BUByhYCCgD4FgGAFwGyFxAYAioKNDk3MDIxMjIyMVAG6BcEqhgXCQAAAADAffRAEgo0OTcwMjEyMjIxGAGyGAkSAuVrGC4iAQDQGQHYGQE&ae=1&num=1&cid=CAQSiwIAEQoqgXXJ_bKtLm2WsTyyCsBsX3IVFKfZjuvDOIuLtOp_RXD_qYnmrR417DvhnAAyJafAvjub66J8-CmhkjqnMwFXHR-UFi5PuVjtQHzPpt-Ati-nwXjAlbf3VQ68TJWnLIJiA5Hhi-sjR7hqKbwy0DZWCjW-tGJdtn7tHm3mFNpFCHLWei9JDjsCufpLjP218dNBHFnpSB2l1z3clhq1ijwLJMyHuAcOKQQYaCvm9PppUYEVr37eD7HWzAHxLuC2Oe3K5QBn4_t5_MDQ9779ORFYd7NFmywkGWINeHd27lSJ4Fp8bSJfDDqCofHGJFp8jD9P9DgW2o-7QinGqHBaQj95R2Z-bHmdPpwYAQ&sig=AOD64_2gxKrKGOCC1TrkiEK8qmMIqKHfUA&client=ca-pub-1056034821646296&dbm_c=AKAmf-Ai7fwgLWq_w9Rjhm3XjJmo-wRMYy53s-LEeEbU62CYjNF9s87bH9zQWnw--FsKO31WVPKwHkVOHj1eMegp1yQk9LZMYCEIOvH7ItCr_Ugv_kPcradZ1si3YPOx0WUV8eSRsNxyvfICGLYiCoki3zzcLHGvwYrBx-lZJMCyN6Ot1evuo3yjU7k38YrbqKD7yvwE5OfFpYiFWNyWSVxvgBoQvD9jy4OzWE-Y_C67xg41-g7on7lvh0VVJo-gY2_Omlg_ms9A6c0LsakIPVGmcqrlOvDijnCASMYfXI_gDOMotQhnUic&dbm_d=AKAmf-Bk8UZtMoVjwgl3fyFUdKNvJBT0zfSuM585Tipf_UEz_D-pJiYMkxBauQPrOMFpFN_JkZCZNzAI8LJFWcT0tCA0Ig6yGl5d26vPKu2hplj4yXPMNN2YLmpPYlDl5lAYqkYsp63fj-3adlU5NG9nPf_XdFeyPk4x6UxikApRWwuejTTbzXMpCCqZPuCvxehDAXq3bFXesmY0Pr6fltl6L_06ZCRjMGFLIygSrIBQTNKuA2ZelFhXmOlYLmcYNtuNCloE3ZZtAAM_pozSkPSbmqRnB2Aae6LcWlFkIwYNIA53rprTxo--o3ADwNzalCwX-ggbsa42_gTZGLXC8rtpFPm6LW3LvFlwUqs9IvTlhdW3RjAsMIKdp-N7CpTj-ult6bgU54VsfEZQbvfqymnURrF3dQaGHUps8z0tkrzCyMl9-xyAvuY&rf=1&nb=9&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIofmGlvHtlQMVHEfDBh08DjTtEAEYASAAEgJEn_D_BwE
                - img [ref=f25e8]
              - link "The future of glass" [ref=f25e11] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CfsITa7NkauGXOZyOjeYPvJzQ6Q6wmIaPiAG418Ha4xXtyY73sEoQASCVlJmjAWDlgoCAvA6gAffxgPY9yAEJqQLWFHpHJBOzPqgDAaoEpQJP0Btjfow4lCVseoxdV2QFs8XEhkcqU4evOv6jd3dlpPQWm-ID16sMoJkUGr1ORFSnH_dLDBXnqo_GStrdOysDkCTyKnkaVg1i94CO8aOPhGgtXKH_MPjR4NlHOdDWzOP8ENtv1m7dUKDF_JeobiriSeGPspTpJulCL81A4PTcgqXn6uGAfcv2fv8Qavb-Gc3aiMFbjTLZPn4v7W_Dwpl2Np1he0Axp_itqx3qPSnSBF4IuRa6mzEdJ2oZpMxOUrLQ-cTp-bs0YMrmt9LEJeCQzOJML35p_CSMCYhUhokmINX-MINrBdn9RxYUgrh6P-h9R1mah5sR2FWkZiFirY2_ARmLbo_MkEWXx3xr4YSDTr--ecrlE15b4bxxmPwYyF3WmeA1jcAEvYTbpuAF4AQDiAWE4umrWZAGAaAGLoAH96nR1RioB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WMiyhJbx7ZUDYAGACgGYCwHICwGADAGqDQJJTuoNEwji_IaW8e2VAxUcR8MGHTwONO3wDQKIDgmwE86IlCO4E-QD2BMKiBQB2BQB0BUByhYCCgD4FgGAFwGyFxAYAioKNDk3MDIxMjIyMVAG6BcEqhgXCQAAAADAffRAEgo0OTcwMjEyMjIxGAGyGAkSAuVrGC4iAQDQGQHYGQE&ae=1&num=1&cid=CAQSiwIAEQoqgXXJ_bKtLm2WsTyyCsBsX3IVFKfZjuvDOIuLtOp_RXD_qYnmrR417DvhnAAyJafAvjub66J8-CmhkjqnMwFXHR-UFi5PuVjtQHzPpt-Ati-nwXjAlbf3VQ68TJWnLIJiA5Hhi-sjR7hqKbwy0DZWCjW-tGJdtn7tHm3mFNpFCHLWei9JDjsCufpLjP218dNBHFnpSB2l1z3clhq1ijwLJMyHuAcOKQQYaCvm9PppUYEVr37eD7HWzAHxLuC2Oe3K5QBn4_t5_MDQ9779ORFYd7NFmywkGWINeHd27lSJ4Fp8bSJfDDqCofHGJFp8jD9P9DgW2o-7QinGqHBaQj95R2Z-bHmdPpwYAQ&sig=AOD64_2gxKrKGOCC1TrkiEK8qmMIqKHfUA&client=ca-pub-1056034821646296&dbm_c=AKAmf-Ai7fwgLWq_w9Rjhm3XjJmo-wRMYy53s-LEeEbU62CYjNF9s87bH9zQWnw--FsKO31WVPKwHkVOHj1eMegp1yQk9LZMYCEIOvH7ItCr_Ugv_kPcradZ1si3YPOx0WUV8eSRsNxyvfICGLYiCoki3zzcLHGvwYrBx-lZJMCyN6Ot1evuo3yjU7k38YrbqKD7yvwE5OfFpYiFWNyWSVxvgBoQvD9jy4OzWE-Y_C67xg41-g7on7lvh0VVJo-gY2_Omlg_ms9A6c0LsakIPVGmcqrlOvDijnCASMYfXI_gDOMotQhnUic&dbm_d=AKAmf-Bk8UZtMoVjwgl3fyFUdKNvJBT0zfSuM585Tipf_UEz_D-pJiYMkxBauQPrOMFpFN_JkZCZNzAI8LJFWcT0tCA0Ig6yGl5d26vPKu2hplj4yXPMNN2YLmpPYlDl5lAYqkYsp63fj-3adlU5NG9nPf_XdFeyPk4x6UxikApRWwuejTTbzXMpCCqZPuCvxehDAXq3bFXesmY0Pr6fltl6L_06ZCRjMGFLIygSrIBQTNKuA2ZelFhXmOlYLmcYNtuNCloE3ZZtAAM_pozSkPSbmqRnB2Aae6LcWlFkIwYNIA53rprTxo--o3ADwNzalCwX-ggbsa42_gTZGLXC8rtpFPm6LW3LvFlwUqs9IvTlhdW3RjAsMIKdp-N7CpTj-ult6bgU54VsfEZQbvfqymnURrF3dQaGHUps8z0tkrzCyMl9-xyAvuY&rf=1&nb=0&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIofmGlvHtlQMVHEfDBh08DjTtEAEYASAAEgJEn_D_BwE
            - generic [ref=f25e12]:
              - link [ref=f25e13] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CfsITa7NkauGXOZyOjeYPvJzQ6Q6wmIaPiAG418Ha4xXtyY73sEoQASCVlJmjAWDlgoCAvA6gAffxgPY9yAEJqQLWFHpHJBOzPqgDAaoEpQJP0Btjfow4lCVseoxdV2QFs8XEhkcqU4evOv6jd3dlpPQWm-ID16sMoJkUGr1ORFSnH_dLDBXnqo_GStrdOysDkCTyKnkaVg1i94CO8aOPhGgtXKH_MPjR4NlHOdDWzOP8ENtv1m7dUKDF_JeobiriSeGPspTpJulCL81A4PTcgqXn6uGAfcv2fv8Qavb-Gc3aiMFbjTLZPn4v7W_Dwpl2Np1he0Axp_itqx3qPSnSBF4IuRa6mzEdJ2oZpMxOUrLQ-cTp-bs0YMrmt9LEJeCQzOJML35p_CSMCYhUhokmINX-MINrBdn9RxYUgrh6P-h9R1mah5sR2FWkZiFirY2_ARmLbo_MkEWXx3xr4YSDTr--ecrlE15b4bxxmPwYyF3WmeA1jcAEvYTbpuAF4AQDiAWE4umrWZAGAaAGLoAH96nR1RioB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WMiyhJbx7ZUDYAGACgGYCwHICwGADAGqDQJJTuoNEwji_IaW8e2VAxUcR8MGHTwONO3wDQKIDgmwE86IlCO4E-QD2BMKiBQB2BQB0BUByhYCCgD4FgGAFwGyFxAYAioKNDk3MDIxMjIyMVAG6BcEqhgXCQAAAADAffRAEgo0OTcwMjEyMjIxGAGyGAkSAuVrGC4iAQDQGQHYGQE&ae=1&num=1&cid=CAQSiwIAEQoqgXXJ_bKtLm2WsTyyCsBsX3IVFKfZjuvDOIuLtOp_RXD_qYnmrR417DvhnAAyJafAvjub66J8-CmhkjqnMwFXHR-UFi5PuVjtQHzPpt-Ati-nwXjAlbf3VQ68TJWnLIJiA5Hhi-sjR7hqKbwy0DZWCjW-tGJdtn7tHm3mFNpFCHLWei9JDjsCufpLjP218dNBHFnpSB2l1z3clhq1ijwLJMyHuAcOKQQYaCvm9PppUYEVr37eD7HWzAHxLuC2Oe3K5QBn4_t5_MDQ9779ORFYd7NFmywkGWINeHd27lSJ4Fp8bSJfDDqCofHGJFp8jD9P9DgW2o-7QinGqHBaQj95R2Z-bHmdPpwYAQ&sig=AOD64_2gxKrKGOCC1TrkiEK8qmMIqKHfUA&client=ca-pub-1056034821646296&dbm_c=AKAmf-Ai7fwgLWq_w9Rjhm3XjJmo-wRMYy53s-LEeEbU62CYjNF9s87bH9zQWnw--FsKO31WVPKwHkVOHj1eMegp1yQk9LZMYCEIOvH7ItCr_Ugv_kPcradZ1si3YPOx0WUV8eSRsNxyvfICGLYiCoki3zzcLHGvwYrBx-lZJMCyN6Ot1evuo3yjU7k38YrbqKD7yvwE5OfFpYiFWNyWSVxvgBoQvD9jy4OzWE-Y_C67xg41-g7on7lvh0VVJo-gY2_Omlg_ms9A6c0LsakIPVGmcqrlOvDijnCASMYfXI_gDOMotQhnUic&dbm_d=AKAmf-Bk8UZtMoVjwgl3fyFUdKNvJBT0zfSuM585Tipf_UEz_D-pJiYMkxBauQPrOMFpFN_JkZCZNzAI8LJFWcT0tCA0Ig6yGl5d26vPKu2hplj4yXPMNN2YLmpPYlDl5lAYqkYsp63fj-3adlU5NG9nPf_XdFeyPk4x6UxikApRWwuejTTbzXMpCCqZPuCvxehDAXq3bFXesmY0Pr6fltl6L_06ZCRjMGFLIygSrIBQTNKuA2ZelFhXmOlYLmcYNtuNCloE3ZZtAAM_pozSkPSbmqRnB2Aae6LcWlFkIwYNIA53rprTxo--o3ADwNzalCwX-ggbsa42_gTZGLXC8rtpFPm6LW3LvFlwUqs9IvTlhdW3RjAsMIKdp-N7CpTj-ult6bgU54VsfEZQbvfqymnURrF3dQaGHUps8z0tkrzCyMl9-xyAvuY&rf=1&nb=19&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIofmGlvHtlQMVHEfDBh08DjTtEAEYASAAEgJEn_D_BwE
                - img [ref=f25e14]
              - link "glasstec Düsseldorf" [ref=f25e16] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CfsITa7NkauGXOZyOjeYPvJzQ6Q6wmIaPiAG418Ha4xXtyY73sEoQASCVlJmjAWDlgoCAvA6gAffxgPY9yAEJqQLWFHpHJBOzPqgDAaoEpQJP0Btjfow4lCVseoxdV2QFs8XEhkcqU4evOv6jd3dlpPQWm-ID16sMoJkUGr1ORFSnH_dLDBXnqo_GStrdOysDkCTyKnkaVg1i94CO8aOPhGgtXKH_MPjR4NlHOdDWzOP8ENtv1m7dUKDF_JeobiriSeGPspTpJulCL81A4PTcgqXn6uGAfcv2fv8Qavb-Gc3aiMFbjTLZPn4v7W_Dwpl2Np1he0Axp_itqx3qPSnSBF4IuRa6mzEdJ2oZpMxOUrLQ-cTp-bs0YMrmt9LEJeCQzOJML35p_CSMCYhUhokmINX-MINrBdn9RxYUgrh6P-h9R1mah5sR2FWkZiFirY2_ARmLbo_MkEWXx3xr4YSDTr--ecrlE15b4bxxmPwYyF3WmeA1jcAEvYTbpuAF4AQDiAWE4umrWZAGAaAGLoAH96nR1RioB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WMiyhJbx7ZUDYAGACgGYCwHICwGADAGqDQJJTuoNEwji_IaW8e2VAxUcR8MGHTwONO3wDQKIDgmwE86IlCO4E-QD2BMKiBQB2BQB0BUByhYCCgD4FgGAFwGyFxAYAioKNDk3MDIxMjIyMVAG6BcEqhgXCQAAAADAffRAEgo0OTcwMjEyMjIxGAGyGAkSAuVrGC4iAQDQGQHYGQE&ae=1&num=1&cid=CAQSiwIAEQoqgXXJ_bKtLm2WsTyyCsBsX3IVFKfZjuvDOIuLtOp_RXD_qYnmrR417DvhnAAyJafAvjub66J8-CmhkjqnMwFXHR-UFi5PuVjtQHzPpt-Ati-nwXjAlbf3VQ68TJWnLIJiA5Hhi-sjR7hqKbwy0DZWCjW-tGJdtn7tHm3mFNpFCHLWei9JDjsCufpLjP218dNBHFnpSB2l1z3clhq1ijwLJMyHuAcOKQQYaCvm9PppUYEVr37eD7HWzAHxLuC2Oe3K5QBn4_t5_MDQ9779ORFYd7NFmywkGWINeHd27lSJ4Fp8bSJfDDqCofHGJFp8jD9P9DgW2o-7QinGqHBaQj95R2Z-bHmdPpwYAQ&sig=AOD64_2gxKrKGOCC1TrkiEK8qmMIqKHfUA&client=ca-pub-1056034821646296&dbm_c=AKAmf-Ai7fwgLWq_w9Rjhm3XjJmo-wRMYy53s-LEeEbU62CYjNF9s87bH9zQWnw--FsKO31WVPKwHkVOHj1eMegp1yQk9LZMYCEIOvH7ItCr_Ugv_kPcradZ1si3YPOx0WUV8eSRsNxyvfICGLYiCoki3zzcLHGvwYrBx-lZJMCyN6Ot1evuo3yjU7k38YrbqKD7yvwE5OfFpYiFWNyWSVxvgBoQvD9jy4OzWE-Y_C67xg41-g7on7lvh0VVJo-gY2_Omlg_ms9A6c0LsakIPVGmcqrlOvDijnCASMYfXI_gDOMotQhnUic&dbm_d=AKAmf-Bk8UZtMoVjwgl3fyFUdKNvJBT0zfSuM585Tipf_UEz_D-pJiYMkxBauQPrOMFpFN_JkZCZNzAI8LJFWcT0tCA0Ig6yGl5d26vPKu2hplj4yXPMNN2YLmpPYlDl5lAYqkYsp63fj-3adlU5NG9nPf_XdFeyPk4x6UxikApRWwuejTTbzXMpCCqZPuCvxehDAXq3bFXesmY0Pr6fltl6L_06ZCRjMGFLIygSrIBQTNKuA2ZelFhXmOlYLmcYNtuNCloE3ZZtAAM_pozSkPSbmqRnB2Aae6LcWlFkIwYNIA53rprTxo--o3ADwNzalCwX-ggbsa42_gTZGLXC8rtpFPm6LW3LvFlwUqs9IvTlhdW3RjAsMIKdp-N7CpTj-ult6bgU54VsfEZQbvfqymnURrF3dQaGHUps8z0tkrzCyMl9-xyAvuY&rf=1&nb=1&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIofmGlvHtlQMVHEfDBh08DjTtEAEYASAAEgJEn_D_BwE
              - link "Get Your Ticket" [ref=f25e17] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CfsITa7NkauGXOZyOjeYPvJzQ6Q6wmIaPiAG418Ha4xXtyY73sEoQASCVlJmjAWDlgoCAvA6gAffxgPY9yAEJqQLWFHpHJBOzPqgDAaoEpQJP0Btjfow4lCVseoxdV2QFs8XEhkcqU4evOv6jd3dlpPQWm-ID16sMoJkUGr1ORFSnH_dLDBXnqo_GStrdOysDkCTyKnkaVg1i94CO8aOPhGgtXKH_MPjR4NlHOdDWzOP8ENtv1m7dUKDF_JeobiriSeGPspTpJulCL81A4PTcgqXn6uGAfcv2fv8Qavb-Gc3aiMFbjTLZPn4v7W_Dwpl2Np1he0Axp_itqx3qPSnSBF4IuRa6mzEdJ2oZpMxOUrLQ-cTp-bs0YMrmt9LEJeCQzOJML35p_CSMCYhUhokmINX-MINrBdn9RxYUgrh6P-h9R1mah5sR2FWkZiFirY2_ARmLbo_MkEWXx3xr4YSDTr--ecrlE15b4bxxmPwYyF3WmeA1jcAEvYTbpuAF4AQDiAWE4umrWZAGAaAGLoAH96nR1RioB6fMsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB5_hsQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WMiyhJbx7ZUDYAGACgGYCwHICwGADAGqDQJJTuoNEwji_IaW8e2VAxUcR8MGHTwONO3wDQKIDgmwE86IlCO4E-QD2BMKiBQB2BQB0BUByhYCCgD4FgGAFwGyFxAYAioKNDk3MDIxMjIyMVAG6BcEqhgXCQAAAADAffRAEgo0OTcwMjEyMjIxGAGyGAkSAuVrGC4iAQDQGQHYGQE&ae=1&num=1&cid=CAQSiwIAEQoqgXXJ_bKtLm2WsTyyCsBsX3IVFKfZjuvDOIuLtOp_RXD_qYnmrR417DvhnAAyJafAvjub66J8-CmhkjqnMwFXHR-UFi5PuVjtQHzPpt-Ati-nwXjAlbf3VQ68TJWnLIJiA5Hhi-sjR7hqKbwy0DZWCjW-tGJdtn7tHm3mFNpFCHLWei9JDjsCufpLjP218dNBHFnpSB2l1z3clhq1ijwLJMyHuAcOKQQYaCvm9PppUYEVr37eD7HWzAHxLuC2Oe3K5QBn4_t5_MDQ9779ORFYd7NFmywkGWINeHd27lSJ4Fp8bSJfDDqCofHGJFp8jD9P9DgW2o-7QinGqHBaQj95R2Z-bHmdPpwYAQ&sig=AOD64_2gxKrKGOCC1TrkiEK8qmMIqKHfUA&client=ca-pub-1056034821646296&dbm_c=AKAmf-Ai7fwgLWq_w9Rjhm3XjJmo-wRMYy53s-LEeEbU62CYjNF9s87bH9zQWnw--FsKO31WVPKwHkVOHj1eMegp1yQk9LZMYCEIOvH7ItCr_Ugv_kPcradZ1si3YPOx0WUV8eSRsNxyvfICGLYiCoki3zzcLHGvwYrBx-lZJMCyN6Ot1evuo3yjU7k38YrbqKD7yvwE5OfFpYiFWNyWSVxvgBoQvD9jy4OzWE-Y_C67xg41-g7on7lvh0VVJo-gY2_Omlg_ms9A6c0LsakIPVGmcqrlOvDijnCASMYfXI_gDOMotQhnUic&dbm_d=AKAmf-Bk8UZtMoVjwgl3fyFUdKNvJBT0zfSuM585Tipf_UEz_D-pJiYMkxBauQPrOMFpFN_JkZCZNzAI8LJFWcT0tCA0Ig6yGl5d26vPKu2hplj4yXPMNN2YLmpPYlDl5lAYqkYsp63fj-3adlU5NG9nPf_XdFeyPk4x6UxikApRWwuejTTbzXMpCCqZPuCvxehDAXq3bFXesmY0Pr6fltl6L_06ZCRjMGFLIygSrIBQTNKuA2ZelFhXmOlYLmcYNtuNCloE3ZZtAAM_pozSkPSbmqRnB2Aae6LcWlFkIwYNIA53rprTxo--o3ADwNzalCwX-ggbsa42_gTZGLXC8rtpFPm6LW3LvFlwUqs9IvTlhdW3RjAsMIKdp-N7CpTj-ult6bgU54VsfEZQbvfqymnURrF3dQaGHUps8z0tkrzCyMl9-xyAvuY&rf=1&nb=8&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIofmGlvHtlQMVHEfDBh08DjTtEAEYASAAEgJEn_D_BwE
                - generic [ref=f25e19]: Get Your Ticket
          - img [ref=f25e23] [cursor=pointer]
          - button [ref=f25e25] [cursor=pointer]:
            - img [ref=f25e26]
    - paragraph [ref=e37]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e38] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e39]:
      - insertion [ref=e41]:
        - iframe [ref=e43]:
          - iframe [ref=f26e1]:
            - generic [ref=f28e2]:
              - iframe [ref=f28e5]:
                - generic [ref=f52e3] [cursor=pointer]:
                  - img [ref=f52e6]
                  - img [ref=f52e9]
                  - img [ref=f52e12]
                  - img [ref=f52e16]
                  - generic [ref=f52e21]: Nature
                  - generic [ref=f52e27]: Colours of
                  - button "Discover More" [ref=f52e30]:
                    - generic: Discover More
              - generic [ref=f28e6]:
                - generic:
                  - img [ref=f28e10] [cursor=pointer]
                  - button [ref=f28e12] [cursor=pointer]:
                    - img [ref=f28e13]
      - generic [ref=e46]:
        - navigation "breadcrumb mb-2" [ref=e47]:
          - list [ref=e48]:
            - listitem [ref=e49]:
              - link "Home" [ref=e50] [cursor=pointer]:
                - /url: /
            - listitem [ref=e51]: / jQuery UI Menu
        - heading "jQuery UI Menu page for Automation Testing Practice" [level=1] [ref=e52]
        - paragraph [ref=e53]:
          - link "JQuery UI Menus" [ref=e54] [cursor=pointer]:
            - /url: https://api.jqueryui.com/menu/
          - text: are a nice UI element from a user perspective, but poses an interesting automation challenge since it requires mouse operations and synchronization between them.
        - paragraph [ref=e55]: Another 'fun' aspect is that the visibility of elements is actually not in the html itself, but done magically by JQuery so you cannot trust exactly what the html is telling you. A user cannot fire click events at certain UI elements, but you might -- if you have a big enough hammer to hit it with.
        - menu [ref=e56]:
          - menuitem "Disabled" [disabled] [ref=e57]: Disabled
          - menuitem "Enabled" [ref=e59] [cursor=pointer]: Enabled
          - menu [ref=e61]:
            - menuitem "Downloads" [ref=e62] [cursor=pointer]: Downloads
            - menuitem "Back to JQuery UI" [ref=e64] [cursor=pointer]
      - insertion [ref=e66]:
        - iframe [ref=e68]:
          - iframe [ref=f27e1]:
            - generic [ref=f32e2]:
              - iframe [ref=f32e5]:
                - generic [ref=f54e3] [cursor=pointer]:
                  - img [ref=f54e6]
                  - img [ref=f54e9]
                  - img [ref=f54e12]
                  - img [ref=f54e16]
                  - generic [ref=f54e21]: Nature
                  - generic [ref=f54e27]: Colours of
                  - button "Discover More" [ref=f54e30]:
                    - generic: Discover More
              - generic [ref=f32e6]:
                - generic:
                  - img [ref=f32e10] [cursor=pointer]
                  - button [ref=f32e12] [cursor=pointer]:
                    - img [ref=f32e13]
  - contentinfo [ref=e69]:
    - generic [ref=e74]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e75]
      - paragraph [ref=e76]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e77] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e79] [cursor=pointer]
  - insertion [ref=e81]:
    - iframe [ref=e84]:
      - generic [ref=f39e2]:
        - link "Advertisement" [ref=f39e4] [cursor=pointer]:
          - /url: https://ad.doubleclick.net/pcs/click?xai=AKAOjstYavnnx0_-8wApYxLkNjmJZCsOgaAio2DkZsaI-Moy8khEX8Hsw6zBlvA-6PiHnkZZxeDR4y3sAag8Ag--3u6P7EnZW37kXIVbhZ_oj-1JXCqys3IvRk5ACsGVoID6DiQM-b37jdr-K3JO0jMNZnLJq8NJRlhUHtpIIV2_Ebm4A6AFkse3aa0E1tl_vxgp-3lvAg8OWODWCxQb_ls0Jsad_LllJNLjMYFWFnE0hczBP3fP_7ug0QCRrShvuEP26H-V54oOTDvuiVRr8pICIMgrpBUbkQAqA_ME2yf7QomyBuZeBMXwLpJKdvV46m733sXw19qqXL_vr8J1yfs8X9qYUTxbsT1S1-LRT3QIL6G3ExkzopOwWy4kiUTz_ai4IIKtFaOjUsn7HF5945_V6_sp8ztWNifipfyBTVm2nYzaw-I56VvFUQGqNxoAv__Vhij3elrIl9Ytb2c-PG7kd7QjpY3L2lX6_MSe1xRwoiQ-mVki5DBwPa2oF5CZ5sRzWifZKWTftg6vf4RHBaq0xU92Oqhnu6BPIBSskS5ngVrz3GVxuHWnaSECOhXU58y70DkGDZSBU4RUEU1Kec1OjvEXX6AzAuD3S3zu0YW80PjOVxkLptq6uuooyS9p5vLY5TEfBeeBZ6MT9FYiGxIo2Ki6XANFWq9DgMYH4d05C_l4mAL12s5CBya1fPjxYmO7TCEOjy9LxfL7XxylyZBJe06bTUcWLsaUInKbkgrdknXDi5ZxtD3d4nerUr1RKOojErxS3Xy-m0QNwR-lnQjFB814DoUs6uZ-1WdYiRTrzvxf_5anwqqB0CYkZ5SukNzranmlcUX7mx8sbX3EkD56Dfcd_NhHuPO-VYi8Qu6qjPXXmZ4MLo0N7J54IffTknCnneiNkrv92JOHAAUNIqVX05YPFDySfhP2oQafEbiDnvf1dOFwBLXIljBHKH1vzmaj5NkfhrKi6EzjtpNQDhZIe_ogxjP23LonB0q2Ykt49ahU_Nikru1EoUgUumn-q5cOFKOPAmaMxgxTnYsm7hrEYR8_ky0m5gASmDkxvGTyQy4DLFvpsGLPaIJHI8VAz4fKXUADnz6fCpdqyz3OWC4BcdlapscdpCI4Wrb7v-8t3pRPJRH9k49fpaGZpVaWagxVUKZ8D1mhmh005fBBfHrfNpsrJuMJjxFEDS06H6yfCHuH3cPFdfeLTZ5BGUz4VR5XBShooHluJxFNx4_WnigPTeut3T8DAp8Ft9jKwqMJsNz1mH57xz7knYvmDI35HVaJ_7KLyL2lGFVTifRnsYZg5Qm0fWosn-IUhz-eL77xkqV0gZBOVugkJgEQIvwLim8jz3ipZJuGrFWwhK1VBMZYhymmjeFZEZ1ZngEr5n0yxN0hYDk_EvuSeH_Oap7HWdyN1MD_6ZLRacu-l2gHzMzFNPO6-pvlKAgn98uemcGrXvd3L-OJHSk-aXaaGd7oYYRDSSJAA1PXSzqppIvjHTy01I0L3vPp0xtoI0L71qQkdanXCLE40w6dEAG3zZkyOzebnd7aC0QnU_L5kwXIpM8jl5oX-KVhQw1UW3SpD9HxXeK6MnN9IIZLCdUQBJ6T9u1Hq_pLlqMmSb9JOAwBzKHuOZbaI7zLUkUNY35U0vMGFT67xlhYFUZY-AG_OYqbVFIyU_QCKmTjS778dXMObEDNUynzh7NW7N3i5npw52zX9RZehPy1ziP7qYzwdL4YKdZgkLtBg0pbAlnTAk9I0J6gKdKuTc5ng8xP2SoQkmVs9fDGT04Xx6fxfzbbigdtQgYDpkP0-bNU_BsLOfuSQf-gjU9Er-HoryeYkdU2Ft4MFnR-uamEakZUbMGGJhh_ODNNlVO7EmnSXcgajTcpQu5ZkBDItPLi2czXMuJZQtGeFAsdIc-GU5ShPlN7DO2Be0BqKOHKW9IjR77JNQGovptC4wfLZwkm98fvTaQOPKG3-wMCuBexSD75xSeUH3nbYwbf4oajDyPL&sai=AMfl-YQwFcH_OMC4ePZjhlk_IiMDtwXrEnlru82hlHTQOlyZX6aphxg3gljWHbaN7BhWJFhIEkZpXiNR7FpbU4ttgQ5g68J4jHUy6kt2Gqf1JVWWwgrM5JoeDhKKGqgAIqTwGnfqhorzfDzp5I44DoxsuDKWrFy8XmIBO2_-1miwQfe3-P9o5vy4HDmzkFMuPbCAkt8VhfKz5EsCsaTufuYbD-99g2XLh2eSGWgmnFoh1lPGonp82MQyBS9gQ3LVvxnwjagUmts9ga0i4oRCTHv_2e6aBZ61gQ6GbQGdH2EN1xrtMyLjqQMPFZMWrmRDuzega5IJ8pyr3JEcK70ZlFjPKwtpQNicA7qrd3JH7c_229cawhu_1xyC4gvoQoQu6ePDFqQcwovflOnnVnOdWxYq2NGTvKtbn-NHj_3-1Fbzs7q1iHW5XYOby8Qqm7_2Du7iggMpacLe77-dhh5pQvzXTNBOuBBZTAGXVyacqOgiDTov8mGymFGSqDTVYxs8DScdMMEY9xiPObQlTxl6gEZ7hxUpJ6Lw99Q-okkIMWBr4Y2fgd63flTbsZtfFzgwt5XROpqTmab7VVIieUmA7HwvG51o4iNtIeOsdUFrx6jMvJeWjJtY1C09iAos2C0Z0mR2qWy9tsQ54kINXV9fk1e6TkXKnY5Ul4nlIat1tfBqONxVjXvFE0R6cPgibCuNDUQStEIiZLmeaLsfI0NLbob1PJ5Gxc5JB_RN-42-wtbMHUhLemT4VtG_2kLjNR_GmcSnRltpQ2pBjX8U7maMTthuF1HxJDhgvq97B3xqwusZeP4rn0s30eEWovyJBSf1P1cnhctBya_z73UyHo8QJw7LpQ0UXdV_QOE1ljwCQYZs3c4araY-J2wEJbpc7gFe60v060xW7rIvECN3QfRwuIA0woRZKq4q7ISu3_rYQLeqnBNCUea7GLHHS1g&sig=Cg0ArKJSzPQnUG3oU9Jz&fbs_aeid=%5Bgw_fbsaeid%5D&crd=aHR0cHM6Ly9jaXRpLmNvbQ&urlfix=1&adurl=https://jobs.citi.com/employment/pune-maharashtra-india-technology-jobs/287/19627/1269750-1264418-8133375-1259229/4%3Fsource%3DAPPLICANT_SOURCE-3-266%26utm_source%3Drd_programmatic_display%26utm_medium%3Ddisplay%26utm_campaign%3Dglobal_technology%26utm_content%3Dnetwork%26utm_term%3D446353905
          - img "Advertisement" [ref=f39e5]
        - generic [ref=f39e6]:
          - generic:
            - img [ref=f39e10] [cursor=pointer]
            - button [ref=f39e12] [cursor=pointer]:
              - img [ref=f39e13]
  - generic [ref=e85]:
    - generic [ref=e86] [cursor=pointer]:
      - img [ref=e88]
      - link "Go to shopping options for Factory Automation" [ref=e90]: Factory Automation
    - button "Close shopping anchor" [ref=e91]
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
  30 |     const select_download_type_menu = page.getByText('PDF CSV Excel',{exact:true});
> 31 |     await select_download_type_menu.locator('//li[text()="CSV"]').click();
     |                                                                   ^ Error: locator.click: Test timeout of 30000ms exceeded.
  32 | 
  33 | 
  34 |   
  35 | })
```