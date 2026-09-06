# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: practiceApps\notesApp\addNote.spec.js >> add note
- Location: tests\practiceApps\notesApp\addNote.spec.js:4:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByTestId('login-email')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - paragraph [ref=e3]:
    - link "PMP Practice" [ref=e4] [cursor=pointer]:
      - /url: https://pmp.expandtesting.com/
    - text: "| Free PMP Certification Mock Exam Test +900 Questions & Quizzes"
    - link "Earn Professional Certifications" [ref=e5] [cursor=pointer]:
      - img [ref=e7]
      - text: Earn Professional Certifications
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
        - generic [active] [ref=f3e1]:
          - generic [ref=f3e6]:
            - link [ref=f3e7] [cursor=pointer]:
              - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CiLMK4BKXapnKH_b0pt8P9MLMiQqxsPHvhwGAruusnhaPqeaSjw4QASCVlJmjAWDlgoCAvA6gAYjL2Z4pyAEJqQKKSXpMWPeDPqgDAcgDywSqBI0CT9AgCBWNIIWbRGIVCqbOxIlH2mcKVAYLjK7JBagDGK5QEDIDWZyrKyZk5rWUsC1_U3U6FsR-CAqv28K4v25gCQZAFsMkf_Awk0tsT9MDSuoUs00Z1l63_TLMui4rwE_B9hnMt7GSqP1KzyJQgfv27mpijcGtgWC5uuBjiVfSRJGoQTIPTRraCoVXe9UH7mshQhhoKL8z0RnlU0APXDBgDd9b2ZCrbSYh3gZ1m56_3vj1m_Mkvo-34U6fMxx7AXp8-Bi0tGawEmkBx3hn3HK94D4Kh_RJKNthGaPfSN_IlOAeFpaBH3ysZAkmEB-wSPDNpzJ_8NbwIb2-wR4tOZweG-fOj8PYACopuNkg2jDABMjenPDgBYgF2b3Qk1mgBi6AB4iDqv4DqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAf-6LECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAem67ECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggyCIBhEAEYHzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WIPip577zZYDYAGxCfrBdxB9IHSNgAoBmAsByAsBgAwBqg0CSU7IDQHqDRMIu8GpnvvNlgMVdrrpBR10ITOh8A0CiA4JsA64gtuEGdgTDNAVAcoWAgoA-BYBgBcBshcQGAEqCjQ5NzAyMTIyMjFQBroXAjgBqhgXCQAAAACw8gRBEgo0OTcwMjEyMjIxGAGyGAkSAuhYGC4iAQDQGAHoGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMImbqpnvvNlgMVdrrpBR10ITOhEAEYASAAEgLhJPD_BwE&num=1&cid=CAQSnwIAQM4h3LegAZvc65249A2o9LGoPqtU6VY-5OUFkz5JlD4FtRlxMt8IIVJw34bXYo1mSm5cSR_aAsnvsWchh6HbkIh6ymfignZU_JnkZNq0nSCVo4Cq4NcZGDtH-rCpMLn4aAIlcOOH3z4g9swoDQvbMr0AmfjkEpY3Q11NT3F8R6txtNDw07uRYynUD1ChsgP0QiR6omuezZT3o19m8ilkQSVJ-O5sahYsgBCmh-fO-4QbKjK8JTaRBPRdsj0LKRizRGXP7TzO_AQypO7yJ97JnGaOMrZ9CEiAt7ZYwceh9hLW35xn0_hdrrhOn_-VydhbcwEC9E-y5IHCGWsUy7DOtp-G5L6y-39ELlsu3Ci1yxSB-BmBDL-hXfblBKGODBgB&sig=AOD64_03VUX9uhchgOSJusQFW8HQjCLfgQ&client=ca-pub-1056034821646296&rf=1&nb=9&adurl=https://www.meshy.ai%3Futm_content%3D6720766264%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3D23922196692%26gad_source%3D5%26gad_campaignid%3D23931920089%26gclid%3DEAIaIQobChMImbqpnvvNlgMVdrrpBR10ITOhEAEYASAAEgLhJPD_BwE
              - img [ref=f3e8]
            - generic [ref=f3e10]:
              - generic [ref=f3e13]:
                - link "See Photo Become 3D" [ref=f3e17] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CiLMK4BKXapnKH_b0pt8P9MLMiQqxsPHvhwGAruusnhaPqeaSjw4QASCVlJmjAWDlgoCAvA6gAYjL2Z4pyAEJqQKKSXpMWPeDPqgDAcgDywSqBI0CT9AgCBWNIIWbRGIVCqbOxIlH2mcKVAYLjK7JBagDGK5QEDIDWZyrKyZk5rWUsC1_U3U6FsR-CAqv28K4v25gCQZAFsMkf_Awk0tsT9MDSuoUs00Z1l63_TLMui4rwE_B9hnMt7GSqP1KzyJQgfv27mpijcGtgWC5uuBjiVfSRJGoQTIPTRraCoVXe9UH7mshQhhoKL8z0RnlU0APXDBgDd9b2ZCrbSYh3gZ1m56_3vj1m_Mkvo-34U6fMxx7AXp8-Bi0tGawEmkBx3hn3HK94D4Kh_RJKNthGaPfSN_IlOAeFpaBH3ysZAkmEB-wSPDNpzJ_8NbwIb2-wR4tOZweG-fOj8PYACopuNkg2jDABMjenPDgBYgF2b3Qk1mgBi6AB4iDqv4DqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAf-6LECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAem67ECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggyCIBhEAEYHzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WIPip577zZYDYAGxCfrBdxB9IHSNgAoBmAsByAsBgAwBqg0CSU7IDQHqDRMIu8GpnvvNlgMVdrrpBR10ITOh8A0CiA4JsA64gtuEGdgTDNAVAcoWAgoA-BYBgBcBshcQGAEqCjQ5NzAyMTIyMjFQBroXAjgBqhgXCQAAAACw8gRBEgo0OTcwMjEyMjIxGAGyGAkSAuhYGC4iAQDQGAHoGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMImbqpnvvNlgMVdrrpBR10ITOhEAEYASAAEgLhJPD_BwE&num=1&cid=CAQSnwIAQM4h3LegAZvc65249A2o9LGoPqtU6VY-5OUFkz5JlD4FtRlxMt8IIVJw34bXYo1mSm5cSR_aAsnvsWchh6HbkIh6ymfignZU_JnkZNq0nSCVo4Cq4NcZGDtH-rCpMLn4aAIlcOOH3z4g9swoDQvbMr0AmfjkEpY3Q11NT3F8R6txtNDw07uRYynUD1ChsgP0QiR6omuezZT3o19m8ilkQSVJ-O5sahYsgBCmh-fO-4QbKjK8JTaRBPRdsj0LKRizRGXP7TzO_AQypO7yJ97JnGaOMrZ9CEiAt7ZYwceh9hLW35xn0_hdrrhOn_-VydhbcwEC9E-y5IHCGWsUy7DOtp-G5L6y-39ELlsu3Ci1yxSB-BmBDL-hXfblBKGODBgB&sig=AOD64_03VUX9uhchgOSJusQFW8HQjCLfgQ&client=ca-pub-1056034821646296&rf=1&nb=0&adurl=https://www.meshy.ai%3Futm_content%3D6720766264%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3D23922196692%26gad_source%3D5%26gad_campaignid%3D23931920089%26gclid%3DEAIaIQobChMImbqpnvvNlgMVdrrpBR10ITOhEAEYASAAEgLhJPD_BwE
                - link "From idea to 3D model in 30 seconds. See AI build it live — free to try." [ref=f3e21] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CiLMK4BKXapnKH_b0pt8P9MLMiQqxsPHvhwGAruusnhaPqeaSjw4QASCVlJmjAWDlgoCAvA6gAYjL2Z4pyAEJqQKKSXpMWPeDPqgDAcgDywSqBI0CT9AgCBWNIIWbRGIVCqbOxIlH2mcKVAYLjK7JBagDGK5QEDIDWZyrKyZk5rWUsC1_U3U6FsR-CAqv28K4v25gCQZAFsMkf_Awk0tsT9MDSuoUs00Z1l63_TLMui4rwE_B9hnMt7GSqP1KzyJQgfv27mpijcGtgWC5uuBjiVfSRJGoQTIPTRraCoVXe9UH7mshQhhoKL8z0RnlU0APXDBgDd9b2ZCrbSYh3gZ1m56_3vj1m_Mkvo-34U6fMxx7AXp8-Bi0tGawEmkBx3hn3HK94D4Kh_RJKNthGaPfSN_IlOAeFpaBH3ysZAkmEB-wSPDNpzJ_8NbwIb2-wR4tOZweG-fOj8PYACopuNkg2jDABMjenPDgBYgF2b3Qk1mgBi6AB4iDqv4DqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAf-6LECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAem67ECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggyCIBhEAEYHzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WIPip577zZYDYAGxCfrBdxB9IHSNgAoBmAsByAsBgAwBqg0CSU7IDQHqDRMIu8GpnvvNlgMVdrrpBR10ITOh8A0CiA4JsA64gtuEGdgTDNAVAcoWAgoA-BYBgBcBshcQGAEqCjQ5NzAyMTIyMjFQBroXAjgBqhgXCQAAAACw8gRBEgo0OTcwMjEyMjIxGAGyGAkSAuhYGC4iAQDQGAHoGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMImbqpnvvNlgMVdrrpBR10ITOhEAEYASAAEgLhJPD_BwE&num=1&cid=CAQSnwIAQM4h3LegAZvc65249A2o9LGoPqtU6VY-5OUFkz5JlD4FtRlxMt8IIVJw34bXYo1mSm5cSR_aAsnvsWchh6HbkIh6ymfignZU_JnkZNq0nSCVo4Cq4NcZGDtH-rCpMLn4aAIlcOOH3z4g9swoDQvbMr0AmfjkEpY3Q11NT3F8R6txtNDw07uRYynUD1ChsgP0QiR6omuezZT3o19m8ilkQSVJ-O5sahYsgBCmh-fO-4QbKjK8JTaRBPRdsj0LKRizRGXP7TzO_AQypO7yJ97JnGaOMrZ9CEiAt7ZYwceh9hLW35xn0_hdrrhOn_-VydhbcwEC9E-y5IHCGWsUy7DOtp-G5L6y-39ELlsu3Ci1yxSB-BmBDL-hXfblBKGODBgB&sig=AOD64_03VUX9uhchgOSJusQFW8HQjCLfgQ&client=ca-pub-1056034821646296&rf=1&nb=7&adurl=https://www.meshy.ai%3Futm_content%3D6720766264%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3D23922196692%26gad_source%3D5%26gad_campaignid%3D23931920089%26gclid%3DEAIaIQobChMImbqpnvvNlgMVdrrpBR10ITOhEAEYASAAEgLhJPD_BwE
              - generic [ref=f3e24]:
                - link:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CiLMK4BKXapnKH_b0pt8P9MLMiQqxsPHvhwGAruusnhaPqeaSjw4QASCVlJmjAWDlgoCAvA6gAYjL2Z4pyAEJqQKKSXpMWPeDPqgDAcgDywSqBI0CT9AgCBWNIIWbRGIVCqbOxIlH2mcKVAYLjK7JBagDGK5QEDIDWZyrKyZk5rWUsC1_U3U6FsR-CAqv28K4v25gCQZAFsMkf_Awk0tsT9MDSuoUs00Z1l63_TLMui4rwE_B9hnMt7GSqP1KzyJQgfv27mpijcGtgWC5uuBjiVfSRJGoQTIPTRraCoVXe9UH7mshQhhoKL8z0RnlU0APXDBgDd9b2ZCrbSYh3gZ1m56_3vj1m_Mkvo-34U6fMxx7AXp8-Bi0tGawEmkBx3hn3HK94D4Kh_RJKNthGaPfSN_IlOAeFpaBH3ysZAkmEB-wSPDNpzJ_8NbwIb2-wR4tOZweG-fOj8PYACopuNkg2jDABMjenPDgBYgF2b3Qk1mgBi6AB4iDqv4DqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAf-6LECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAem67ECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggyCIBhEAEYHzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WIPip577zZYDYAGxCfrBdxB9IHSNgAoBmAsByAsBgAwBqg0CSU7IDQHqDRMIu8GpnvvNlgMVdrrpBR10ITOh8A0CiA4JsA64gtuEGdgTDNAVAcoWAgoA-BYBgBcBshcQGAEqCjQ5NzAyMTIyMjFQBroXAjgBqhgXCQAAAACw8gRBEgo0OTcwMjEyMjIxGAGyGAkSAuhYGC4iAQDQGAHoGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMImbqpnvvNlgMVdrrpBR10ITOhEAEYASAAEgLhJPD_BwE&num=1&cid=CAQSnwIAQM4h3LegAZvc65249A2o9LGoPqtU6VY-5OUFkz5JlD4FtRlxMt8IIVJw34bXYo1mSm5cSR_aAsnvsWchh6HbkIh6ymfignZU_JnkZNq0nSCVo4Cq4NcZGDtH-rCpMLn4aAIlcOOH3z4g9swoDQvbMr0AmfjkEpY3Q11NT3F8R6txtNDw07uRYynUD1ChsgP0QiR6omuezZT3o19m8ilkQSVJ-O5sahYsgBCmh-fO-4QbKjK8JTaRBPRdsj0LKRizRGXP7TzO_AQypO7yJ97JnGaOMrZ9CEiAt7ZYwceh9hLW35xn0_hdrrhOn_-VydhbcwEC9E-y5IHCGWsUy7DOtp-G5L6y-39ELlsu3Ci1yxSB-BmBDL-hXfblBKGODBgB&sig=AOD64_03VUX9uhchgOSJusQFW8HQjCLfgQ&client=ca-pub-1056034821646296&rf=1&nb=8&adurl=https://www.meshy.ai%3Futm_content%3D6720766264%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3D23922196692%26gad_source%3D5%26gad_campaignid%3D23931920089%26gclid%3DEAIaIQobChMImbqpnvvNlgMVdrrpBR10ITOhEAEYASAAEgLhJPD_BwE
                - link "Meshy.AI" [ref=f3e26] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CiLMK4BKXapnKH_b0pt8P9MLMiQqxsPHvhwGAruusnhaPqeaSjw4QASCVlJmjAWDlgoCAvA6gAYjL2Z4pyAEJqQKKSXpMWPeDPqgDAcgDywSqBI0CT9AgCBWNIIWbRGIVCqbOxIlH2mcKVAYLjK7JBagDGK5QEDIDWZyrKyZk5rWUsC1_U3U6FsR-CAqv28K4v25gCQZAFsMkf_Awk0tsT9MDSuoUs00Z1l63_TLMui4rwE_B9hnMt7GSqP1KzyJQgfv27mpijcGtgWC5uuBjiVfSRJGoQTIPTRraCoVXe9UH7mshQhhoKL8z0RnlU0APXDBgDd9b2ZCrbSYh3gZ1m56_3vj1m_Mkvo-34U6fMxx7AXp8-Bi0tGawEmkBx3hn3HK94D4Kh_RJKNthGaPfSN_IlOAeFpaBH3ysZAkmEB-wSPDNpzJ_8NbwIb2-wR4tOZweG-fOj8PYACopuNkg2jDABMjenPDgBYgF2b3Qk1mgBi6AB4iDqv4DqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAf-6LECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAem67ECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggyCIBhEAEYHzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WIPip577zZYDYAGxCfrBdxB9IHSNgAoBmAsByAsBgAwBqg0CSU7IDQHqDRMIu8GpnvvNlgMVdrrpBR10ITOh8A0CiA4JsA64gtuEGdgTDNAVAcoWAgoA-BYBgBcBshcQGAEqCjQ5NzAyMTIyMjFQBroXAjgBqhgXCQAAAACw8gRBEgo0OTcwMjEyMjIxGAGyGAkSAuhYGC4iAQDQGAHoGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMImbqpnvvNlgMVdrrpBR10ITOhEAEYASAAEgLhJPD_BwE&num=1&cid=CAQSnwIAQM4h3LegAZvc65249A2o9LGoPqtU6VY-5OUFkz5JlD4FtRlxMt8IIVJw34bXYo1mSm5cSR_aAsnvsWchh6HbkIh6ymfignZU_JnkZNq0nSCVo4Cq4NcZGDtH-rCpMLn4aAIlcOOH3z4g9swoDQvbMr0AmfjkEpY3Q11NT3F8R6txtNDw07uRYynUD1ChsgP0QiR6omuezZT3o19m8ilkQSVJ-O5sahYsgBCmh-fO-4QbKjK8JTaRBPRdsj0LKRizRGXP7TzO_AQypO7yJ97JnGaOMrZ9CEiAt7ZYwceh9hLW35xn0_hdrrhOn_-VydhbcwEC9E-y5IHCGWsUy7DOtp-G5L6y-39ELlsu3Ci1yxSB-BmBDL-hXfblBKGODBgB&sig=AOD64_03VUX9uhchgOSJusQFW8HQjCLfgQ&client=ca-pub-1056034821646296&rf=1&nb=1&adurl=https://www.meshy.ai%3Futm_content%3D6720766264%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3D23922196692%26gad_source%3D5%26gad_campaignid%3D23931920089%26gclid%3DEAIaIQobChMImbqpnvvNlgMVdrrpBR10ITOhEAEYASAAEgLhJPD_BwE
                - link "Open" [ref=f3e28] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CiLMK4BKXapnKH_b0pt8P9MLMiQqxsPHvhwGAruusnhaPqeaSjw4QASCVlJmjAWDlgoCAvA6gAYjL2Z4pyAEJqQKKSXpMWPeDPqgDAcgDywSqBI0CT9AgCBWNIIWbRGIVCqbOxIlH2mcKVAYLjK7JBagDGK5QEDIDWZyrKyZk5rWUsC1_U3U6FsR-CAqv28K4v25gCQZAFsMkf_Awk0tsT9MDSuoUs00Z1l63_TLMui4rwE_B9hnMt7GSqP1KzyJQgfv27mpijcGtgWC5uuBjiVfSRJGoQTIPTRraCoVXe9UH7mshQhhoKL8z0RnlU0APXDBgDd9b2ZCrbSYh3gZ1m56_3vj1m_Mkvo-34U6fMxx7AXp8-Bi0tGawEmkBx3hn3HK94D4Kh_RJKNthGaPfSN_IlOAeFpaBH3ysZAkmEB-wSPDNpzJ_8NbwIb2-wR4tOZweG-fOj8PYACopuNkg2jDABMjenPDgBYgF2b3Qk1mgBi6AB4iDqv4DqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAf-6LECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAem67ECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggyCIBhEAEYHzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WIPip577zZYDYAGxCfrBdxB9IHSNgAoBmAsByAsBgAwBqg0CSU7IDQHqDRMIu8GpnvvNlgMVdrrpBR10ITOh8A0CiA4JsA64gtuEGdgTDNAVAcoWAgoA-BYBgBcBshcQGAEqCjQ5NzAyMTIyMjFQBroXAjgBqhgXCQAAAACw8gRBEgo0OTcwMjEyMjIxGAGyGAkSAuhYGC4iAQDQGAHoGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMImbqpnvvNlgMVdrrpBR10ITOhEAEYASAAEgLhJPD_BwE&num=1&cid=CAQSnwIAQM4h3LegAZvc65249A2o9LGoPqtU6VY-5OUFkz5JlD4FtRlxMt8IIVJw34bXYo1mSm5cSR_aAsnvsWchh6HbkIh6ymfignZU_JnkZNq0nSCVo4Cq4NcZGDtH-rCpMLn4aAIlcOOH3z4g9swoDQvbMr0AmfjkEpY3Q11NT3F8R6txtNDw07uRYynUD1ChsgP0QiR6omuezZT3o19m8ilkQSVJ-O5sahYsgBCmh-fO-4QbKjK8JTaRBPRdsj0LKRizRGXP7TzO_AQypO7yJ97JnGaOMrZ9CEiAt7ZYwceh9hLW35xn0_hdrrhOn_-VydhbcwEC9E-y5IHCGWsUy7DOtp-G5L6y-39ELlsu3Ci1yxSB-BmBDL-hXfblBKGODBgB&sig=AOD64_03VUX9uhchgOSJusQFW8HQjCLfgQ&client=ca-pub-1056034821646296&rf=1&nb=8&adurl=https://www.meshy.ai%3Futm_content%3D6720766264%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3D23922196692%26gad_source%3D5%26gad_campaignid%3D23931920089%26gclid%3DEAIaIQobChMImbqpnvvNlgMVdrrpBR10ITOhEAEYASAAEgLhJPD_BwE
                - link [ref=f3e29] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CiLMK4BKXapnKH_b0pt8P9MLMiQqxsPHvhwGAruusnhaPqeaSjw4QASCVlJmjAWDlgoCAvA6gAYjL2Z4pyAEJqQKKSXpMWPeDPqgDAcgDywSqBI0CT9AgCBWNIIWbRGIVCqbOxIlH2mcKVAYLjK7JBagDGK5QEDIDWZyrKyZk5rWUsC1_U3U6FsR-CAqv28K4v25gCQZAFsMkf_Awk0tsT9MDSuoUs00Z1l63_TLMui4rwE_B9hnMt7GSqP1KzyJQgfv27mpijcGtgWC5uuBjiVfSRJGoQTIPTRraCoVXe9UH7mshQhhoKL8z0RnlU0APXDBgDd9b2ZCrbSYh3gZ1m56_3vj1m_Mkvo-34U6fMxx7AXp8-Bi0tGawEmkBx3hn3HK94D4Kh_RJKNthGaPfSN_IlOAeFpaBH3ysZAkmEB-wSPDNpzJ_8NbwIb2-wR4tOZweG-fOj8PYACopuNkg2jDABMjenPDgBYgF2b3Qk1mgBi6AB4iDqv4DqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAf-6LECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAem67ECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggyCIBhEAEYHzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WIPip577zZYDYAGxCfrBdxB9IHSNgAoBmAsByAsBgAwBqg0CSU7IDQHqDRMIu8GpnvvNlgMVdrrpBR10ITOh8A0CiA4JsA64gtuEGdgTDNAVAcoWAgoA-BYBgBcBshcQGAEqCjQ5NzAyMTIyMjFQBroXAjgBqhgXCQAAAACw8gRBEgo0OTcwMjEyMjIxGAGyGAkSAuhYGC4iAQDQGAHoGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMImbqpnvvNlgMVdrrpBR10ITOhEAEYASAAEgLhJPD_BwE&num=1&cid=CAQSnwIAQM4h3LegAZvc65249A2o9LGoPqtU6VY-5OUFkz5JlD4FtRlxMt8IIVJw34bXYo1mSm5cSR_aAsnvsWchh6HbkIh6ymfignZU_JnkZNq0nSCVo4Cq4NcZGDtH-rCpMLn4aAIlcOOH3z4g9swoDQvbMr0AmfjkEpY3Q11NT3F8R6txtNDw07uRYynUD1ChsgP0QiR6omuezZT3o19m8ilkQSVJ-O5sahYsgBCmh-fO-4QbKjK8JTaRBPRdsj0LKRizRGXP7TzO_AQypO7yJ97JnGaOMrZ9CEiAt7ZYwceh9hLW35xn0_hdrrhOn_-VydhbcwEC9E-y5IHCGWsUy7DOtp-G5L6y-39ELlsu3Ci1yxSB-BmBDL-hXfblBKGODBgB&sig=AOD64_03VUX9uhchgOSJusQFW8HQjCLfgQ&client=ca-pub-1056034821646296&rf=1&nb=8&adurl=https://www.meshy.ai%3Futm_content%3D6720766264%26utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3D23922196692%26gad_source%3D5%26gad_campaignid%3D23931920089%26gclid%3DEAIaIQobChMImbqpnvvNlgMVdrrpBR10ITOhEAEYASAAEgLhJPD_BwE
                  - generic [ref=f3e31]:
                    - img [ref=f3e32]
                    - img [ref=f3e34]
          - img [ref=f3e42] [cursor=pointer]
          - button [ref=f3e44] [cursor=pointer]:
            - img [ref=f3e45]
          - iframe
    - paragraph [ref=e37]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e38] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e39]:
      - insertion [ref=e41]:
        - generic [ref=e44]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e46]: Discover more
          - link "Automation testing tools" [ref=e47] [cursor=pointer]:
            - generic "Automation testing tools" [ref=e48]
            - img [ref=e50]
          - link "Get Study Guides" [ref=e52] [cursor=pointer]:
            - generic "Get Study Guides" [ref=e53]
            - img [ref=e55]
          - link "Automation testing practice" [ref=e57] [cursor=pointer]:
            - generic "Automation testing practice" [ref=e58]
            - img [ref=e60]
          - link "Try Prep Courses" [ref=e62] [cursor=pointer]:
            - generic "Try Prep Courses" [ref=e63]
            - img [ref=e65]
          - link "Try Project Software" [ref=e67] [cursor=pointer]:
            - generic "Try Project Software" [ref=e68]
            - img [ref=e70]
          - link "Web UI testing" [ref=e72] [cursor=pointer]:
            - generic "Web UI testing" [ref=e73]
            - img [ref=e75]
          - link "Earn Professional Certifications" [ref=e77] [cursor=pointer]:
            - generic "Earn Professional Certifications" [ref=e78]
            - img [ref=e80]
          - link "Test case templates" [ref=e82] [cursor=pointer]:
            - generic "Test case templates" [ref=e83]
            - img [ref=e85]
      - generic [ref=e89]:
        - navigation "breadcrumb mb-2" [ref=e90]:
          - list [ref=e91]:
            - listitem [ref=e92]:
              - link "Practice" [ref=e93] [cursor=pointer]:
                - /url: /
            - listitem [ref=e94]:
              - text: /
              - link "Home - My Notes - The App for Automation Testing Practice" [ref=e95] [cursor=pointer]:
                - /url: /notes/app/
        - generic [ref=e100]:
          - generic [ref=e101]:
            - heading "Welcome to Notes App" [level=1] [ref=e102]
            - heading "A Better Way To Track Your Tasks" [level=3] [ref=e103]
            - paragraph [ref=e104]:
              - text: Stay productive and organized with our notes app.
              - text: Create an account to get started and then easily create, edit, categorize, filter, search, and toggle your notes. Plus, update your profile and reset your password anytime.
              - text: Simplify your life with our notes app today!
              - link "Compare Local Schools" [ref=e105] [cursor=pointer]:
                - img [ref=e107]
                - text: Compare Local Schools
            - generic [ref=e109]:
              - link "Login" [ref=e110] [cursor=pointer]:
                - /url: /notes/app/login
              - link "Create an account" [ref=e111] [cursor=pointer]:
                - /url: /notes/app/register
            - generic [ref=e112]:
              - paragraph [ref=e113]:
                - text: Connect with your
                - link "Google account" [ref=e114] [cursor=pointer]:
                  - /url: https://practice.expandtesting.com/notes/app/auth/google
                - text: quickly.
              - insertion [ref=e116]:
                - generic [ref=e119]:
                  - heading "These are topics related to the article that might interest you" [level=2] [ref=e121]: Discover more
                  - link "Software testing tools" [ref=e122] [cursor=pointer]:
                    - generic "Software testing tools" [ref=e123]
                    - img [ref=e125]
                  - link "Download Productivity Apps" [ref=e127] [cursor=pointer]:
                    - generic "Download Productivity Apps" [ref=e128]
                    - img [ref=e130]
                  - link "Playwright testing guide" [ref=e132] [cursor=pointer]:
                    - generic "Playwright testing guide" [ref=e133]
                    - img [ref=e135]
              - paragraph [ref=e137]:
                - link "Forgot your password?" [ref=e138] [cursor=pointer]:
                  - /url: /notes/app/forgot-password
          - img "Practice" [ref=e140]
      - insertion [ref=e142]:
        - generic [ref=e145]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e147]: Discover more
          - link "Selenium testing tutorial" [ref=e148] [cursor=pointer]:
            - generic "Selenium testing tutorial" [ref=e149]
            - img [ref=e151]
          - link "API testing tools" [ref=e153] [cursor=pointer]:
            - generic "API testing tools" [ref=e154]
            - img [ref=e156]
          - link "Automation practice website" [ref=e158] [cursor=pointer]:
            - generic "Automation practice website" [ref=e159]
            - img [ref=e161]
          - link "Upgrade Industrial Robotics" [ref=e163] [cursor=pointer]:
            - generic "Upgrade Industrial Robotics" [ref=e164]
            - img [ref=e166]
          - link "Compare Local Schools" [ref=e168] [cursor=pointer]:
            - generic "Compare Local Schools" [ref=e169]
            - img [ref=e171]
          - link "Compare Developer Tools" [ref=e173] [cursor=pointer]:
            - generic "Compare Developer Tools" [ref=e174]
            - img [ref=e176]
          - link "REST API testing" [ref=e178] [cursor=pointer]:
            - generic "REST API testing" [ref=e179]
            - img [ref=e181]
          - link "Learn Coding Online" [ref=e183] [cursor=pointer]:
            - generic "Learn Coding Online" [ref=e184]
            - img [ref=e186]
  - contentinfo [ref=e188]:
    - generic [ref=e193]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e194]
      - paragraph [ref=e195]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e196] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e198] [cursor=pointer]
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | import { removeAd } from '../../otherTests/manageAdd';
  3  | 
  4  | test('add note', async ({page})=>{
  5  | 
  6  |     await page.goto('https://practice.expandtesting.com/notes/app')
  7  |     console.log(await page.title());
  8  | 
  9  | 
  10 |     //await removeAd(page);
  11 | 
  12 |     await expect(page.getByText('Welcome to Notes App')).toBeVisible();
  13 | 
  14 |     await page.locator('a[href="/notes/app/login"]');
  15 | 
> 16 |     await page.getByTestId('login-email').fill('patnaik.arnabh43@gmail.com')
     |                                           ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  17 |     await page.getByTestId('login-password').fill('Cyke@123')
  18 |     await page.getByTestId('login-submit').click();
  19 |     
  20 | })
```