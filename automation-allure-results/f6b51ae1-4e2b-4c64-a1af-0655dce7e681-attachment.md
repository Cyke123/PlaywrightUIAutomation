# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: otherTests\infiniteScroll.spec.js >> scrollbar
- Location: tests\otherTests\infiniteScroll.spec.js:4:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForLoadState: Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - paragraph [ref=e3]:
    - link "PMP Practice" [ref=e4] [cursor=pointer]:
      - /url: https://pmp.expandtesting.com/
    - text: "| Free PMP Certification Mock Exam Test +900 Questions & Quizzes"
    - link "Project Management" [ref=e5] [cursor=pointer]:
      - img [ref=e7]
      - text: Project Management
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
        - generic [active] [ref=f44e1]:
          - generic [ref=f44e7]:
            - generic [ref=f44e9]:
              - link "glasstec Düsseldorf" [ref=f44e12] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CBqGGU5pgarPlO5SjrQS9i-axBN7ipo6IAezb8eWIFp30jfewShABIJWUmaMBYOWCgIC8DqAB9_GA9j3IAQGpAn3SxGSxJLM-qAMBqgSqAk_Q_XpHcxhNa1IWUYirGq2HGnu2kylL_9TBeU8tBOFjPY3ygyrmT1cHDCuRcuRjh0v8w70QeF9fweSdesNu5FFntMwI-579ulvLYTddEMSCJ5sH5wW3ZziiN6fo3z8pT902fUjNlKpsZnxiiv-XK9KP8rdgQUXOP1orZYwDXP0YnnSKhDZ0enduOUTc1oqmLWA223Wzg9h5yI80h6OHy6tAales4fuAlZpQRQnMYqStTnaBA_9KTERFxd8ywZn6BmP7hB4bfQKi4dmPLh6D4wy2iu6o9hHNBqjNskqQS5dh0lKk1q8lsmUJ8tkubUxrjEVZTAri-91DgeyUSiCrv7Io3JqCGFIdDVwdSpNcx0SAxfjCdzOBdMgcV884pwe_V7x1hVIVCRJ841DABKfkqOfeBeAEA4gFwI21sFmQBgGAB_ep0dUYqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggzCIBhEAEYnwMyCIqCgICAgIAIOg-AQIDAgICAgKiAAqiDgBBIvf3BOljC8e3WiOaVA2ABgAoBmAsByAsBgAwBogwMKgoKCI7fsQKV4rECqg0CSU7qDRMIj-Hv1ojmlQMVlFGLCh29hTlG8A0CiA4JsBPOiJQj2BMKiBQB2BQB0BUByhYCCgD4FgGAFwGyFxAYAioKNDk3MDIxMjIyMVAG6BcEqhgXCQAAAADg9vJAEgo0OTcwMjEyMjIxGAGyGAkSAuVrGAEiAQDQGQHYGQE&ae=1&num=1&cid=CAQSjAIAEQoqgSaQR_JeEHPxs2_Fmy56dpHstr-YJ4-_lRcTVFXdjAd0N3oWEYye6BhjccWxMRXSPcQkLi4ROTf2syAXIg8SAmShulgYlRmketmhUehHGN0MAJhbwxkSjFfJ1H-y9LckWqjIZPO2cuATXKZdreH3QHRdPRwd26d0MbyJtBa-DQEjMtHReOcjI5sT1VTol2jcYdx1PpvqNH6GZk5XBW0sDl5uh8edFNjr4pQBsr-NU2MH9WiDDdZOByQIumIfiLQ5p9GQRKQGr5pESn0PWDjqc8pdtJd8YIllYmgzUyGXc3rgU49xxHrMoAZkaP2u2ek18AgQn-XgNTrf9bgGbwEL74KD895fYzqlGAE&sig=AOD64_0vs9YychnA7tQis0Rkis8DbvUuRA&client=ca-pub-1056034821646296&dbm_c=AKAmf-CsH8u3AOouO-8vjRPJKo2DX61nHj-eWe64hl116jSfNE5Q9nFO6vbUKMxyl7eVS_sgweWEitiO_J3Kw0y2FwScEODvLfTA8qhPoClfJYx5e4PcnnCqS3X8jidJLGA0mxouEohc7dwcXaSwQzYh0_RuqPUnN2Tme-mDfiipHI55nqxFo6AKyxmpyJXuXC_YwiE1tEVbIYJAyCp8S16ejeVk1S02lmH2SzZo1ImW_ZjaQEEAe00uikXRdVCRGi_d4I0RTcI7JbVoriCBafHxsfT99nL0Mcg2egihWOythZRo5w71Hq4&dbm_d=AKAmf-Brs6IQNjhsItN0xdmZSGH5Ko9Xc0HLguTMAsuO4iLyx2CaCFvnUxHWIokHoZhu6CXwItoluO2wVWkxzHT9LgwZxg9yT7epaBxkZLTQba1YjgtaL9pDSTnLbDN5WtnvRBP7NRqUl0VKwmDevu82wdBawUV-6wBcxrAZyba4BlAq0KRJ-ycHSGb7o-xmA-AAsbgOmjF21zmki0fG-xXY-vDZwak2uzCQheXBdSXg4HfkBl_arcjNDw--I7HZICNW4rz24aARKIxfbl8OQAtpDWpZQjt8qXqAKFZPmzkslg8qw6w6AadR2mjL8-14PhLKgV-TTSV5I3yAMohxy1yRfOjienc1PVhJRuyqEhIIeLTeo6aO3gDWTzlvo2FQpdNRM8fWWw4hnQIDe_HLCSKwAiKy56MNizs7b5Cqic7n5yrwBSsBxYw&rf=1&nb=19&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMI89rv1ojmlQMVlFGLCh29hTlGEAEYASAAEgLRMvD_BwE
                - img "glasstec Düsseldorf" [ref=f44e13]
              - generic [ref=f44e14]:
                - generic "glasstec Düsseldorf" [ref=f44e16]:
                  - link "Experience glass 2026" [ref=f44e17] [cursor=pointer]:
                    - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CBqGGU5pgarPlO5SjrQS9i-axBN7ipo6IAezb8eWIFp30jfewShABIJWUmaMBYOWCgIC8DqAB9_GA9j3IAQGpAn3SxGSxJLM-qAMBqgSqAk_Q_XpHcxhNa1IWUYirGq2HGnu2kylL_9TBeU8tBOFjPY3ygyrmT1cHDCuRcuRjh0v8w70QeF9fweSdesNu5FFntMwI-579ulvLYTddEMSCJ5sH5wW3ZziiN6fo3z8pT902fUjNlKpsZnxiiv-XK9KP8rdgQUXOP1orZYwDXP0YnnSKhDZ0enduOUTc1oqmLWA223Wzg9h5yI80h6OHy6tAales4fuAlZpQRQnMYqStTnaBA_9KTERFxd8ywZn6BmP7hB4bfQKi4dmPLh6D4wy2iu6o9hHNBqjNskqQS5dh0lKk1q8lsmUJ8tkubUxrjEVZTAri-91DgeyUSiCrv7Io3JqCGFIdDVwdSpNcx0SAxfjCdzOBdMgcV884pwe_V7x1hVIVCRJ841DABKfkqOfeBeAEA4gFwI21sFmQBgGAB_ep0dUYqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggzCIBhEAEYnwMyCIqCgICAgIAIOg-AQIDAgICAgKiAAqiDgBBIvf3BOljC8e3WiOaVA2ABgAoBmAsByAsBgAwBogwMKgoKCI7fsQKV4rECqg0CSU7qDRMIj-Hv1ojmlQMVlFGLCh29hTlG8A0CiA4JsBPOiJQj2BMKiBQB2BQB0BUByhYCCgD4FgGAFwGyFxAYAioKNDk3MDIxMjIyMVAG6BcEqhgXCQAAAADg9vJAEgo0OTcwMjEyMjIxGAGyGAkSAuVrGAEiAQDQGQHYGQE&ae=1&num=1&cid=CAQSjAIAEQoqgSaQR_JeEHPxs2_Fmy56dpHstr-YJ4-_lRcTVFXdjAd0N3oWEYye6BhjccWxMRXSPcQkLi4ROTf2syAXIg8SAmShulgYlRmketmhUehHGN0MAJhbwxkSjFfJ1H-y9LckWqjIZPO2cuATXKZdreH3QHRdPRwd26d0MbyJtBa-DQEjMtHReOcjI5sT1VTol2jcYdx1PpvqNH6GZk5XBW0sDl5uh8edFNjr4pQBsr-NU2MH9WiDDdZOByQIumIfiLQ5p9GQRKQGr5pESn0PWDjqc8pdtJd8YIllYmgzUyGXc3rgU49xxHrMoAZkaP2u2ek18AgQn-XgNTrf9bgGbwEL74KD895fYzqlGAE&sig=AOD64_0vs9YychnA7tQis0Rkis8DbvUuRA&client=ca-pub-1056034821646296&dbm_c=AKAmf-CsH8u3AOouO-8vjRPJKo2DX61nHj-eWe64hl116jSfNE5Q9nFO6vbUKMxyl7eVS_sgweWEitiO_J3Kw0y2FwScEODvLfTA8qhPoClfJYx5e4PcnnCqS3X8jidJLGA0mxouEohc7dwcXaSwQzYh0_RuqPUnN2Tme-mDfiipHI55nqxFo6AKyxmpyJXuXC_YwiE1tEVbIYJAyCp8S16ejeVk1S02lmH2SzZo1ImW_ZjaQEEAe00uikXRdVCRGi_d4I0RTcI7JbVoriCBafHxsfT99nL0Mcg2egihWOythZRo5w71Hq4&dbm_d=AKAmf-Brs6IQNjhsItN0xdmZSGH5Ko9Xc0HLguTMAsuO4iLyx2CaCFvnUxHWIokHoZhu6CXwItoluO2wVWkxzHT9LgwZxg9yT7epaBxkZLTQba1YjgtaL9pDSTnLbDN5WtnvRBP7NRqUl0VKwmDevu82wdBawUV-6wBcxrAZyba4BlAq0KRJ-ycHSGb7o-xmA-AAsbgOmjF21zmki0fG-xXY-vDZwak2uzCQheXBdSXg4HfkBl_arcjNDw--I7HZICNW4rz24aARKIxfbl8OQAtpDWpZQjt8qXqAKFZPmzkslg8qw6w6AadR2mjL8-14PhLKgV-TTSV5I3yAMohxy1yRfOjienc1PVhJRuyqEhIIeLTeo6aO3gDWTzlvo2FQpdNRM8fWWw4hnQIDe_HLCSKwAiKy56MNizs7b5Cqic7n5yrwBSsBxYw&rf=1&nb=0&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMI89rv1ojmlQMVlFGLCh29hTlGEAEYASAAEgLRMvD_BwE
                - link "Your must-attend glass event - live in Germany, 20-23 October 2026." [ref=f44e20] [cursor=pointer]:
                  - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CBqGGU5pgarPlO5SjrQS9i-axBN7ipo6IAezb8eWIFp30jfewShABIJWUmaMBYOWCgIC8DqAB9_GA9j3IAQGpAn3SxGSxJLM-qAMBqgSqAk_Q_XpHcxhNa1IWUYirGq2HGnu2kylL_9TBeU8tBOFjPY3ygyrmT1cHDCuRcuRjh0v8w70QeF9fweSdesNu5FFntMwI-579ulvLYTddEMSCJ5sH5wW3ZziiN6fo3z8pT902fUjNlKpsZnxiiv-XK9KP8rdgQUXOP1orZYwDXP0YnnSKhDZ0enduOUTc1oqmLWA223Wzg9h5yI80h6OHy6tAales4fuAlZpQRQnMYqStTnaBA_9KTERFxd8ywZn6BmP7hB4bfQKi4dmPLh6D4wy2iu6o9hHNBqjNskqQS5dh0lKk1q8lsmUJ8tkubUxrjEVZTAri-91DgeyUSiCrv7Io3JqCGFIdDVwdSpNcx0SAxfjCdzOBdMgcV884pwe_V7x1hVIVCRJ841DABKfkqOfeBeAEA4gFwI21sFmQBgGAB_ep0dUYqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggzCIBhEAEYnwMyCIqCgICAgIAIOg-AQIDAgICAgKiAAqiDgBBIvf3BOljC8e3WiOaVA2ABgAoBmAsByAsBgAwBogwMKgoKCI7fsQKV4rECqg0CSU7qDRMIj-Hv1ojmlQMVlFGLCh29hTlG8A0CiA4JsBPOiJQj2BMKiBQB2BQB0BUByhYCCgD4FgGAFwGyFxAYAioKNDk3MDIxMjIyMVAG6BcEqhgXCQAAAADg9vJAEgo0OTcwMjEyMjIxGAGyGAkSAuVrGAEiAQDQGQHYGQE&ae=1&num=1&cid=CAQSjAIAEQoqgSaQR_JeEHPxs2_Fmy56dpHstr-YJ4-_lRcTVFXdjAd0N3oWEYye6BhjccWxMRXSPcQkLi4ROTf2syAXIg8SAmShulgYlRmketmhUehHGN0MAJhbwxkSjFfJ1H-y9LckWqjIZPO2cuATXKZdreH3QHRdPRwd26d0MbyJtBa-DQEjMtHReOcjI5sT1VTol2jcYdx1PpvqNH6GZk5XBW0sDl5uh8edFNjr4pQBsr-NU2MH9WiDDdZOByQIumIfiLQ5p9GQRKQGr5pESn0PWDjqc8pdtJd8YIllYmgzUyGXc3rgU49xxHrMoAZkaP2u2ek18AgQn-XgNTrf9bgGbwEL74KD895fYzqlGAE&sig=AOD64_0vs9YychnA7tQis0Rkis8DbvUuRA&client=ca-pub-1056034821646296&dbm_c=AKAmf-CsH8u3AOouO-8vjRPJKo2DX61nHj-eWe64hl116jSfNE5Q9nFO6vbUKMxyl7eVS_sgweWEitiO_J3Kw0y2FwScEODvLfTA8qhPoClfJYx5e4PcnnCqS3X8jidJLGA0mxouEohc7dwcXaSwQzYh0_RuqPUnN2Tme-mDfiipHI55nqxFo6AKyxmpyJXuXC_YwiE1tEVbIYJAyCp8S16ejeVk1S02lmH2SzZo1ImW_ZjaQEEAe00uikXRdVCRGi_d4I0RTcI7JbVoriCBafHxsfT99nL0Mcg2egihWOythZRo5w71Hq4&dbm_d=AKAmf-Brs6IQNjhsItN0xdmZSGH5Ko9Xc0HLguTMAsuO4iLyx2CaCFvnUxHWIokHoZhu6CXwItoluO2wVWkxzHT9LgwZxg9yT7epaBxkZLTQba1YjgtaL9pDSTnLbDN5WtnvRBP7NRqUl0VKwmDevu82wdBawUV-6wBcxrAZyba4BlAq0KRJ-ycHSGb7o-xmA-AAsbgOmjF21zmki0fG-xXY-vDZwak2uzCQheXBdSXg4HfkBl_arcjNDw--I7HZICNW4rz24aARKIxfbl8OQAtpDWpZQjt8qXqAKFZPmzkslg8qw6w6AadR2mjL8-14PhLKgV-TTSV5I3yAMohxy1yRfOjienc1PVhJRuyqEhIIeLTeo6aO3gDWTzlvo2FQpdNRM8fWWw4hnQIDe_HLCSKwAiKy56MNizs7b5Cqic7n5yrwBSsBxYw&rf=1&nb=7&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMI89rv1ojmlQMVlFGLCh29hTlGEAEYASAAEgLRMvD_BwE
            - generic [ref=f44e22]:
              - generic "glasstec Düsseldorf" [ref=f44e23]:
                - link "glasstec Düsseldorf" [ref=f44e24] [cursor=pointer]:
                  - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CBqGGU5pgarPlO5SjrQS9i-axBN7ipo6IAezb8eWIFp30jfewShABIJWUmaMBYOWCgIC8DqAB9_GA9j3IAQGpAn3SxGSxJLM-qAMBqgSqAk_Q_XpHcxhNa1IWUYirGq2HGnu2kylL_9TBeU8tBOFjPY3ygyrmT1cHDCuRcuRjh0v8w70QeF9fweSdesNu5FFntMwI-579ulvLYTddEMSCJ5sH5wW3ZziiN6fo3z8pT902fUjNlKpsZnxiiv-XK9KP8rdgQUXOP1orZYwDXP0YnnSKhDZ0enduOUTc1oqmLWA223Wzg9h5yI80h6OHy6tAales4fuAlZpQRQnMYqStTnaBA_9KTERFxd8ywZn6BmP7hB4bfQKi4dmPLh6D4wy2iu6o9hHNBqjNskqQS5dh0lKk1q8lsmUJ8tkubUxrjEVZTAri-91DgeyUSiCrv7Io3JqCGFIdDVwdSpNcx0SAxfjCdzOBdMgcV884pwe_V7x1hVIVCRJ841DABKfkqOfeBeAEA4gFwI21sFmQBgGAB_ep0dUYqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggzCIBhEAEYnwMyCIqCgICAgIAIOg-AQIDAgICAgKiAAqiDgBBIvf3BOljC8e3WiOaVA2ABgAoBmAsByAsBgAwBogwMKgoKCI7fsQKV4rECqg0CSU7qDRMIj-Hv1ojmlQMVlFGLCh29hTlG8A0CiA4JsBPOiJQj2BMKiBQB2BQB0BUByhYCCgD4FgGAFwGyFxAYAioKNDk3MDIxMjIyMVAG6BcEqhgXCQAAAADg9vJAEgo0OTcwMjEyMjIxGAGyGAkSAuVrGAEiAQDQGQHYGQE&ae=1&num=1&cid=CAQSjAIAEQoqgSaQR_JeEHPxs2_Fmy56dpHstr-YJ4-_lRcTVFXdjAd0N3oWEYye6BhjccWxMRXSPcQkLi4ROTf2syAXIg8SAmShulgYlRmketmhUehHGN0MAJhbwxkSjFfJ1H-y9LckWqjIZPO2cuATXKZdreH3QHRdPRwd26d0MbyJtBa-DQEjMtHReOcjI5sT1VTol2jcYdx1PpvqNH6GZk5XBW0sDl5uh8edFNjr4pQBsr-NU2MH9WiDDdZOByQIumIfiLQ5p9GQRKQGr5pESn0PWDjqc8pdtJd8YIllYmgzUyGXc3rgU49xxHrMoAZkaP2u2ek18AgQn-XgNTrf9bgGbwEL74KD895fYzqlGAE&sig=AOD64_0vs9YychnA7tQis0Rkis8DbvUuRA&client=ca-pub-1056034821646296&dbm_c=AKAmf-CsH8u3AOouO-8vjRPJKo2DX61nHj-eWe64hl116jSfNE5Q9nFO6vbUKMxyl7eVS_sgweWEitiO_J3Kw0y2FwScEODvLfTA8qhPoClfJYx5e4PcnnCqS3X8jidJLGA0mxouEohc7dwcXaSwQzYh0_RuqPUnN2Tme-mDfiipHI55nqxFo6AKyxmpyJXuXC_YwiE1tEVbIYJAyCp8S16ejeVk1S02lmH2SzZo1ImW_ZjaQEEAe00uikXRdVCRGi_d4I0RTcI7JbVoriCBafHxsfT99nL0Mcg2egihWOythZRo5w71Hq4&dbm_d=AKAmf-Brs6IQNjhsItN0xdmZSGH5Ko9Xc0HLguTMAsuO4iLyx2CaCFvnUxHWIokHoZhu6CXwItoluO2wVWkxzHT9LgwZxg9yT7epaBxkZLTQba1YjgtaL9pDSTnLbDN5WtnvRBP7NRqUl0VKwmDevu82wdBawUV-6wBcxrAZyba4BlAq0KRJ-ycHSGb7o-xmA-AAsbgOmjF21zmki0fG-xXY-vDZwak2uzCQheXBdSXg4HfkBl_arcjNDw--I7HZICNW4rz24aARKIxfbl8OQAtpDWpZQjt8qXqAKFZPmzkslg8qw6w6AadR2mjL8-14PhLKgV-TTSV5I3yAMohxy1yRfOjienc1PVhJRuyqEhIIeLTeo6aO3gDWTzlvo2FQpdNRM8fWWw4hnQIDe_HLCSKwAiKy56MNizs7b5Cqic7n5yrwBSsBxYw&rf=1&nb=1&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMI89rv1ojmlQMVlFGLCh29hTlGEAEYASAAEgLRMvD_BwE
              - link "Get Your Ticket" [ref=f44e28] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=CBqGGU5pgarPlO5SjrQS9i-axBN7ipo6IAezb8eWIFp30jfewShABIJWUmaMBYOWCgIC8DqAB9_GA9j3IAQGpAn3SxGSxJLM-qAMBqgSqAk_Q_XpHcxhNa1IWUYirGq2HGnu2kylL_9TBeU8tBOFjPY3ygyrmT1cHDCuRcuRjh0v8w70QeF9fweSdesNu5FFntMwI-579ulvLYTddEMSCJ5sH5wW3ZziiN6fo3z8pT902fUjNlKpsZnxiiv-XK9KP8rdgQUXOP1orZYwDXP0YnnSKhDZ0enduOUTc1oqmLWA223Wzg9h5yI80h6OHy6tAales4fuAlZpQRQnMYqStTnaBA_9KTERFxd8ywZn6BmP7hB4bfQKi4dmPLh6D4wy2iu6o9hHNBqjNskqQS5dh0lKk1q8lsmUJ8tkubUxrjEVZTAri-91DgeyUSiCrv7Io3JqCGFIdDVwdSpNcx0SAxfjCdzOBdMgcV884pwe_V7x1hVIVCRJ841DABKfkqOfeBeAEA4gFwI21sFmQBgGAB_ep0dUYqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggzCIBhEAEYnwMyCIqCgICAgIAIOg-AQIDAgICAgKiAAqiDgBBIvf3BOljC8e3WiOaVA2ABgAoBmAsByAsBgAwBogwMKgoKCI7fsQKV4rECqg0CSU7qDRMIj-Hv1ojmlQMVlFGLCh29hTlG8A0CiA4JsBPOiJQj2BMKiBQB2BQB0BUByhYCCgD4FgGAFwGyFxAYAioKNDk3MDIxMjIyMVAG6BcEqhgXCQAAAADg9vJAEgo0OTcwMjEyMjIxGAGyGAkSAuVrGAEiAQDQGQHYGQE&ae=1&num=1&cid=CAQSjAIAEQoqgSaQR_JeEHPxs2_Fmy56dpHstr-YJ4-_lRcTVFXdjAd0N3oWEYye6BhjccWxMRXSPcQkLi4ROTf2syAXIg8SAmShulgYlRmketmhUehHGN0MAJhbwxkSjFfJ1H-y9LckWqjIZPO2cuATXKZdreH3QHRdPRwd26d0MbyJtBa-DQEjMtHReOcjI5sT1VTol2jcYdx1PpvqNH6GZk5XBW0sDl5uh8edFNjr4pQBsr-NU2MH9WiDDdZOByQIumIfiLQ5p9GQRKQGr5pESn0PWDjqc8pdtJd8YIllYmgzUyGXc3rgU49xxHrMoAZkaP2u2ek18AgQn-XgNTrf9bgGbwEL74KD895fYzqlGAE&sig=AOD64_0vs9YychnA7tQis0Rkis8DbvUuRA&client=ca-pub-1056034821646296&dbm_c=AKAmf-CsH8u3AOouO-8vjRPJKo2DX61nHj-eWe64hl116jSfNE5Q9nFO6vbUKMxyl7eVS_sgweWEitiO_J3Kw0y2FwScEODvLfTA8qhPoClfJYx5e4PcnnCqS3X8jidJLGA0mxouEohc7dwcXaSwQzYh0_RuqPUnN2Tme-mDfiipHI55nqxFo6AKyxmpyJXuXC_YwiE1tEVbIYJAyCp8S16ejeVk1S02lmH2SzZo1ImW_ZjaQEEAe00uikXRdVCRGi_d4I0RTcI7JbVoriCBafHxsfT99nL0Mcg2egihWOythZRo5w71Hq4&dbm_d=AKAmf-Brs6IQNjhsItN0xdmZSGH5Ko9Xc0HLguTMAsuO4iLyx2CaCFvnUxHWIokHoZhu6CXwItoluO2wVWkxzHT9LgwZxg9yT7epaBxkZLTQba1YjgtaL9pDSTnLbDN5WtnvRBP7NRqUl0VKwmDevu82wdBawUV-6wBcxrAZyba4BlAq0KRJ-ycHSGb7o-xmA-AAsbgOmjF21zmki0fG-xXY-vDZwak2uzCQheXBdSXg4HfkBl_arcjNDw--I7HZICNW4rz24aARKIxfbl8OQAtpDWpZQjt8qXqAKFZPmzkslg8qw6w6AadR2mjL8-14PhLKgV-TTSV5I3yAMohxy1yRfOjienc1PVhJRuyqEhIIeLTeo6aO3gDWTzlvo2FQpdNRM8fWWw4hnQIDe_HLCSKwAiKy56MNizs7b5Cqic7n5yrwBSsBxYw&rf=1&nb=8&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMI89rv1ojmlQMVlFGLCh29hTlGEAEYASAAEgLRMvD_BwE
                - generic [ref=f44e32]:
                  - generic [ref=f44e33]: Get Your Ticket
                  - img [ref=f44e34]
          - img [ref=f44e39] [cursor=pointer]
          - button [ref=f44e41] [cursor=pointer]:
            - img [ref=f44e42]
    - paragraph [ref=e37]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e38] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e39]:
      - insertion [ref=e41]:
        - iframe [ref=e43]:
          - iframe [ref=f45e1]:
            - generic [ref=f48e1]:
              - generic [ref=f48e2]:
                - generic:
                  - img [ref=f48e6] [cursor=pointer]
                  - button [ref=f48e8] [cursor=pointer]:
                    - img [ref=f48e9]
              - insertion [ref=f48e16]:
                - iframe [ref=f48e17]:
                  - link "Advertisement" [ref=f63e4] [cursor=pointer]:
                    - /url: https://adclick.g.doubleclick.net/pcs/click?xai=AKAOjsvzFWVZZ2dYjLlDFxV2q4GEMypclcFlw5az5ZNOyjriSBbqNfRjD5XIV3IgzyxIBUgKwwazTum4OjuqqR0xmm2uinTt18rZsn4agePxXCsyozClx-UXph1Bf7TZh34I1fojGlFpWit-9pfK-oaqIxQL9v-S0_Funig1oq7zVeiSFVnGB98E19PGYdYp5AgWtjQPdSCdaoAVpFqr_0B8rTmSxvFi8FNompIj2MGP3oYDdj87OjTkXzXVa2HBxZl0HBtI9UByURqvBCZr2PnQWy6b_3fuU3x5h_348uHLyeJkeQ9Urae5QjOq_MpUtzLq4UnN1GfGL-7IOoselqQ6mFPTAKdPRk135WwnWyhVoWNRa17f6PkngN7T91IY0dhSQfn-WJue8mBJojovo6ChGpTD8zCUFddxjt0s-wLwGl_Fg5jXwDrnCIcogxdNckfd9x3fgD__CQNCYwfaXZT4N8K-Y4B1EtXFF-aM94Q8SmZArbE2c_wcaLZQU3f_paWeIUIUqnHPl9Etf_8a_s2_3AYXwN0lCfXrWWQPcaYlRMp188OgNc7obg-AfHhCjGkoWvwNpdfSyw3USBVqAtzVXy0Sh7DRyzHHYoUDumy_TXNq9XkZutqNtQ1GSkjf&sai=AMfl-YRoxE4-RiuskCCYX3_hHuHlOqi1UdfthfxmUUDpjhoWWAgp9DXTMftRDxRoAyTs5KGC2FtaBMWd79FyEYGVnU9JaaR7RrpgvWHbvG1DKGoDgibQZo5Bi6a6QH9_C9J1aQUj4zMVLqSi5_2_Af85to7HWcMRFegLTQdPbebpcedeuwHE7yEIuccT3Macs2h0yrUlcCZj2jmiHjnsbk7UauOr9mIFAdGv1ZMlbq4VjbBNprjEkoueCRRZL7WVcrb4ReawAcENy_DHwWXulUWLmEBs10MJeLvIQnaJIUlx303BusJJGGIAi_Ng0pxVnQ2ypNJGjgD4xboYobgwAY-KCB8qAELDVw&sig=Cg0ArKJSzPFgS_XYz6S0&cry=1&fbs_aeid=%5Bgw_fbsaeid%5D&urlfix=1&adurl=https://googleads.g.doubleclick.net/dbm/clk%3Fsa%3DL%26ai%3DC1IDnU5pgasaGPJ7Bs8IPtqXYoAL_74KSiAHQ0MKi8RX0qaqT3kYQASCVlJmjAWDlgoCAvA6gAe7l3uIByAEJqQJnHcj-DkJGPqgDAcgDmwSqBKwCT9AldYWlxOLluel6xCvYEPAel2sTQTp-DX--Qo_Rntq4Z4BJP_xd3l2iG2SI1zXl95wqP1gUsiL-2zfwgh9zEZTjzf3XkcRb9tC6X8edoNtM_uamGSALCbUf8iO02JQpnNsb2bpH3KGy5dHMnCFfyfz7SpjycH6NV-_JWeahUGq4fOQqgb__7TMIA47izj0DnrV4XqYb2bLVlQopqKRUuZTEGl7StFaRgN6XFIv5bw3QXvt6O8cZ4thHutGVd3J57RGdDTu2ZGqSnyfVfMAE6fGKGmJzOguvITpvk3_YNo4Qk8nXtSYxxl03q8kIPmrgV31cAVxl_iGlvGTGM01hPQc-uIA5uY0TkXXukuREJgEZpjA_UixVxnQ8gwLhS2nr_26kXdD-j4HZUXHvwASzuN_oiwXgBAOIBc-Lh_pSkAYBoAZNgAf6maGdAqgHp8yxAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgHn-GxAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAqgH59exAtgHANIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpYg7bu1ojmlQNgAYAKAZgLAcgLAYAMAaIMDCoKCgiO37ECleKxAqoNAklO6g0TCPOD8NaI5pUDFZ7gTAIdthIWJPANAYgOCbATx5a2I9gTDdgUAdAVAcoWAgoA-BYBgBcBshcQGAIqCjI0MDYzMzU3NDNQBqoYFwkAAAAAoLnhQBIKMjQwNjMzNTc0MxgBshgJEgL6UxhNIgEA0BkB%26ae%3D1%26num%3D1%26cid%3DCAQSjAIAEQoqgQ3S4zJYs0keo_w5M3IlPDZF5e_8mEOZUn8hHxQ1fAArnOu7kyJxYvqZvZ5CrNqFm-7FTu2U2xR29UOWmJp4eirIem0ioxzREsIYKcy4mCblwrEYgpobsZHCgJORaJrMqhYaGKrJi-FO2OYquajTiPniPWLIe_zVIG0mhnRqMGmrX4qGzcbYd-QTB_zjgNEXAWFWUS6tZHjhDcxeC6dOUf9tHl9KcG4E4M6FCRK0ZqyLNbP3odkQYyOQlqMitiOh2P9B1iXf2tTKhGvENDh7IE-UD2IMPochtQM6XqVQgiva5ywsJNtqFJ3ja9SPoXFdl3Ksnfcv2o3bfqBcqdrQcy8cr4M65UbMGAE%26sig%3DAOD64_12JR7TFvt728Xb3etS4KNqyNSAYw%26client%3Dca-pub-1056034821646296%26dbm_c%3DAKAmf-DpmaxsYeGpGa5YiT4yZoKj8_vi5YFXAKxzEY7DtysIJa88zXMvMGq0mGGsaYo9etsaJyYtR7QLAZDwLr5_KbeNks0P3jjoCInX1uCTk0zcZSR-Ow-iYCyo3p269GqOUtpVUGfztzRNmJTyire6X2CxWqKCngA4sX5FksHdOC44MXyTiNA6CnihFnjNhZ4nHuBNmMXJ2M-4-fsuUXY_0wEsyCQzzd8KvjqC0rjRCd6EgYiC5RXv9Sl0VsRiYdLYOScKmXwHi6qbnZpV0eSesyZGgGNXQ-bXSRdqNB3WDja4J1bVurEkATQq8mF5qW_FNW0mcFb6%26cry%3D1%26dbm_d%3DAKAmf-AUpjw8fUZKKSNOivDeM4junEfr2kRQUgbEcof8IqEaEjxw9B5_dLTYSgtQ6IvxRWblDFgJ5xM2EwlwoAxmMXBL3zB7G4fWafvYgTxGXmI0NjiGfd5YiO_0vT7oQyamLxemSfrPIOxaXD14tqpIeAJLhwzRg2wdaNwVqVdH3gUGwWDClAlixx10Ul8ZocsFRffHKuZbsgIxlh4bVhn6pPbrMk9sGldvbB1uOFuWgQF7ym3kLNr5KPtpulfb8QNxaUoj2f4n-Q7UctSrJPgHE4ZRFjfJgq9VV8G6xHVLnEe6s6dhYowjAtkz5MrvUji4HF4hQ_Fw9kw5-CawVLhkqJNjQOoCY7zZWi4yoy4bIOFaYJFhati4jTNWtG8VQl67jjDUaTr_TwyNGEHFlProIfo5P1oXU9Qq8tUmo_niaWCS1Ls4TxD5MRJA_Wu5EEmCa-5nXot_WQ9wkgqN1jso0xHI6U8m2BONayyAcnkkuO7OUcB3aUHXDMpxFBsedr-tuJeGsctwyFXtBfFuVq5O6eWbkAnlc6EsOSX0KQIvDk_0oMSZsxRI7Y3XduQpDNXufxTS0V2zCI3A-74Ap1jWT5qx-rNWWI4iaVG_NT9hg46oGIEhw0B7_13uXcLT9qYcOKt7N-BgOuBMHP2R5rPnBrTG6fPSSSgryqBoHiS86TFO1R7exLihidbG2Zd6WWFiYQeHd59YFjdjfm0fu3p0fJrxbShdhpajFPpJVZyIrpYrqLeRBXFwH2hQ4raXO-tDF79b0Po0%26adurl%3Dhttps://careers.unitedhealthgroup.com/search-jobs%253Facm%253D81405,81395,8738720,81391%2526alrpm%253D1269750%2526ascf%253D%25255b%25257B%252522key%252522:%252522ALL%252522,%252522value%252522:%252522%252522%25257D%25255d%2526src%253DUNS-19965%2526utm_source%253Dyoptima.com%2526utm_medium%253Ddisplay%2526utm_campaign%253DIndia%2526utm_content%253Dniche_site%2526utm_term%253D437132039%2526ss%253Dpaid%2526dclid%253D%2525edclid!%2526gad_source%253D7%2526gad_campaignid%253D23406078469
                    - img "Advertisement" [ref=f63e5]
      - generic [ref=e46]:
        - navigation "breadcrumb mb-2" [ref=e47]:
          - list [ref=e48]:
            - listitem [ref=e49]:
              - link "Home" [ref=e50] [cursor=pointer]:
                - /url: /
            - listitem [ref=e51]: / Infinite Scroll
        - heading "Infinite Scroll page for Automation Testing Practice" [level=1] [ref=e52]
        - generic [ref=e55]:
          - generic [ref=e56]:
            - text: "Timestamp : 1784715860063"
            - text: Et voluptate nobis qui est et molestiae qui velit voluptatem autem vel at sint qui consequatur ea fugiat illum quasi aut est sint consequuntur eius officia pariatur non dolores numquam ducimus iusto adipisci vitae sed voluptates quia non ipsum voluptatem dicta saepe ut et quia veritatis rerum et ut molestiae occaecati at cupiditate dolor sit et officiis excepturi dignissimos et assumenda maiores eum quibusdam similique ipsum aperiam id hic reiciendis voluptatem optio adipisci voluptatem alias et sapiente eaque id sed officiis alias non consequuntur quis accusamus possimus dolorum aut voluptatum ipsa temporibus repellat saepe soluta rerum provident assumenda quisquam est voluptatem est nam sed voluptate officiis dolore minus adipisci distinctio qui in est maxime et est fugiat et nam est quo quisquam eos id ea eveniet veritatis ratione commodi recusandae quisquam porro omnis assumenda magni illum iure aut nemo sapiente quae perferendis et eligendi nemo amet facilis quas nihil molestiae enim qui sint eos rerum animi illum excepturi nesciunt neque eligendi dolores magni magnam autem facilis voluptas labore voluptas explicabo sit delectus laborum repellendus qui ut autem blanditiis consectetur sit exercitationem est magni alias nostrum et dolores esse odio ab repudiandae mollitia eos veniam quidem vero placeat asperiores odio sed id omnis iusto voluptatem rerum aut similique cumque et nihil non molestiae quo cum ab maiores officiis consequatur sit ducimus culpa odio aspernatur consequuntur tempore et aut enim est fuga incidunt soluta corporis error quis quasi facere voluptatibus officia facere commodi rerum a quibusdam nemo voluptatem sint est dolorum corporis repellendus molestias quidem ipsam dolorem et perspiciatis quas mollitia reprehenderit cupiditate vel quod magni eos eligendi ut explicabo asperiores atque earum nihil consectetur tempore commodi exercitationem error perspiciatis eos voluptatem culpa voluptas nam perspiciatis quo deserunt esse est quas assumenda quia omnis totam possimus occaecati sit quia nulla fugit officiis. "
          - generic [ref=e57]:
            - text: "Timestamp : 1784715865122"
            - text: Laudantium at atque sint a cum quas similique fugiat quaerat aliquid molestiae assumenda qui quia molestias reprehenderit qui ut deserunt laudantium rem explicabo quam enim sed saepe enim quo ipsam harum ab aut voluptate a autem est harum quas enim quae explicabo ut ex incidunt voluptatibus ratione necessitatibus necessitatibus non provident sunt possimus unde id illo omnis velit quae voluptatem beatae labore rerum dolores pariatur et asperiores reprehenderit quaerat cum mollitia numquam autem amet laudantium voluptatem inventore odio voluptatem ullam consequatur qui possimus mollitia modi eaque minima sunt optio est qui deleniti fugiat dignissimos quia ipsam quo ut earum consequatur quos sed aspernatur est dolorem aperiam illo possimus iure in tempora consequatur deleniti voluptate dicta sit nobis officia culpa fugiat est nam voluptas placeat nihil labore nostrum ex accusantium fugiat sit ipsa unde aliquid aperiam autem consequuntur sit totam optio maiores molestias rem molestiae sequi qui et quisquam alias enim sed qui perspiciatis et illo aspernatur cupiditate voluptas nemo omnis et ad vel recusandae dolorem quia animi mollitia et qui quaerat laboriosam voluptatem eos distinctio officia ab animi magnam quia optio deserunt optio est earum temporibus quo impedit error officia at vitae illo est vero iste doloribus minus vitae excepturi omnis ut quo et eum perspiciatis saepe ut qui reiciendis dolores numquam sed enim excepturi sed ratione libero eius perspiciatis incidunt sit eveniet ipsum ex sequi esse qui molestiae quo facere maiores beatae labore atque non eligendi corporis iste praesentium nihil quidem officiis nihil quia laudantium sint debitis quas dolores nostrum aspernatur magni animi nisi ut quia qui enim nemo et dolorum voluptatem vitae facilis id reprehenderit laborum ex soluta repudiandae ipsum quo cum quia porro magnam qui dolores voluptas dolores similique magnam velit nostrum numquam quaerat repudiandae labore est ipsum eius nemo odio quo ut ut delectus suscipit quia. "
      - insertion [ref=e59]:
        - iframe [ref=e61]:
          - iframe [ref=f46e1]:
            - generic [ref=f50e1]:
              - generic [ref=f50e2]:
                - generic:
                  - img [ref=f50e6] [cursor=pointer]
                  - button [ref=f50e8] [cursor=pointer]:
                    - img [ref=f50e9]
              - insertion [ref=f50e16]:
                - iframe [ref=f50e17]:
                  - link "Advertisement" [ref=f67e4] [cursor=pointer]:
                    - /url: https://adclick.g.doubleclick.net/pcs/click?xai=AKAOjstAYcd0349ouFD9xxSlvRq7luooFIobq28krrCSzuvB8Mpo10gK4voQrypoZvgKHDHedm6bKD6N_MvWxgMlVF18VwVaiFYW6rO3dPxlkQATZz0RWEBOlfmzhUxcyGsPRi9SWz4lX8LY4iVLvy_fF-PWXw1Uv04NZpbdNvBCHhab2gR4l60UsbI5rq_PigCVLGM2PhxJVqXmVox6OQo9haRaVopHjpc4iLvMYPEwvefp81O3EcfuiBkhzyLqk0R-CuPeQW68JGk7vbLpHoyDjCgzkZRu4lH6KPFyc0ZeTSTEsaApkqfTPP14a2QYVMLIMSgtTG_NVHEu-0GeLeP-N2BzHE4KUyKPniybE0w2cWvI2yrUwYk2Cr8bd6g20JmEoF428LTVrzXc-szIEF3DeM4KWjLh9VzaLzJQoHovG8UDkAHFBJzSEcu16G0dPcBOm6xMSROZNvh56eGN4qXVwJTGNmaxz5iBQxlENWmlA1eJDk9KBdjAR8hYArPgx0GiZ8tJf2hp32Z7jq00MROEp-BrtbPSH2Z3kKY-PxP_1vOnVoiasEelDBOY2aeqNiVsoypaPvHb9L2RsGemMLg05NjzDmcZA5w-JgEM2aH6bxz_WCjc8EDogaJG2n2N&sai=AMfl-YQa5-i27YQL7oXQR6BggjJ9p_KLwfZ_9UVdQgzQiletLkNGDXeZkYXuFmwD9tFHEYqmqOysNJifH2TU8GJTdrLnJpr7csCwa4zjkom5zwd-fcSrHYeEJ2N_lWaahsNbIop2QK-Y6eBG2sjef_T6His7ienPZygyxCzrLf8s6FdQLCX3xnB2IXot2sBI-cGFeJR2PWHH1Vv-Vslonp-bDu1z85xQC2fpLcLgbct08vfTBlkJgD4z_I8KTZF2OxiPwmRi7KLKlc_u1dTh9kOa4UtWLfoBvwxPSXQ8MSRDD2wNzUA85BZ_cnqNUZj9rFkEyTw_OdNA2MyPVZbJvu8IRpBs1sf0dA&sig=Cg0ArKJSzP4PvCj_qvdM&cry=1&fbs_aeid=%5Bgw_fbsaeid%5D&urlfix=1&adurl=https://googleads.g.doubleclick.net/dbm/clk%3Fsa%3DL%26ai%3DCsstAVJpgaoQgpIjm3Q_oxdaJDv_vgpKIAdDQwqLxFfSpqpPeRhABIJWUmaMBYOWCgIC8DqAB7uXe4gHIAQmpAmcdyP4OQkY-qAMByAObBKoErAJP0G34QyGcHtxxAsafgTcMvHFZ4_wBFKFB4kPxZR-57WxV7qtgb9L4kIa6HS73h6BGYwizlPoRA4YprUl_Eg_19JWUZdskXoIscNKdlMob5QCNtEzYjk4WFKL9LrY-p5kl9lgGC3N1WkYUReIWQ2F_0T3VwGrVj9PPz2wDeI4znNRyUTqwR4vN-6rs8wHdLOWUUrZYlZ0PcmI4jocr97VL0Il98icz2GIDEPSIHQGDCPYwP8fVBXhtiai92MjkfHnl1GfFqKFPoT6ffixwdISBQb7HAbDXsfB85N97PhRECbiJCe8ntMZhBG47Zr7eihcxpEGrotNupo9QIXA0uxRZ5bDDK3JCq-sZN0dRP5c80VWlj7iqz4FqxnO176UylB3-oH24Z2inxD5IzjbABLO43-iLBeAEA4gFz4uH-lKQBgGgBk2AB_qZoZ0CqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrECqAfn17EC2AcA0ggzCIBhEAEYnwMyCIqCgICAgIAIOg-AQIDAgICAgKiAAqiDgBBIvf3BOliAre_WiOaVA2ABgAoBmAsByAsBgAwBogwMKgoKCI7fsQKV4rECqg0CSU7qDRMIqqDx1ojmlQMVJIS5BR3oojXh8A0BiA4JsBPHlrYj2BMN2BQB0BUByhYCCgD4FgGAFwGyFxAYAioKMjQwNjMzNTc0M1AGqhgXCQAAAABAXeRAEgoyNDA2MzM1NzQzGAGyGAkSAvpTGE0iAQDQGQE%26ae%3D1%26num%3D1%26cid%3DCAQSjAIAEQoqgZAMrH2tdHspXJubp4eSMzADgDd3EXon65Nqq7BruE1ofu1hsZCWBzQhMDj-RkWtEX_cqBv9W_XQeIrE1PELnm64fRyfa_-OWuBfcgfCN1Xk1nr7hY_e915DoZbOjLvM3UEewsKx2X6OzvD_v1UchX5E0sWqUzpnMPmuf3YSpSHBQQvw9Y6vqRnhjmDxLCjIGzQR-2L-3ZOJ6HOo5sTuSIxBVdz58zA-YRBKwVPJqFlXaXHriCaVemozNWgd49VbCsj1DDUDonG8yffTC_jlWcmHfS6IkgF3-qS6taD3YmgFP5KlmzpfAVnIFbAbM6JB6UJsY86QnvsFLfjj76YLFlUIUskvdTiCGAE%26sig%3DAOD64_3snJk1L9kkfe3Hjm1mVYZD2lNA9g%26client%3Dca-pub-1056034821646296%26dbm_c%3DAKAmf-B5mA4kjr77izFTCK6qyttq95wlsjhObXfPSu-J0hHsppYeJEwX5P-b7HCHVoHzXa2kDcNrNYzJk4sLPC1UogcjkwpQBitzAQXBee911Z5Q6jZ9OfiR3PD5NghUpWcMn-tmh4Pc8R4GQuQq0LAqyoKFKizem37wG4x7qZgTeqZidOkOT0uxIK1pu2m_fywxU-Zzcl4x44QgPNGDj6ZQ2ubsl0hWfKneFfzdUKj3vbGZpd4qerH-h-f-iVlQ8KbWtHll7UF281gXWiczAi830rSTsJ62qTipjONxBCMLPxGc5pRpnoOvpx2y4vux5-isZZq6EDst%26cry%3D1%26dbm_d%3DAKAmf-Cgu1WGnilKbEBFF60Q03cHi5czeAOItFpURv_vThcGN-T3cNUleCdHgYYF5ZdYHW1CZtqW3r-D0hRxQuRWBNeYtZH0IMZ3sRvXoh4BjQD2mfypbRhvn89Ek29TQHsFww3MBNN3RIiOVDqUzXnb0xI9sW5NqMh8qBBwrdYSfl4y3uIf4Ucy0jBt5e4nQTc4XBUqFZU9Q8CdmnczJ858EkhM-YpslcgVZEOHD02Bb1tpo54yu76fF45Mxc1nhmjD4DGXdBpMhqsf2BiY82d-NBHgXLcU0YToxymqcNTcA71AlbA5qW_2IRaZpjNxIfD3uKIFzAG4iMUk8LH3hszpq_ZwoJENApgR--FyKHdZ1S1Rn_oTFcgkcl4TKZvmPmADF-LRCmxjqBXy7WQ8TDTnLZh1ifnB6UUlcqsa7sUeWGg248F9vAzzLbSiZ8YGZNvh5NKybXVbr2XiHGBuaWg4pJwEj3BvYpqjGfcONox9K3qW58YmZSEzx5K5SQd9QMHjf7n2F9HVz7QuqJ52wC--U9J5ZtCRr5GqKrOnzroJN5grtgcIEoZfEfqwAwKZRoiA_MSCDTyA4dgB7ckCYar-d8bRuW8JH3IZCGftUa7Fcr4CkaDTtyAox6nLCrXhe3HiTxWgKOf4mJwGVtzd-IQHdxxS03YKosYxJ0TO2idwNgRy-NrAj2ZzdK83bo2dV1DSryrEjMVKSFcgYVe551ffB-JyVSG-OrKo1sqj_V0yS9PQrT7a-O_DZgrN3e_OlTsBoonbIGzg%26adurl%3Dhttps://careers.unitedhealthgroup.com/search-jobs%253Facm%253D81405,81395,8738720,81391%2526alrpm%253D1269750%2526ascf%253D%25255b%25257B%252522key%252522:%252522ALL%252522,%252522value%252522:%252522%252522%25257D%25255d%2526src%253DUNS-19965%2526utm_source%253Dyoptima.com%2526utm_medium%253Ddisplay%2526utm_campaign%253DIndia%2526utm_content%253Dniche_site%2526utm_term%253D437132039%2526ss%253Dpaid%2526dclid%253D%2525edclid!%2526gad_source%253D7%2526gad_campaignid%253D23406078469
                    - img "Advertisement" [ref=f67e5]
  - contentinfo [ref=e62]:
    - generic [ref=e67]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e68]
      - paragraph [ref=e69]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e70] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e72] [cursor=pointer]
  - insertion [ref=e74]:
    - iframe [ref=e77]:
      - generic [ref=f57e3]:
        - button [ref=f57e4]:
          - img [ref=f57e5]
        - generic [ref=f57e7]:
          - generic [ref=f57e9]:
            - generic [ref=f57e13]:
              - generic:
                - generic:
                  - generic:
                    - button "Pause video":
                      - img
              - button "Unmute video" [ref=f57e15] [cursor=pointer]
            - button "Replay" [ref=f57e23]:
              - img [ref=f57e25] [cursor=pointer]
            - img [ref=f57e30]
          - button "Learn more" [ref=f57e37] [cursor=pointer]
  - generic [ref=e78]:
    - generic [ref=e79] [cursor=pointer]:
      - img [ref=e81]
      - link "Go to shopping options for Factory Automation" [ref=e83]: Factory Automation
    - button "Close shopping anchor" [ref=e84]
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { removeAd } from './manageAdd';
  3  | 
  4  | test('scrollbar', async ({page})=>{
  5  | 
  6  |     await page.goto('https://practice.expandtesting.com/')
  7  |     console.log(await page.title());
  8  | 
  9  |     await page.locator('//a[@href="/infinite-scroll" and text()="Try it out"]').click();
  10 | 
  11 |     await removeAd(page);
  12 | 
  13 |     await expect(page.getByText('Infinite Scroll page for Automation Testing Practice')).toBeVisible();
  14 | 
  15 |     await page.waitForTimeout(5000);
  16 |     console.log('Num of records before scrolling: '+await page.locator('//b[contains(text(),"Timestamp :")]').count());
  17 | 
  18 |     for(let i=0;i<3;i++){
> 19 |         await Promise.all([page.waitForLoadState('networkidle'), page.mouse.wheel(0,2000)]);
     |                                 ^ Error: page.waitForLoadState: Test timeout of 30000ms exceeded.
  20 |     }
  21 | 
  22 | 
  23 |     console.log('Num of records afters scrolling: '+await page.locator('//b[contains(text(),"Timestamp :")]').count());
  24 | 
  25 |   
  26 | })
```