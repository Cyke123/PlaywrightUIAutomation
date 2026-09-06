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
    - link "Training & Certification" [ref=e5] [cursor=pointer]:
      - img [ref=e7]
      - text: Training & Certification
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
              - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=Cam0pwhKXauqhEJmE4dkPuYepoQS3qr2liQHvysjk_BW5m8rn3TIQASCVlJmjAWDlgoCAvA6gAceVwb8-yAEJqAMByAPLBKoEiwJP0LqM8R2MCRBhSdd-lJQd9j3UhEcP785TWUx_133s7bZTYu4CCah7P2Jc3OFzg3uF7rtVL9cMT1FTjVMj6KS5IMUoNy1uEEKyRrEq-d_xfwzlDWWGcg8JWYcXNfNvzYCdTEPHC0coN3u1mWgvsJeKWpmp3Vb1tnAn2-GYrvC6UMTbYgrZItltTuJorUHg2vg1RqumeTjPA4CTcQr_lhkmsM12gVLRx3Bz1TG-B__zfEV5H9bbVz7K8ydjgxejRX4-5biiHlutLzgsV80B9AcTMPar_kKGapFUqaJYPNr1Lm-cAl-ovBFQg-Gb6fIdohB7FVT6f3WX5scDSCCvXd1xVyUyZbtb1Lh7KNjABLzo3OHlBYgF6O_OxVmgBi6AB8fNkZ8ZqAenzLECqAfi2LECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAf-6LECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAem67ECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggyCIBhEAEYHzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WImU8Y_7zZYDYAGxCXm51WZOnLf6gAoBmAsByAsBgAwBogxfKgoKCI7fsQKV4rECYhcKFWNvbS5nb29nbGUuTm90ZWJvb2tMTWowCi5jb20uZ29vZ2xlLmFuZHJvaWQuYXBwcy5sYWJzLmxhbmd1YWdlLnRhaWx3aW5keAGIAQGQAQGqDQJJTsgNAeoNEwjSjvOP-82WAxUZQjgFHblDKkTwDQKIDgmwDr-wu4kZ2BMM0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNDk3MDIxMjIyMVAGuhcCOAGqGBcJAAAAAICD_0ASCjQ5NzAyMTIyMjEYAbIYCRICgE8YLiIBANAYAegYAcIZAggB&ae=1&gclid=EAIaIQobChMI6orzj_vNlgMVGUI4BR25QypEEAEYASAAEgLHQPD_BwE&num=1&cid=CAQSngIAQM4h3IgvoyD063ztX2Cyxd6dY4-B2sI99sTTIXcqwlUvSEzVIK9bXTfSL-3zROFB0ToQRW_Q13lpjuZ99z9dJBmNJjULiKy7Tjb3KQ7596NL4g4v6jKLGDgs1fMDoia2uxLt5YmKgU1Lcg42Ik-4KRX_-WC8QTrUvk9sRJnpUtMPONXCTa8wA6SiVzzKE2JpK5S7LpdCfKCWiIkZ9DwQIHR49d090Tfns-tQp2jQRH441DckFWRykPFVDmJnqkDRmct02O2kFM9fnyQ_ClqVnDOaegE4Yj48og66KOjRZ80XOmK5TS61EE1GmTUbMf84zx-HXT0vKddGrcNCTBufxHmOY2xyjWlA7V1tLLjXyLiCNTChdbOXKkahphGXGAE&sig=AOD64_2tT2vgDqT0Az1xutWbzdoFJx-_XA&client=ca-pub-1056034821646296&rf=1&nb=9&adurl=https://notebook.google/%3Fgad_source%3D5%26gad_campaignid%3D24036751336%26gclid%3DEAIaIQobChMI6orzj_vNlgMVGUI4BR25QypEEAEYASAAEgLHQPD_BwE
              - img [ref=f3e8]
            - generic [ref=f3e10]:
              - generic [ref=f3e13]:
                - link "See your studies come to life" [ref=f3e17] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=Cam0pwhKXauqhEJmE4dkPuYepoQS3qr2liQHvysjk_BW5m8rn3TIQASCVlJmjAWDlgoCAvA6gAceVwb8-yAEJqAMByAPLBKoEiwJP0LqM8R2MCRBhSdd-lJQd9j3UhEcP785TWUx_133s7bZTYu4CCah7P2Jc3OFzg3uF7rtVL9cMT1FTjVMj6KS5IMUoNy1uEEKyRrEq-d_xfwzlDWWGcg8JWYcXNfNvzYCdTEPHC0coN3u1mWgvsJeKWpmp3Vb1tnAn2-GYrvC6UMTbYgrZItltTuJorUHg2vg1RqumeTjPA4CTcQr_lhkmsM12gVLRx3Bz1TG-B__zfEV5H9bbVz7K8ydjgxejRX4-5biiHlutLzgsV80B9AcTMPar_kKGapFUqaJYPNr1Lm-cAl-ovBFQg-Gb6fIdohB7FVT6f3WX5scDSCCvXd1xVyUyZbtb1Lh7KNjABLzo3OHlBYgF6O_OxVmgBi6AB8fNkZ8ZqAenzLECqAfi2LECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAf-6LECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAem67ECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggyCIBhEAEYHzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WImU8Y_7zZYDYAGxCXm51WZOnLf6gAoBmAsByAsBgAwBogxfKgoKCI7fsQKV4rECYhcKFWNvbS5nb29nbGUuTm90ZWJvb2tMTWowCi5jb20uZ29vZ2xlLmFuZHJvaWQuYXBwcy5sYWJzLmxhbmd1YWdlLnRhaWx3aW5keAGIAQGQAQGqDQJJTsgNAeoNEwjSjvOP-82WAxUZQjgFHblDKkTwDQKIDgmwDr-wu4kZ2BMM0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNDk3MDIxMjIyMVAGuhcCOAGqGBcJAAAAAICD_0ASCjQ5NzAyMTIyMjEYAbIYCRICgE8YLiIBANAYAegYAcIZAggB&ae=1&gclid=EAIaIQobChMI6orzj_vNlgMVGUI4BR25QypEEAEYASAAEgLHQPD_BwE&num=1&cid=CAQSngIAQM4h3IgvoyD063ztX2Cyxd6dY4-B2sI99sTTIXcqwlUvSEzVIK9bXTfSL-3zROFB0ToQRW_Q13lpjuZ99z9dJBmNJjULiKy7Tjb3KQ7596NL4g4v6jKLGDgs1fMDoia2uxLt5YmKgU1Lcg42Ik-4KRX_-WC8QTrUvk9sRJnpUtMPONXCTa8wA6SiVzzKE2JpK5S7LpdCfKCWiIkZ9DwQIHR49d090Tfns-tQp2jQRH441DckFWRykPFVDmJnqkDRmct02O2kFM9fnyQ_ClqVnDOaegE4Yj48og66KOjRZ80XOmK5TS61EE1GmTUbMf84zx-HXT0vKddGrcNCTBufxHmOY2xyjWlA7V1tLLjXyLiCNTChdbOXKkahphGXGAE&sig=AOD64_2tT2vgDqT0Az1xutWbzdoFJx-_XA&client=ca-pub-1056034821646296&rf=1&nb=0&adurl=https://notebook.google/%3Fgad_source%3D5%26gad_campaignid%3D24036751336%26gclid%3DEAIaIQobChMI6orzj_vNlgMVGUI4BR25QypEEAEYASAAEgLHQPD_BwE
                - link "Start this school year with personalized presentations of your notes, articles and PDFs." [ref=f3e21] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=Cam0pwhKXauqhEJmE4dkPuYepoQS3qr2liQHvysjk_BW5m8rn3TIQASCVlJmjAWDlgoCAvA6gAceVwb8-yAEJqAMByAPLBKoEiwJP0LqM8R2MCRBhSdd-lJQd9j3UhEcP785TWUx_133s7bZTYu4CCah7P2Jc3OFzg3uF7rtVL9cMT1FTjVMj6KS5IMUoNy1uEEKyRrEq-d_xfwzlDWWGcg8JWYcXNfNvzYCdTEPHC0coN3u1mWgvsJeKWpmp3Vb1tnAn2-GYrvC6UMTbYgrZItltTuJorUHg2vg1RqumeTjPA4CTcQr_lhkmsM12gVLRx3Bz1TG-B__zfEV5H9bbVz7K8ydjgxejRX4-5biiHlutLzgsV80B9AcTMPar_kKGapFUqaJYPNr1Lm-cAl-ovBFQg-Gb6fIdohB7FVT6f3WX5scDSCCvXd1xVyUyZbtb1Lh7KNjABLzo3OHlBYgF6O_OxVmgBi6AB8fNkZ8ZqAenzLECqAfi2LECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAf-6LECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAem67ECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggyCIBhEAEYHzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WImU8Y_7zZYDYAGxCXm51WZOnLf6gAoBmAsByAsBgAwBogxfKgoKCI7fsQKV4rECYhcKFWNvbS5nb29nbGUuTm90ZWJvb2tMTWowCi5jb20uZ29vZ2xlLmFuZHJvaWQuYXBwcy5sYWJzLmxhbmd1YWdlLnRhaWx3aW5keAGIAQGQAQGqDQJJTsgNAeoNEwjSjvOP-82WAxUZQjgFHblDKkTwDQKIDgmwDr-wu4kZ2BMM0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNDk3MDIxMjIyMVAGuhcCOAGqGBcJAAAAAICD_0ASCjQ5NzAyMTIyMjEYAbIYCRICgE8YLiIBANAYAegYAcIZAggB&ae=1&gclid=EAIaIQobChMI6orzj_vNlgMVGUI4BR25QypEEAEYASAAEgLHQPD_BwE&num=1&cid=CAQSngIAQM4h3IgvoyD063ztX2Cyxd6dY4-B2sI99sTTIXcqwlUvSEzVIK9bXTfSL-3zROFB0ToQRW_Q13lpjuZ99z9dJBmNJjULiKy7Tjb3KQ7596NL4g4v6jKLGDgs1fMDoia2uxLt5YmKgU1Lcg42Ik-4KRX_-WC8QTrUvk9sRJnpUtMPONXCTa8wA6SiVzzKE2JpK5S7LpdCfKCWiIkZ9DwQIHR49d090Tfns-tQp2jQRH441DckFWRykPFVDmJnqkDRmct02O2kFM9fnyQ_ClqVnDOaegE4Yj48og66KOjRZ80XOmK5TS61EE1GmTUbMf84zx-HXT0vKddGrcNCTBufxHmOY2xyjWlA7V1tLLjXyLiCNTChdbOXKkahphGXGAE&sig=AOD64_2tT2vgDqT0Az1xutWbzdoFJx-_XA&client=ca-pub-1056034821646296&rf=1&nb=7&adurl=https://notebook.google/%3Fgad_source%3D5%26gad_campaignid%3D24036751336%26gclid%3DEAIaIQobChMI6orzj_vNlgMVGUI4BR25QypEEAEYASAAEgLHQPD_BwE
                  - text: Start this school year with personalized presentations of your notes, articles
                  - text: and PDFs.
              - generic [ref=f3e24]:
                - link:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=Cam0pwhKXauqhEJmE4dkPuYepoQS3qr2liQHvysjk_BW5m8rn3TIQASCVlJmjAWDlgoCAvA6gAceVwb8-yAEJqAMByAPLBKoEiwJP0LqM8R2MCRBhSdd-lJQd9j3UhEcP785TWUx_133s7bZTYu4CCah7P2Jc3OFzg3uF7rtVL9cMT1FTjVMj6KS5IMUoNy1uEEKyRrEq-d_xfwzlDWWGcg8JWYcXNfNvzYCdTEPHC0coN3u1mWgvsJeKWpmp3Vb1tnAn2-GYrvC6UMTbYgrZItltTuJorUHg2vg1RqumeTjPA4CTcQr_lhkmsM12gVLRx3Bz1TG-B__zfEV5H9bbVz7K8ydjgxejRX4-5biiHlutLzgsV80B9AcTMPar_kKGapFUqaJYPNr1Lm-cAl-ovBFQg-Gb6fIdohB7FVT6f3WX5scDSCCvXd1xVyUyZbtb1Lh7KNjABLzo3OHlBYgF6O_OxVmgBi6AB8fNkZ8ZqAenzLECqAfi2LECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAf-6LECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAem67ECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggyCIBhEAEYHzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WImU8Y_7zZYDYAGxCXm51WZOnLf6gAoBmAsByAsBgAwBogxfKgoKCI7fsQKV4rECYhcKFWNvbS5nb29nbGUuTm90ZWJvb2tMTWowCi5jb20uZ29vZ2xlLmFuZHJvaWQuYXBwcy5sYWJzLmxhbmd1YWdlLnRhaWx3aW5keAGIAQGQAQGqDQJJTsgNAeoNEwjSjvOP-82WAxUZQjgFHblDKkTwDQKIDgmwDr-wu4kZ2BMM0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNDk3MDIxMjIyMVAGuhcCOAGqGBcJAAAAAICD_0ASCjQ5NzAyMTIyMjEYAbIYCRICgE8YLiIBANAYAegYAcIZAggB&ae=1&gclid=EAIaIQobChMI6orzj_vNlgMVGUI4BR25QypEEAEYASAAEgLHQPD_BwE&num=1&cid=CAQSngIAQM4h3IgvoyD063ztX2Cyxd6dY4-B2sI99sTTIXcqwlUvSEzVIK9bXTfSL-3zROFB0ToQRW_Q13lpjuZ99z9dJBmNJjULiKy7Tjb3KQ7596NL4g4v6jKLGDgs1fMDoia2uxLt5YmKgU1Lcg42Ik-4KRX_-WC8QTrUvk9sRJnpUtMPONXCTa8wA6SiVzzKE2JpK5S7LpdCfKCWiIkZ9DwQIHR49d090Tfns-tQp2jQRH441DckFWRykPFVDmJnqkDRmct02O2kFM9fnyQ_ClqVnDOaegE4Yj48og66KOjRZ80XOmK5TS61EE1GmTUbMf84zx-HXT0vKddGrcNCTBufxHmOY2xyjWlA7V1tLLjXyLiCNTChdbOXKkahphGXGAE&sig=AOD64_2tT2vgDqT0Az1xutWbzdoFJx-_XA&client=ca-pub-1056034821646296&rf=1&nb=8&adurl=https://notebook.google/%3Fgad_source%3D5%26gad_campaignid%3D24036751336%26gclid%3DEAIaIQobChMI6orzj_vNlgMVGUI4BR25QypEEAEYASAAEgLHQPD_BwE
                - link "Gemini Notebook" [ref=f3e26] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=Cam0pwhKXauqhEJmE4dkPuYepoQS3qr2liQHvysjk_BW5m8rn3TIQASCVlJmjAWDlgoCAvA6gAceVwb8-yAEJqAMByAPLBKoEiwJP0LqM8R2MCRBhSdd-lJQd9j3UhEcP785TWUx_133s7bZTYu4CCah7P2Jc3OFzg3uF7rtVL9cMT1FTjVMj6KS5IMUoNy1uEEKyRrEq-d_xfwzlDWWGcg8JWYcXNfNvzYCdTEPHC0coN3u1mWgvsJeKWpmp3Vb1tnAn2-GYrvC6UMTbYgrZItltTuJorUHg2vg1RqumeTjPA4CTcQr_lhkmsM12gVLRx3Bz1TG-B__zfEV5H9bbVz7K8ydjgxejRX4-5biiHlutLzgsV80B9AcTMPar_kKGapFUqaJYPNr1Lm-cAl-ovBFQg-Gb6fIdohB7FVT6f3WX5scDSCCvXd1xVyUyZbtb1Lh7KNjABLzo3OHlBYgF6O_OxVmgBi6AB8fNkZ8ZqAenzLECqAfi2LECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAf-6LECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAem67ECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggyCIBhEAEYHzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WImU8Y_7zZYDYAGxCXm51WZOnLf6gAoBmAsByAsBgAwBogxfKgoKCI7fsQKV4rECYhcKFWNvbS5nb29nbGUuTm90ZWJvb2tMTWowCi5jb20uZ29vZ2xlLmFuZHJvaWQuYXBwcy5sYWJzLmxhbmd1YWdlLnRhaWx3aW5keAGIAQGQAQGqDQJJTsgNAeoNEwjSjvOP-82WAxUZQjgFHblDKkTwDQKIDgmwDr-wu4kZ2BMM0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNDk3MDIxMjIyMVAGuhcCOAGqGBcJAAAAAICD_0ASCjQ5NzAyMTIyMjEYAbIYCRICgE8YLiIBANAYAegYAcIZAggB&ae=1&gclid=EAIaIQobChMI6orzj_vNlgMVGUI4BR25QypEEAEYASAAEgLHQPD_BwE&num=1&cid=CAQSngIAQM4h3IgvoyD063ztX2Cyxd6dY4-B2sI99sTTIXcqwlUvSEzVIK9bXTfSL-3zROFB0ToQRW_Q13lpjuZ99z9dJBmNJjULiKy7Tjb3KQ7596NL4g4v6jKLGDgs1fMDoia2uxLt5YmKgU1Lcg42Ik-4KRX_-WC8QTrUvk9sRJnpUtMPONXCTa8wA6SiVzzKE2JpK5S7LpdCfKCWiIkZ9DwQIHR49d090Tfns-tQp2jQRH441DckFWRykPFVDmJnqkDRmct02O2kFM9fnyQ_ClqVnDOaegE4Yj48og66KOjRZ80XOmK5TS61EE1GmTUbMf84zx-HXT0vKddGrcNCTBufxHmOY2xyjWlA7V1tLLjXyLiCNTChdbOXKkahphGXGAE&sig=AOD64_2tT2vgDqT0Az1xutWbzdoFJx-_XA&client=ca-pub-1056034821646296&rf=1&nb=1&adurl=https://notebook.google/%3Fgad_source%3D5%26gad_campaignid%3D24036751336%26gclid%3DEAIaIQobChMI6orzj_vNlgMVGUI4BR25QypEEAEYASAAEgLHQPD_BwE
                - link "Learn More" [ref=f3e28] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=Cam0pwhKXauqhEJmE4dkPuYepoQS3qr2liQHvysjk_BW5m8rn3TIQASCVlJmjAWDlgoCAvA6gAceVwb8-yAEJqAMByAPLBKoEiwJP0LqM8R2MCRBhSdd-lJQd9j3UhEcP785TWUx_133s7bZTYu4CCah7P2Jc3OFzg3uF7rtVL9cMT1FTjVMj6KS5IMUoNy1uEEKyRrEq-d_xfwzlDWWGcg8JWYcXNfNvzYCdTEPHC0coN3u1mWgvsJeKWpmp3Vb1tnAn2-GYrvC6UMTbYgrZItltTuJorUHg2vg1RqumeTjPA4CTcQr_lhkmsM12gVLRx3Bz1TG-B__zfEV5H9bbVz7K8ydjgxejRX4-5biiHlutLzgsV80B9AcTMPar_kKGapFUqaJYPNr1Lm-cAl-ovBFQg-Gb6fIdohB7FVT6f3WX5scDSCCvXd1xVyUyZbtb1Lh7KNjABLzo3OHlBYgF6O_OxVmgBi6AB8fNkZ8ZqAenzLECqAfi2LECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAf-6LECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAem67ECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggyCIBhEAEYHzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WImU8Y_7zZYDYAGxCXm51WZOnLf6gAoBmAsByAsBgAwBogxfKgoKCI7fsQKV4rECYhcKFWNvbS5nb29nbGUuTm90ZWJvb2tMTWowCi5jb20uZ29vZ2xlLmFuZHJvaWQuYXBwcy5sYWJzLmxhbmd1YWdlLnRhaWx3aW5keAGIAQGQAQGqDQJJTsgNAeoNEwjSjvOP-82WAxUZQjgFHblDKkTwDQKIDgmwDr-wu4kZ2BMM0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNDk3MDIxMjIyMVAGuhcCOAGqGBcJAAAAAICD_0ASCjQ5NzAyMTIyMjEYAbIYCRICgE8YLiIBANAYAegYAcIZAggB&ae=1&gclid=EAIaIQobChMI6orzj_vNlgMVGUI4BR25QypEEAEYASAAEgLHQPD_BwE&num=1&cid=CAQSngIAQM4h3IgvoyD063ztX2Cyxd6dY4-B2sI99sTTIXcqwlUvSEzVIK9bXTfSL-3zROFB0ToQRW_Q13lpjuZ99z9dJBmNJjULiKy7Tjb3KQ7596NL4g4v6jKLGDgs1fMDoia2uxLt5YmKgU1Lcg42Ik-4KRX_-WC8QTrUvk9sRJnpUtMPONXCTa8wA6SiVzzKE2JpK5S7LpdCfKCWiIkZ9DwQIHR49d090Tfns-tQp2jQRH441DckFWRykPFVDmJnqkDRmct02O2kFM9fnyQ_ClqVnDOaegE4Yj48og66KOjRZ80XOmK5TS61EE1GmTUbMf84zx-HXT0vKddGrcNCTBufxHmOY2xyjWlA7V1tLLjXyLiCNTChdbOXKkahphGXGAE&sig=AOD64_2tT2vgDqT0Az1xutWbzdoFJx-_XA&client=ca-pub-1056034821646296&rf=1&nb=8&adurl=https://notebook.google/%3Fgad_source%3D5%26gad_campaignid%3D24036751336%26gclid%3DEAIaIQobChMI6orzj_vNlgMVGUI4BR25QypEEAEYASAAEgLHQPD_BwE
                - link [ref=f3e29] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=Cam0pwhKXauqhEJmE4dkPuYepoQS3qr2liQHvysjk_BW5m8rn3TIQASCVlJmjAWDlgoCAvA6gAceVwb8-yAEJqAMByAPLBKoEiwJP0LqM8R2MCRBhSdd-lJQd9j3UhEcP785TWUx_133s7bZTYu4CCah7P2Jc3OFzg3uF7rtVL9cMT1FTjVMj6KS5IMUoNy1uEEKyRrEq-d_xfwzlDWWGcg8JWYcXNfNvzYCdTEPHC0coN3u1mWgvsJeKWpmp3Vb1tnAn2-GYrvC6UMTbYgrZItltTuJorUHg2vg1RqumeTjPA4CTcQr_lhkmsM12gVLRx3Bz1TG-B__zfEV5H9bbVz7K8ydjgxejRX4-5biiHlutLzgsV80B9AcTMPar_kKGapFUqaJYPNr1Lm-cAl-ovBFQg-Gb6fIdohB7FVT6f3WX5scDSCCvXd1xVyUyZbtb1Lh7KNjABLzo3OHlBYgF6O_OxVmgBi6AB8fNkZ8ZqAenzLECqAfi2LECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAf-6LECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAem67ECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcA0ggyCIBhEAEYHzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WImU8Y_7zZYDYAGxCXm51WZOnLf6gAoBmAsByAsBgAwBogxfKgoKCI7fsQKV4rECYhcKFWNvbS5nb29nbGUuTm90ZWJvb2tMTWowCi5jb20uZ29vZ2xlLmFuZHJvaWQuYXBwcy5sYWJzLmxhbmd1YWdlLnRhaWx3aW5keAGIAQGQAQGqDQJJTsgNAeoNEwjSjvOP-82WAxUZQjgFHblDKkTwDQKIDgmwDr-wu4kZ2BMM0BUBmBYByhYCCgD4FgGAFwGyFxAYASoKNDk3MDIxMjIyMVAGuhcCOAGqGBcJAAAAAICD_0ASCjQ5NzAyMTIyMjEYAbIYCRICgE8YLiIBANAYAegYAcIZAggB&ae=1&gclid=EAIaIQobChMI6orzj_vNlgMVGUI4BR25QypEEAEYASAAEgLHQPD_BwE&num=1&cid=CAQSngIAQM4h3IgvoyD063ztX2Cyxd6dY4-B2sI99sTTIXcqwlUvSEzVIK9bXTfSL-3zROFB0ToQRW_Q13lpjuZ99z9dJBmNJjULiKy7Tjb3KQ7596NL4g4v6jKLGDgs1fMDoia2uxLt5YmKgU1Lcg42Ik-4KRX_-WC8QTrUvk9sRJnpUtMPONXCTa8wA6SiVzzKE2JpK5S7LpdCfKCWiIkZ9DwQIHR49d090Tfns-tQp2jQRH441DckFWRykPFVDmJnqkDRmct02O2kFM9fnyQ_ClqVnDOaegE4Yj48og66KOjRZ80XOmK5TS61EE1GmTUbMf84zx-HXT0vKddGrcNCTBufxHmOY2xyjWlA7V1tLLjXyLiCNTChdbOXKkahphGXGAE&sig=AOD64_2tT2vgDqT0Az1xutWbzdoFJx-_XA&client=ca-pub-1056034821646296&rf=1&nb=8&adurl=https://notebook.google/%3Fgad_source%3D5%26gad_campaignid%3D24036751336%26gclid%3DEAIaIQobChMI6orzj_vNlgMVGUI4BR25QypEEAEYASAAEgLHQPD_BwE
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
        - iframe [ref=e43]:
          - iframe [ref=f4e1]:
            - generic [ref=f6e1]:
              - generic [ref=f6e2]:
                - generic:
                  - img [ref=f6e6] [cursor=pointer]
                  - button [ref=f6e8] [cursor=pointer]:
                    - img [ref=f6e9]
              - insertion [ref=f6e16]:
                - iframe [ref=f6e17]:
                  - link "Advertisement" [ref=f17e4] [cursor=pointer]:
                    - /url: https://adclick.g.doubleclick.net/pcs/click?xai=AKAOjsvm70DJz-2QxVsUq2zaLZGEsNMl0nhUayNrwFnKe_kJl4fpBhXDROavL7aiLYrjo2YZOYrnI8x0fWBOOpGxKdz1fyq7x2rsSOzFEcKUVJAbjlCWTNjjqutrV6YpQDnsunLe7w0oNVMbEji0kBXDJLqBrzFgXwls5u8m1qydQegPqF-DuNpFYIX8WwAWJT-lSJXOu0EU2HC-bza3cHhMCOcCJSZJYX4Ik4QfWtTScearIWZowReoevrhgoyveBU7KOXBuXfiejlMkA4ysTbqwgxG90JvnJSc0mpxB7BjghL-FnUVFEYx31giAgxMQaaahz9ML0SGdJ6q4wMazsz0GEW071cc7a6LXOo0jF4CJ7PCzJrhZuoTseLWSpBO5oEOdliMxM1xntklMm2eNyeQYoKIoca3rN1tQ590Ij-NVx38hpzoVR6MEBcaNeVmrugbaLQ0dBfU6YnN45gmYnFtSo2FO_UganhszjUp54MKuzU_mw0cAjpYXGw344VisDr9gBYqRMbkEq2Cuz7hDOesQLIMTNhQrN5R_u7IMj3_8QqsRQGMjiJ2RUD-cUQhqLqEkMWk8Ci7VUjG26vKVHtR7Tr3zrPWSqRWG0kesj5lfuc3MtMIl5NxmH-RphdU&sai=AMfl-YRUwMMIe-d2JKzLfnY236SdUAi5nej7zWHefIO2CP84rynPoNqlytud9_mV_A-5qkJTJ5WcHZ7ZA618ioA1rBthJnoOyPOcp3Jlc3YuDI6bSzFy9__48eLTOq7XyyRxVAL-oKHtEsZIE2-eAwnVPS0ldQN9YerE3ZKWygQC32Ing_RGIWWcbEW_kb1ndYVRW0fDsL20DIuCyNC-h0WlMsasNWY6ZEggevBHMzskjG1O7TKgCaAktOfhLGp7FjRety8w3mK_wlzyHndig81XFznycgDdmOMB7iV1DxvYOk58f3wqqHwH8hZNv6UjN_h0ldxpK7ZtqYygA0F2VUIbvbHVoQBjlw&sig=Cg0ArKJSzMdiNP96sbhZ&cry=1&fbs_aeid=%5Bgw_fbsaeid%5D&urlfix=1&adurl=https://googleads.g.doubleclick.net/dbm/clk%3Fsa%3DL%26ai%3DCpSJTwhKXao7rD8mB4dkPqJPT2AjbtOORiAH15fGpgxbwLhABIJWUmaMBYOWCgIC8DqAB7uXe4gHIAQmpAj1UkV3znUY-qAMByAObBKoEpgJP0POLSkZS1Z5jjDLZtYQi8Yq4ueu6I_DVy_A8gwBuebDvcpdTCCotOD_MbqQ_J8lllJT9g6eVE8NybKK9SeVS2PEqUvE-Xy5-Y5ptdg_umDSDK2XCL8LH6Jd2uv1lW8ps31a4Akcc6PSApFSjr_55t4Owp8fT8fdBHpTMtsIytErrslfaN3WrO69ITcTPOasoe0g-MMzc52OZ2FNX8VYoP0ANzaZl_XTF93v12ZfYDaihUt-hYVfc8Mbx063EzkdWdb8KfFRwPVGpXy4_kpIgPKPSxFf1XF6nIbV2B0XplfrjfJ5ZQfwF1JCfNN-e60KjNJm2CSdrSybBu7-vVKzclgAkPvOHxOV7i2lbRfqBwBvub4H9RtjwTpS9nwP-ReXv5z7vbBnABLv5x-uTBeAEA4gF6qDwqlOQBgGgBk2AB_qZoZ0CqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAf-6LECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAem67ECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrECqAfn17EC2AcA0ggyCIBhEAEYHzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WIGV8Y_7zZYDYAGACgGYCwHICwGADAGqDQJJTuoNEwiZ2PKP-82WAxXJQDgFHajJFIvwDQGIDgmwE5vNwiTYEw3YFAHQFQHKFgIKAPgWAYAXAbIXEBgCKgoyNDA2MzM1NzQzUAaqGBcJAAAAACAb4kASCjI0MDYzMzU3NDMYAbIYCRIC-lMYTSIBANAZAQ%26ae%3D1%26num%3D1%26cid%3DCAQSnwIAQM4h3J1XmxD9c9GCKqwWaiYHX2etu1lrygKffntS9DmSpN6oqai5VJ_wsRKgxqvcWobxc3hT5xpgFVus-CwlBh25o37OYcqsleY8nOcPl94OYKH_P3lNFxMBEjDhnE8UUzpttLBt6RImr2ERt_-iPQEgTQVlHfAKTa67PIZ7AMT1V8BwM9PTUDMFai1HDC9L6L0wJar3LZZTMaKx0Td3lLWyng-NMFDcVzr5LbbYxkEfT1sDyEecWoY-OOl3B5LOURwrvQrfT26f5DvjrLujSa-hXfpcQOgupR7t2Tycq4AbbbFle1fC2sYNqVQfWWRoTOlAUBSl8muQsvVaTQtTYwKG8FD6-GD9jF9a8TaCAazo6tcjz-46kuNy5wY1BxgB%26sig%3DAOD64_0WcDA39FroQpCbQhaoISTUX4nmVw%26client%3Dca-pub-1056034821646296%26dbm_c%3DAKAmf-AwaCNc6axDV3ou6yNhB2Xc_zSfckx9Gc6c4mutqK4K6qBFMrGmrlFEOMfOQQUVou3jZfD3UFJrsNQ60TDG8BKtapd4BPQiqLVzaYpU2xH8_XnRIEBWwlUNiPo_YNT1hB24sr5qNWYNaCVlVvi6DwYYeU3XEtD-oJZFkNpUdiTQtVVaWuwW0IKWY2XShn9lr6grcbLDXaq79-fpkxGBQ9NGKJkaUk78KsThTN3jLv_kBLOl850Exxr_3dqLCV7v2V_4ElVIXRE5_E6YEc1vgHHIpjNd3HNE-skMHMI0LtXHoFoA6iU4ygUai6fZ7DbapnAhsORs%26cry%3D1%26dbm_d%3DAKAmf-BbcTNsqtriW4Nkfmn9sfHa1e2Zu8OK-amdHfdqixCKjf13XBouUk43aT43TF90V4bs6pr-4flg0y95dO4DpibS1utl12COtFBtsQzOhXelPy8LSw02TyPuZvHOUFqokqBxDAMiGUCSRxT_m_bGyc4NDw7bgiBOrrUC1Q8VzzKpltLHU9WWyf_N4bhiSiwN1pkl6oc2pkT9CMuzIG8pDAaOYfaKMVxc0pkYiUCKy-NUuZf0OVXYBzMJSOtm2x_i2pdnvWKeLIofRT_IRonJGxBlLu2S4XF4lYuaoOHrCZ0eRX6IRifEYnrt2P9nQyB2VxMWHq2AavxViASa011EcctwcwzGCzyP5GpBRS8sEiXgV7YpJvnei8fF3dO-1zcrVzqYPKJlY4UIfN2eM_iT4GR6KfYIhHju_5mRkQ3hqWtrZ6MeBJAjAPkQVv9p3LfGYGUJXY9b5IZpYP8VQoSrSuh_rGVjMC-3MiHBeZLFY4ZvRi_DlpMJi1OiRmmMCengaA7Hc9P0co_HPSmLaafAzbaRq-rxPCysxOhrkBTyqB7Yk3i36SIdR0kJlBXMqTKW3g5UtGMo_IST-juZwYU5zRoRIcUqKXTikb_vytMvxVPoALvFAZXgTs2WHZr-5TMXKx7-ag4lax1hozDVeC5cDHVbXcR2EGl_wXNCm4RQk1k9Bl1yAtPbzzmZlwmQXH9M8IThw1vlxMnIN1VYUlr-zMxfzWh03pZ3iB15SE6fGUaqk59gPr4%26adurl%3Dhttps://careers.unitedhealthgroup.com/search-jobs%253Facm%253D81405,81395,8738720,81391%2526alrpm%253D1269750%2526ascf%253D%25255b%25257B%252522key%252522:%252522ALL%252522,%252522value%252522:%252522%252522%25257D%25255d%2526src%253DUNS-19965%2526utm_source%253Dyoptima.com%2526utm_medium%253Ddisplay%2526utm_campaign%253DIndia%2526utm_content%253Dniche_site%2526utm_term%253D437132039%2526ss%253Dpaid%2526dclid%253D%2525edclid!%2526gad_source%253D7%2526gad_campaignid%253D23406078469
                    - img "Advertisement" [ref=f17e5]
      - generic [ref=e46]:
        - navigation "breadcrumb mb-2" [ref=e47]:
          - list [ref=e48]:
            - listitem [ref=e49]:
              - link "Practice" [ref=e50] [cursor=pointer]:
                - /url: /
            - listitem [ref=e51]:
              - text: /
              - link "Home - My Notes - The App for Automation Testing Practice" [ref=e52] [cursor=pointer]:
                - /url: /notes/app/
        - generic [ref=e57]:
          - generic [ref=e58]:
            - heading "Welcome to Notes App" [level=1] [ref=e59]
            - heading "A Better Way To Track Your Tasks" [level=3] [ref=e60]
            - paragraph [ref=e61]:
              - text: Stay productive and organized with our notes app.
              - text: Create an account to get started and then easily create, edit, categorize, filter, search, and toggle your notes. Plus, update your profile and reset your password anytime.
              - text: Simplify your life with our notes app today!
              - link "Standardized & Admissions Tests" [ref=e62] [cursor=pointer]:
                - img [ref=e64]
                - text: Standardized & Admissions Tests
            - generic [ref=e66]:
              - link "Login" [ref=e67] [cursor=pointer]:
                - /url: /notes/app/login
              - link "Create an account" [ref=e68] [cursor=pointer]:
                - /url: /notes/app/register
            - generic [ref=e69]:
              - paragraph [ref=e70]:
                - text: Connect with your
                - link "Google account" [ref=e71] [cursor=pointer]:
                  - /url: https://practice.expandtesting.com/notes/app/auth/google
                - text: quickly.
              - paragraph [ref=e72]:
                - link "Forgot your password?" [ref=e73] [cursor=pointer]:
                  - /url: /notes/app/forgot-password
          - img "Practice" [ref=e75]
      - insertion [ref=e77]:
        - generic [ref=e80]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e82]: Discover more
          - link "Factory Automation" [ref=e83] [cursor=pointer]:
            - generic "Factory Automation" [ref=e84]
            - img [ref=e86]
          - link "Project Management" [ref=e88] [cursor=pointer]:
            - generic "Project Management" [ref=e89]
            - img [ref=e91]
          - link "Programming" [ref=e93] [cursor=pointer]:
            - generic "Programming" [ref=e94]
            - img [ref=e96]
          - link "Primary & Secondary Schooling (K-12)" [ref=e98] [cursor=pointer]:
            - generic "Primary & Secondary Schooling (K-12)" [ref=e99]
            - img [ref=e101]
          - link "Computers & Electronics" [ref=e103] [cursor=pointer]:
            - generic "Computers & Electronics" [ref=e104]
            - img [ref=e106]
          - link "Development Tools" [ref=e108] [cursor=pointer]:
            - generic "Development Tools" [ref=e109]
            - img [ref=e111]
          - link "Software" [ref=e113] [cursor=pointer]:
            - generic "Software" [ref=e114]
            - img [ref=e116]
          - link "Educational Resources" [ref=e118] [cursor=pointer]:
            - generic "Educational Resources" [ref=e119]
            - img [ref=e121]
  - contentinfo [ref=e123]:
    - generic [ref=e128]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e129]
      - paragraph [ref=e130]:
        - text: "Version: e64cd80e | Copyright"
        - link "Expand Testing" [ref=e131] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
  - img [ref=e133] [cursor=pointer]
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