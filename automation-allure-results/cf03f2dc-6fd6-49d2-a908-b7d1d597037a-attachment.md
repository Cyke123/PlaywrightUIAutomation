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
Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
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
        - generic [active] [ref=f32e1]:
          - generic [ref=f32e7]:
            - generic [ref=f32e9]:
              - link "glasstec Düsseldorf" [ref=f32e12] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=C37iuWZZgauGALZOR7OsPivHT6A_e4qaOiAHs2_HliBad9I33sEoQASCVlJmjAWDlgoCAvA6gAffxgPY9yAEBqQJ90sRksSSzPqgDAaoEpAJP0O6119IoR_Mk4l0GfAE2WqoSeiH4FKNdSxyrAr8VVhXTJLlRUyBlaSnVxpC0l_C-JfPhbglVANsJxkOFJlZG0OZXj8qmVwcEo_q5HDbulv7OiaeM6sDZH_qEctX6_Dh8CUt_6DkeLWdvtZL035IYUnr5rgSZwwUJi99w1rBK_B0wSYIrkzA8I9D8O7-P4BSdCkWMpEeFGJ8HoA0i8i5GZx3ZBIgHvbtuhv-SpMAKQ79ro28chTqKG1H3A1WK18ZitYmh-SJB6wwSO-KLquc-u392JVT7BOVta9XGm-7CPtwx40K5uIe-NPBlv-hN1lR4QbC6VIF9E38DLIsBvAe8zTPfILUEV-btOxEF0oy_2ELHSh-9v01B_HElmN6Pe6cmdG-wwASn5Kjn3gXgBAOIBcCNtbBZkAYBgAf3qdHVGKgHp8yxAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgHn-GxAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAtgHANIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpY9tKp8YTmlQNgAYAKAZgLAcgLAYAMAaoNAklO6g0TCJSYq_GE5pUDFZMIewcdivgU_fANAogOCbATzoiUI9gTCogUAdgUAdAVAcoWAgoA-BYBgBcBshcQGAIqCjQ5NzAyMTIyMjFQBugXBKoYFwn______7bvQBIKNDk3MDIxMjIyMRgBshgJEgLlaxgBIgEA0BkB2BkB&ae=1&num=1&cid=CAQSiwIAEQoqgc_JNB5DZyEhYjVfJbjjDXfYeJDA4FbYtk6qHQfLdHLitZ0gIXetHWE0g4gEgubGo0vi5_pW66hbSbMU5i1KSZbI0KFM_zft-dAt9fo0b8auSdTg8wB6rKZckqHvkhlmIcMgBLWGOPn2R1eudcDumhlqb4n85L16iWqA5gy3ntyGZi9tX8a9cdmvdtjtxN8hPnPvEJdTJCno_WD1PiDOTwpyX8uOZCYCpjkD9vs1g_JQZDclHV7lwQ-buLUFbPPjBof0wQGV4imFWiWdrHqNdJCJmK1d9fD19KjteYeOm_QouIma52Q_N3B0sjUzpETkgh5H2onZK2c5eOqaOxcLkSz1igPv7sUYAQ&sig=AOD64_1X4FeRFZQNKuMC_P50rcf2bczDLA&client=ca-pub-1056034821646296&dbm_c=AKAmf-AxCQDafNKOY8H_7wIBHfG-E687GvSRBVQyKq_l0CHkaZDL6JTT53rmgr5fQxP7LFAV3JtyO6KU8X3SAY7gEphsEHSycHxYkqmDJd7rOCQlFrgw9H6SnR1_T84s2QfTv6b77mDjxRhuZPeZBridSKnjPh0NkKqBjs7mmFKjgbz1CWzd3HDTGOS8MNXImJN9SbAED09F4ebcnHKtltQIYy-Q-M8ODATEH0Ad_vEHSo-EI8nTngphMNDqkqUeZ8AcO7dalbX90k6pY3qwzFgtWSO6X0D67okSm3um7rvPissQ04xl6-s&dbm_d=AKAmf-DnkTChX9YZlOPGMjQaLAivo9ivbQm7POgBgWA_9WAwPA-392kkCkM7LECaWIL4AD-knWXJLPbty1YU5Gzh22RtIaxIdLwqsOm6Ci0YuNTlCBujtwIuWcO7Rq84cXyCcoTfP1W1T_tCngxvSG7frouU8RuFD3PDtm38kOVyJ_gjA4tHNGMEdSFHZIDIAEsMO27-KHh6YNSUqH23tgEnxYoI01fuECT-dvV_9qqnbHyX_1f-qeYAKJ9aFJzNyszzUHgRg0UJa_wLBsd9J3R18x_dslMYabNNF91yR_msZcqkbKlENR_Z6tvE4FcgievcHivi_8Fkb5ygfx6bg0OjGvUXlGKL-A-KngDNNf9FJxvgri62ElPJRDRW1NW7iS9VD1ItLvRhQJDvBoTYfUunrGXge6slGGng7fJwa2yb6nPjLurVtis&rf=1&nb=19&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIoZGr8YTmlQMVkwh7Bx2K-BT9EAEYASAAEgJbWvD_BwE
                - img "glasstec Düsseldorf" [ref=f32e13]
              - generic [ref=f32e14]:
                - generic "glasstec Düsseldorf" [ref=f32e16]:
                  - link "The future of glass" [ref=f32e17] [cursor=pointer]:
                    - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=C37iuWZZgauGALZOR7OsPivHT6A_e4qaOiAHs2_HliBad9I33sEoQASCVlJmjAWDlgoCAvA6gAffxgPY9yAEBqQJ90sRksSSzPqgDAaoEpAJP0O6119IoR_Mk4l0GfAE2WqoSeiH4FKNdSxyrAr8VVhXTJLlRUyBlaSnVxpC0l_C-JfPhbglVANsJxkOFJlZG0OZXj8qmVwcEo_q5HDbulv7OiaeM6sDZH_qEctX6_Dh8CUt_6DkeLWdvtZL035IYUnr5rgSZwwUJi99w1rBK_B0wSYIrkzA8I9D8O7-P4BSdCkWMpEeFGJ8HoA0i8i5GZx3ZBIgHvbtuhv-SpMAKQ79ro28chTqKG1H3A1WK18ZitYmh-SJB6wwSO-KLquc-u392JVT7BOVta9XGm-7CPtwx40K5uIe-NPBlv-hN1lR4QbC6VIF9E38DLIsBvAe8zTPfILUEV-btOxEF0oy_2ELHSh-9v01B_HElmN6Pe6cmdG-wwASn5Kjn3gXgBAOIBcCNtbBZkAYBgAf3qdHVGKgHp8yxAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgHn-GxAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAtgHANIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpY9tKp8YTmlQNgAYAKAZgLAcgLAYAMAaoNAklO6g0TCJSYq_GE5pUDFZMIewcdivgU_fANAogOCbATzoiUI9gTCogUAdgUAdAVAcoWAgoA-BYBgBcBshcQGAIqCjQ5NzAyMTIyMjFQBugXBKoYFwn______7bvQBIKNDk3MDIxMjIyMRgBshgJEgLlaxgBIgEA0BkB2BkB&ae=1&num=1&cid=CAQSiwIAEQoqgc_JNB5DZyEhYjVfJbjjDXfYeJDA4FbYtk6qHQfLdHLitZ0gIXetHWE0g4gEgubGo0vi5_pW66hbSbMU5i1KSZbI0KFM_zft-dAt9fo0b8auSdTg8wB6rKZckqHvkhlmIcMgBLWGOPn2R1eudcDumhlqb4n85L16iWqA5gy3ntyGZi9tX8a9cdmvdtjtxN8hPnPvEJdTJCno_WD1PiDOTwpyX8uOZCYCpjkD9vs1g_JQZDclHV7lwQ-buLUFbPPjBof0wQGV4imFWiWdrHqNdJCJmK1d9fD19KjteYeOm_QouIma52Q_N3B0sjUzpETkgh5H2onZK2c5eOqaOxcLkSz1igPv7sUYAQ&sig=AOD64_1X4FeRFZQNKuMC_P50rcf2bczDLA&client=ca-pub-1056034821646296&dbm_c=AKAmf-AxCQDafNKOY8H_7wIBHfG-E687GvSRBVQyKq_l0CHkaZDL6JTT53rmgr5fQxP7LFAV3JtyO6KU8X3SAY7gEphsEHSycHxYkqmDJd7rOCQlFrgw9H6SnR1_T84s2QfTv6b77mDjxRhuZPeZBridSKnjPh0NkKqBjs7mmFKjgbz1CWzd3HDTGOS8MNXImJN9SbAED09F4ebcnHKtltQIYy-Q-M8ODATEH0Ad_vEHSo-EI8nTngphMNDqkqUeZ8AcO7dalbX90k6pY3qwzFgtWSO6X0D67okSm3um7rvPissQ04xl6-s&dbm_d=AKAmf-DnkTChX9YZlOPGMjQaLAivo9ivbQm7POgBgWA_9WAwPA-392kkCkM7LECaWIL4AD-knWXJLPbty1YU5Gzh22RtIaxIdLwqsOm6Ci0YuNTlCBujtwIuWcO7Rq84cXyCcoTfP1W1T_tCngxvSG7frouU8RuFD3PDtm38kOVyJ_gjA4tHNGMEdSFHZIDIAEsMO27-KHh6YNSUqH23tgEnxYoI01fuECT-dvV_9qqnbHyX_1f-qeYAKJ9aFJzNyszzUHgRg0UJa_wLBsd9J3R18x_dslMYabNNF91yR_msZcqkbKlENR_Z6tvE4FcgievcHivi_8Fkb5ygfx6bg0OjGvUXlGKL-A-KngDNNf9FJxvgri62ElPJRDRW1NW7iS9VD1ItLvRhQJDvBoTYfUunrGXge6slGGng7fJwa2yb6nPjLurVtis&rf=1&nb=0&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIoZGr8YTmlQMVkwh7Bx2K-BT9EAEYASAAEgJbWvD_BwE
                - link "Your must-attend glass event - live in Germany, 20-23 October 2026." [ref=f32e20] [cursor=pointer]:
                  - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=C37iuWZZgauGALZOR7OsPivHT6A_e4qaOiAHs2_HliBad9I33sEoQASCVlJmjAWDlgoCAvA6gAffxgPY9yAEBqQJ90sRksSSzPqgDAaoEpAJP0O6119IoR_Mk4l0GfAE2WqoSeiH4FKNdSxyrAr8VVhXTJLlRUyBlaSnVxpC0l_C-JfPhbglVANsJxkOFJlZG0OZXj8qmVwcEo_q5HDbulv7OiaeM6sDZH_qEctX6_Dh8CUt_6DkeLWdvtZL035IYUnr5rgSZwwUJi99w1rBK_B0wSYIrkzA8I9D8O7-P4BSdCkWMpEeFGJ8HoA0i8i5GZx3ZBIgHvbtuhv-SpMAKQ79ro28chTqKG1H3A1WK18ZitYmh-SJB6wwSO-KLquc-u392JVT7BOVta9XGm-7CPtwx40K5uIe-NPBlv-hN1lR4QbC6VIF9E38DLIsBvAe8zTPfILUEV-btOxEF0oy_2ELHSh-9v01B_HElmN6Pe6cmdG-wwASn5Kjn3gXgBAOIBcCNtbBZkAYBgAf3qdHVGKgHp8yxAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgHn-GxAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAtgHANIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpY9tKp8YTmlQNgAYAKAZgLAcgLAYAMAaoNAklO6g0TCJSYq_GE5pUDFZMIewcdivgU_fANAogOCbATzoiUI9gTCogUAdgUAdAVAcoWAgoA-BYBgBcBshcQGAIqCjQ5NzAyMTIyMjFQBugXBKoYFwn______7bvQBIKNDk3MDIxMjIyMRgBshgJEgLlaxgBIgEA0BkB2BkB&ae=1&num=1&cid=CAQSiwIAEQoqgc_JNB5DZyEhYjVfJbjjDXfYeJDA4FbYtk6qHQfLdHLitZ0gIXetHWE0g4gEgubGo0vi5_pW66hbSbMU5i1KSZbI0KFM_zft-dAt9fo0b8auSdTg8wB6rKZckqHvkhlmIcMgBLWGOPn2R1eudcDumhlqb4n85L16iWqA5gy3ntyGZi9tX8a9cdmvdtjtxN8hPnPvEJdTJCno_WD1PiDOTwpyX8uOZCYCpjkD9vs1g_JQZDclHV7lwQ-buLUFbPPjBof0wQGV4imFWiWdrHqNdJCJmK1d9fD19KjteYeOm_QouIma52Q_N3B0sjUzpETkgh5H2onZK2c5eOqaOxcLkSz1igPv7sUYAQ&sig=AOD64_1X4FeRFZQNKuMC_P50rcf2bczDLA&client=ca-pub-1056034821646296&dbm_c=AKAmf-AxCQDafNKOY8H_7wIBHfG-E687GvSRBVQyKq_l0CHkaZDL6JTT53rmgr5fQxP7LFAV3JtyO6KU8X3SAY7gEphsEHSycHxYkqmDJd7rOCQlFrgw9H6SnR1_T84s2QfTv6b77mDjxRhuZPeZBridSKnjPh0NkKqBjs7mmFKjgbz1CWzd3HDTGOS8MNXImJN9SbAED09F4ebcnHKtltQIYy-Q-M8ODATEH0Ad_vEHSo-EI8nTngphMNDqkqUeZ8AcO7dalbX90k6pY3qwzFgtWSO6X0D67okSm3um7rvPissQ04xl6-s&dbm_d=AKAmf-DnkTChX9YZlOPGMjQaLAivo9ivbQm7POgBgWA_9WAwPA-392kkCkM7LECaWIL4AD-knWXJLPbty1YU5Gzh22RtIaxIdLwqsOm6Ci0YuNTlCBujtwIuWcO7Rq84cXyCcoTfP1W1T_tCngxvSG7frouU8RuFD3PDtm38kOVyJ_gjA4tHNGMEdSFHZIDIAEsMO27-KHh6YNSUqH23tgEnxYoI01fuECT-dvV_9qqnbHyX_1f-qeYAKJ9aFJzNyszzUHgRg0UJa_wLBsd9J3R18x_dslMYabNNF91yR_msZcqkbKlENR_Z6tvE4FcgievcHivi_8Fkb5ygfx6bg0OjGvUXlGKL-A-KngDNNf9FJxvgri62ElPJRDRW1NW7iS9VD1ItLvRhQJDvBoTYfUunrGXge6slGGng7fJwa2yb6nPjLurVtis&rf=1&nb=7&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIoZGr8YTmlQMVkwh7Bx2K-BT9EAEYASAAEgJbWvD_BwE
            - generic [ref=f32e22]:
              - generic "glasstec Düsseldorf" [ref=f32e23]:
                - link "glasstec Düsseldorf" [ref=f32e24] [cursor=pointer]:
                  - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=C37iuWZZgauGALZOR7OsPivHT6A_e4qaOiAHs2_HliBad9I33sEoQASCVlJmjAWDlgoCAvA6gAffxgPY9yAEBqQJ90sRksSSzPqgDAaoEpAJP0O6119IoR_Mk4l0GfAE2WqoSeiH4FKNdSxyrAr8VVhXTJLlRUyBlaSnVxpC0l_C-JfPhbglVANsJxkOFJlZG0OZXj8qmVwcEo_q5HDbulv7OiaeM6sDZH_qEctX6_Dh8CUt_6DkeLWdvtZL035IYUnr5rgSZwwUJi99w1rBK_B0wSYIrkzA8I9D8O7-P4BSdCkWMpEeFGJ8HoA0i8i5GZx3ZBIgHvbtuhv-SpMAKQ79ro28chTqKG1H3A1WK18ZitYmh-SJB6wwSO-KLquc-u392JVT7BOVta9XGm-7CPtwx40K5uIe-NPBlv-hN1lR4QbC6VIF9E38DLIsBvAe8zTPfILUEV-btOxEF0oy_2ELHSh-9v01B_HElmN6Pe6cmdG-wwASn5Kjn3gXgBAOIBcCNtbBZkAYBgAf3qdHVGKgHp8yxAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgHn-GxAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAtgHANIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpY9tKp8YTmlQNgAYAKAZgLAcgLAYAMAaoNAklO6g0TCJSYq_GE5pUDFZMIewcdivgU_fANAogOCbATzoiUI9gTCogUAdgUAdAVAcoWAgoA-BYBgBcBshcQGAIqCjQ5NzAyMTIyMjFQBugXBKoYFwn______7bvQBIKNDk3MDIxMjIyMRgBshgJEgLlaxgBIgEA0BkB2BkB&ae=1&num=1&cid=CAQSiwIAEQoqgc_JNB5DZyEhYjVfJbjjDXfYeJDA4FbYtk6qHQfLdHLitZ0gIXetHWE0g4gEgubGo0vi5_pW66hbSbMU5i1KSZbI0KFM_zft-dAt9fo0b8auSdTg8wB6rKZckqHvkhlmIcMgBLWGOPn2R1eudcDumhlqb4n85L16iWqA5gy3ntyGZi9tX8a9cdmvdtjtxN8hPnPvEJdTJCno_WD1PiDOTwpyX8uOZCYCpjkD9vs1g_JQZDclHV7lwQ-buLUFbPPjBof0wQGV4imFWiWdrHqNdJCJmK1d9fD19KjteYeOm_QouIma52Q_N3B0sjUzpETkgh5H2onZK2c5eOqaOxcLkSz1igPv7sUYAQ&sig=AOD64_1X4FeRFZQNKuMC_P50rcf2bczDLA&client=ca-pub-1056034821646296&dbm_c=AKAmf-AxCQDafNKOY8H_7wIBHfG-E687GvSRBVQyKq_l0CHkaZDL6JTT53rmgr5fQxP7LFAV3JtyO6KU8X3SAY7gEphsEHSycHxYkqmDJd7rOCQlFrgw9H6SnR1_T84s2QfTv6b77mDjxRhuZPeZBridSKnjPh0NkKqBjs7mmFKjgbz1CWzd3HDTGOS8MNXImJN9SbAED09F4ebcnHKtltQIYy-Q-M8ODATEH0Ad_vEHSo-EI8nTngphMNDqkqUeZ8AcO7dalbX90k6pY3qwzFgtWSO6X0D67okSm3um7rvPissQ04xl6-s&dbm_d=AKAmf-DnkTChX9YZlOPGMjQaLAivo9ivbQm7POgBgWA_9WAwPA-392kkCkM7LECaWIL4AD-knWXJLPbty1YU5Gzh22RtIaxIdLwqsOm6Ci0YuNTlCBujtwIuWcO7Rq84cXyCcoTfP1W1T_tCngxvSG7frouU8RuFD3PDtm38kOVyJ_gjA4tHNGMEdSFHZIDIAEsMO27-KHh6YNSUqH23tgEnxYoI01fuECT-dvV_9qqnbHyX_1f-qeYAKJ9aFJzNyszzUHgRg0UJa_wLBsd9J3R18x_dslMYabNNF91yR_msZcqkbKlENR_Z6tvE4FcgievcHivi_8Fkb5ygfx6bg0OjGvUXlGKL-A-KngDNNf9FJxvgri62ElPJRDRW1NW7iS9VD1ItLvRhQJDvBoTYfUunrGXge6slGGng7fJwa2yb6nPjLurVtis&rf=1&nb=1&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIoZGr8YTmlQMVkwh7Bx2K-BT9EAEYASAAEgJbWvD_BwE
              - link "Get Your Ticket" [ref=f32e28] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=C37iuWZZgauGALZOR7OsPivHT6A_e4qaOiAHs2_HliBad9I33sEoQASCVlJmjAWDlgoCAvA6gAffxgPY9yAEBqQJ90sRksSSzPqgDAaoEpAJP0O6119IoR_Mk4l0GfAE2WqoSeiH4FKNdSxyrAr8VVhXTJLlRUyBlaSnVxpC0l_C-JfPhbglVANsJxkOFJlZG0OZXj8qmVwcEo_q5HDbulv7OiaeM6sDZH_qEctX6_Dh8CUt_6DkeLWdvtZL035IYUnr5rgSZwwUJi99w1rBK_B0wSYIrkzA8I9D8O7-P4BSdCkWMpEeFGJ8HoA0i8i5GZx3ZBIgHvbtuhv-SpMAKQ79ro28chTqKG1H3A1WK18ZitYmh-SJB6wwSO-KLquc-u392JVT7BOVta9XGm-7CPtwx40K5uIe-NPBlv-hN1lR4QbC6VIF9E38DLIsBvAe8zTPfILUEV-btOxEF0oy_2ELHSh-9v01B_HElmN6Pe6cmdG-wwASn5Kjn3gXgBAOIBcCNtbBZkAYBgAf3qdHVGKgHp8yxAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgHn-GxAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAtgHANIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpY9tKp8YTmlQNgAYAKAZgLAcgLAYAMAaoNAklO6g0TCJSYq_GE5pUDFZMIewcdivgU_fANAogOCbATzoiUI9gTCogUAdgUAdAVAcoWAgoA-BYBgBcBshcQGAIqCjQ5NzAyMTIyMjFQBugXBKoYFwn______7bvQBIKNDk3MDIxMjIyMRgBshgJEgLlaxgBIgEA0BkB2BkB&ae=1&num=1&cid=CAQSiwIAEQoqgc_JNB5DZyEhYjVfJbjjDXfYeJDA4FbYtk6qHQfLdHLitZ0gIXetHWE0g4gEgubGo0vi5_pW66hbSbMU5i1KSZbI0KFM_zft-dAt9fo0b8auSdTg8wB6rKZckqHvkhlmIcMgBLWGOPn2R1eudcDumhlqb4n85L16iWqA5gy3ntyGZi9tX8a9cdmvdtjtxN8hPnPvEJdTJCno_WD1PiDOTwpyX8uOZCYCpjkD9vs1g_JQZDclHV7lwQ-buLUFbPPjBof0wQGV4imFWiWdrHqNdJCJmK1d9fD19KjteYeOm_QouIma52Q_N3B0sjUzpETkgh5H2onZK2c5eOqaOxcLkSz1igPv7sUYAQ&sig=AOD64_1X4FeRFZQNKuMC_P50rcf2bczDLA&client=ca-pub-1056034821646296&dbm_c=AKAmf-AxCQDafNKOY8H_7wIBHfG-E687GvSRBVQyKq_l0CHkaZDL6JTT53rmgr5fQxP7LFAV3JtyO6KU8X3SAY7gEphsEHSycHxYkqmDJd7rOCQlFrgw9H6SnR1_T84s2QfTv6b77mDjxRhuZPeZBridSKnjPh0NkKqBjs7mmFKjgbz1CWzd3HDTGOS8MNXImJN9SbAED09F4ebcnHKtltQIYy-Q-M8ODATEH0Ad_vEHSo-EI8nTngphMNDqkqUeZ8AcO7dalbX90k6pY3qwzFgtWSO6X0D67okSm3um7rvPissQ04xl6-s&dbm_d=AKAmf-DnkTChX9YZlOPGMjQaLAivo9ivbQm7POgBgWA_9WAwPA-392kkCkM7LECaWIL4AD-knWXJLPbty1YU5Gzh22RtIaxIdLwqsOm6Ci0YuNTlCBujtwIuWcO7Rq84cXyCcoTfP1W1T_tCngxvSG7frouU8RuFD3PDtm38kOVyJ_gjA4tHNGMEdSFHZIDIAEsMO27-KHh6YNSUqH23tgEnxYoI01fuECT-dvV_9qqnbHyX_1f-qeYAKJ9aFJzNyszzUHgRg0UJa_wLBsd9J3R18x_dslMYabNNF91yR_msZcqkbKlENR_Z6tvE4FcgievcHivi_8Fkb5ygfx6bg0OjGvUXlGKL-A-KngDNNf9FJxvgri62ElPJRDRW1NW7iS9VD1ItLvRhQJDvBoTYfUunrGXge6slGGng7fJwa2yb6nPjLurVtis&rf=1&nb=8&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMIoZGr8YTmlQMVkwh7Bx2K-BT9EAEYASAAEgJbWvD_BwE
                - generic [ref=f32e32]:
                  - generic [ref=f32e33]: Get Your Ticket
                  - img [ref=f32e34]
          - img [ref=f32e39] [cursor=pointer]
          - button [ref=f32e41] [cursor=pointer]:
            - img [ref=f32e42]
    - paragraph [ref=e37]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e38] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e39]:
      - insertion [ref=e41]:
        - iframe [ref=e43]:
          - iframe [ref=f33e1]:
            - generic [ref=f35e1]:
              - generic [ref=f35e2]:
                - generic:
                  - img [ref=f35e6] [cursor=pointer]
                  - button [ref=f35e8] [cursor=pointer]:
                    - img [ref=f35e9]
              - insertion [ref=f35e16]:
                - link "Advertisement" [ref=f35e19] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/pcs/click?xai=AKAOjssjr55uW5iP7EGJB1E5HjUdGaEk4QJdgFbnbCXwgUpUpPU54Lx-56BJviNiDa24FlzWc1HD77Adk4cMceTAa8xIXQ71JKvazUJ2mIQRmqRvXmJDL5LNtODaLzHy1qSz0iYo08uQFasEaCxL4XsLaXt3OogyBMNGlCyb6Z4KnzYcqwRyOQonpGDg_5QxKxM8o7k1q9UnzclnliBfQpzU6TLlU5DNw1w43RBGQFkMkwpM9Hc7pHqzn8m8wj9P8zfsUEhNT2AQFDRDI1I50wam1QvocSoj9e4dyqoQTvnm2dtclR1GDi_0y6OlsjppyrXMi2F8ivu4TX_TAVCddHzOJU1kMDuxnNMLl9VuqqVA7g-pSSzwecxdrkTRExsvu4n2CAqEKoYj_bpCqdxqjCCmgnfPHRUiQ6Q-m6hvAfkBgIamus5-IXQ8FIGrPSJfwMveqGGgw4uyJnHShG0jdk4Xs4lhrFfVIL5mdRiAZQVzu6EUZYNQQWruza01XcH8yGSeICEG8LEEynxGt5DHLoxL8rghD00hsg71-269sJYI9lw7DxIb2ZBAImcdfpeuMp4cLww-viL7I-UOzDj09cQbQMBYSqzlTbaGpemgl79sw_aFuQ3BWHx4w6qbv1cb&sai=AMfl-YRlXzZ0xI0znqRuTPzD0lJiN-uYhg5r1D8viPyGeMlsDr2I17bmCK6LFfaxmPQRvr17JYVF0V0RCuyefTnSgcaUpXqbaGkue2B2Grr6CDLW2K2HRojXHXAayo0B3KTbWssYQaAVgCJ_JtFMmXsMIa2frMZgMVK8K9BEASxQMQW4jPxwVgvdXmeFLfy4j75rJtTh7nodKoAGP6AcB9rD04WViRcpvCt_AD_G0yzm90lrqFTlAkoHFBCB8OHkCNrJlzquivIHbNxOgKzdUlKfdSwBFz59Q9zuRzzCKvFpQbXV1y1BDbXZhulCI-IfuZOEPKmrRFSFRmV8HAI3zDfkHG3XseyLxw&sig=Cg0ArKJSzLV5BTVZAA8u&cry=1&fbs_aeid=%5Bgw_fbsaeid%5D&urlfix=1&adurl=https://googleads.g.doubleclick.net/dbm/clk%3Fsa%3DL%26ai%3DCuAiMWZZgaqqNLJXJmsMP8vaswQXbtOORiAHlrovUxRXwLhABIJWUmaMBYOWCgIC8DqAB7uXe4gHIAQmpAmcdyP4OQkY-qAMByAObBKoEpgJP0BWoHdsLhzRrZSxuqtASkfs6WYKtJ2kr-W3ftRMRyLAVi5SnIG-JDmyEPiFxcEUlENX-eQOhz91zNhO_CwB-dsjXksaxOVblOFQn_zXfV49gHMhuHJZSd10npywucvc7I2TYYiIK8hB3OsIJGdjqnjLYSC1PzbXNVCocoQ7GeaLWzYECr3u31JsRidUinJzq85C9PMs-ZHLh96UNa0gsk2TNulnZaLzpgNQwlJ67Q3BiuMVXxnrhIPJOEITfH2Qm1oYyh4W02xJ-GVQboE9ufZRrwf5br2PhN47I9nJ6Xn343lx1Jm3Oz1Vix2HNEeUSuMtuTq5-HI9vTF8jOFm_D-XdTVbiNFoHrdstYK89jKtWSyDyKGfNMwGK_E8q3z5bZe-uvibABLv5x-uTBeAEA4gF6qDwqlOQBgGgBk2AB_qZoZ0CqAenzLECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrECqAfn17EC2AcA0ggzCIBhEAEYnwMyCIqCgICAgIAIOg-AQIDAgICAgKiAAqiDgBBIvf3BOljH56nxhOaVA2ABgAoBmAsByAsBgAwBqg0CSU7qDRMIiaWq8YTmlQMVlaRmAh1yOytY8A0BiA4JsBPHlrYj2BMN2BQB0BUByhYCCgD4FgGAFwGyFxAYAioKMjQwNjMzNTc0M1AGqhgXCQAAAADgF-FAEgoyNDA2MzM1NzQzGAGyGAkSAvpTGE0iAQDQGQE%26ae%3D1%26num%3D1%26cid%3DCAQSiwIAEQoqgft7WSzmk8H6wKYfMBtt6LD51pObVdRqKaQpFpBdCiqjYa3T9UNAK9LWz7xB-3B4KxQOJ7tLr_pU_LiduAjp4AphkIVwClj3lAU3q1b9xSydEyoonzPwyZinBpdpLf4LGlPquZyey4cm509CSaBcH5KSvOlqUrw8kto2qeEyBrP7d6RwVlrqqKZND9gFVtP9qWmOhpJne-vH6dHFnaO0AgsI7KkLSDY0esnTz8-_mlkyxnApTvlwS38fUywtlNlbro8yeqoHllaRoUkqUO0qG0_gOOkJfbnUikfnPN6lL1O2g4OBu2DVI9wyiQNKWV-DAsRwfgbLWUWqREIskje-_JMEsefZbc0YAQ%26sig%3DAOD64_1v6BIBVYl3v5tBLWVJbSKUvT-eOA%26client%3Dca-pub-1056034821646296%26dbm_c%3DAKAmf-AyApJUW5ML8-ThdWrT2ms47hTsFrLBW62Q6lG2fZ0GkT_4S6PukrMm6ArUdUAJ7Isq6C5ByC7yZX_-WPZWMUEgXA1TbvOXU7lYXDzm6Hv6mWTz472vfPIk2_31OfwFhNJMDqmPWUYgnPTNKcSDMBj9TGrTspwJsDU8Yw_X998XkUSYlo6k2YRaaI0Yr2cGU0rMJpd1j_DQMr-E_WoH5gCUBXtReRO3BsOZIW1K0Qnsa0arfXtll25JHFDoH28OTcPt6al_tmF2MM9QIOefq5OTre0JrquuYSbtPP39xpRe-AkDQ_-WT50FbIhSLMzLcKpQr8Ci%26cry%3D1%26dbm_d%3DAKAmf-BsuVmQHghFf6oo97tth4lBfuQRUWZRWzAE5NmGSeKKe0B_LhkzcTX14E2dUNiGix7hb4DraR5KWKfvqcD4cW_6qQcZ8F5O-oS5I7Y9yaDeMMKZMfNxmGKt6anm_mhUym6nO0jMGRiuUUfFS3pzoSDIxDPigL_u-sy4rRdMfy4Dy8hIDmIlq7o4cMUp4RVmySD7VuezWPYG8eyy9UmhFmZfDJ6XJSgWKrsGAO88JKlMke9iFxYDkWBElNxBGJGAjw1JAnX3G0RKAkkrvoGjINuvlCmvrOcL1NmqNMlLQi9meGUxop8vtWjccMfB1Sxu5Wv8CHybbaCP8uOQJKQ7iqjy-4uh6j8WRRFdHRLJKcSfIhxR9cNPgV5N8ofFM6Kv0O-Z0o7sKApdeGUq01IsovlGo8RDrhF_I3GGvk0vuyAiFaH0bxZ1crHUybXUx3IDEeFQ2-aYdahJDj5DCrhmmVYHIVgH7j_Uhtl7SoDkz4Ar2n3xXR_AHeSv6U128LLvRIVYvzEYJ1vZLVT0J9c2OMSU_QQLrCMLMX7QLIOBGVFiwAvlkqCA4k9sRgmuzWe7LFQTYUYcxzsVsvO95GRXwOfsB7ZcKxcTv2mqmkMIKJdDimllsbp0STwaUxjEdLhtrYEObANFLrEUM1cTQBbxgTtwKJpUz1uak6TL7IvDQ1X8uMqAwRn5M9_-6fAfJoqu3rKMro69edazfm3bSoHo8QbFmNo-Y5PFHl4DEPUjvtbbH2cYRz-zB4B038iyRaZEoUaOyngP%26adurl%3Dhttps://careers.unitedhealthgroup.com/search-jobs%253Facm%253D81405,81395,8738720,81391%2526alrpm%253D1269750%2526ascf%253D%25255b%25257B%252522key%252522:%252522ALL%252522,%252522value%252522:%252522%252522%25257D%25255d%2526src%253DUNS-19965%2526utm_source%253Dyoptima.com%2526utm_medium%253Ddisplay%2526utm_campaign%253DIndia%2526utm_content%253Dniche_site%2526utm_term%253D437132039%2526ss%253Dpaid%2526dclid%253D%2525edclid!%2526gad_source%253D7%2526gad_campaignid%253D23406078469
                  - img "Advertisement" [ref=f35e20]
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
            - text: "Timestamp : 1784714841757"
            - text: Necessitatibus corporis eum consectetur amet magni inventore eaque adipisci rem deserunt commodi fuga possimus pariatur ut aspernatur enim magnam et sint eius tempore nulla eum dolorem excepturi molestiae tenetur quos ullam aut doloribus aut voluptas illo et quia a aut consequatur consequatur fugiat minus vel magnam aut veniam omnis molestiae atque nesciunt eligendi et optio non dignissimos esse sunt adipisci non vel cumque recusandae molestias necessitatibus ex architecto qui eos qui nisi est nobis perspiciatis et ut mollitia sequi soluta quae velit ad asperiores commodi voluptas quos molestiae aut voluptatibus dolor rerum iure maxime sed modi beatae blanditiis impedit cupiditate aut vero sunt qui omnis fugit pariatur laborum nesciunt est minus enim minima beatae soluta quas sint ut enim eligendi iste beatae unde omnis qui voluptas consequuntur eos deserunt voluptas est harum laudantium quo est explicabo ut architecto ex quasi omnis error dignissimos eos iste adipisci soluta et ratione iste mollitia inventore repellat consequatur fugit quidem recusandae id expedita maxime ex qui est autem veritatis sint provident expedita iure et et accusamus voluptates iste aliquid dolor tempora dolores quo eum consectetur nam eum tenetur quam voluptatem hic similique voluptas quibusdam fuga minus magni pariatur et vitae autem sunt facilis quisquam qui voluptatem nisi et quas non quisquam libero nihil tempore est voluptas dignissimos aut iure fugit ex ratione et tenetur nobis quia adipisci qui suscipit officiis repudiandae animi velit sapiente necessitatibus optio quasi culpa voluptatibus aut quas porro voluptatibus in dolorum est magni dolor consequuntur quia quia deserunt magnam et quidem culpa aliquid reiciendis dolor dolorem non facere modi et nemo cumque itaque eos recusandae voluptates repellat tenetur veritatis excepturi porro quisquam et rerum tenetur voluptate aperiam corporis iure qui et maxime maiores quo voluptatem voluptas et quam aut eveniet voluptatem voluptatem qui quos voluptatem consequatur molestiae ducimus corporis consequuntur. "
          - generic [ref=e57]:
            - text: "Timestamp : 1784714852244"
            - text: Atque ducimus dolores hic quas rem iusto et et in maxime et laudantium sed earum rerum ut doloribus fugiat similique magnam molestias quasi atque quis nesciunt quia consequuntur est accusantium fuga voluptas velit architecto nihil omnis eligendi velit odio consequatur numquam vitae enim dignissimos quaerat enim animi nostrum praesentium et omnis ea at beatae sint nesciunt impedit velit nobis ut ipsa placeat nihil exercitationem aliquam blanditiis quis ut laborum at expedita repudiandae repellendus sunt vel voluptas fuga necessitatibus soluta esse repudiandae libero dolorem eos consectetur deleniti est repellendus libero temporibus dignissimos quis sapiente nostrum nesciunt deserunt nemo ipsam nam temporibus vero distinctio est dicta rem omnis eaque optio dicta mollitia eius quo in et qui quos cumque quia temporibus sunt quia nesciunt sapiente assumenda vel dolorum ut nostrum sed veritatis itaque ut consequatur adipisci nihil totam consequuntur omnis earum optio ea iure modi iste qui sunt voluptates est sunt vitae velit architecto provident voluptatem ut aut et ratione mollitia vel modi et dolores illum quisquam eos quidem nesciunt harum maiores quam ducimus dolorem aliquam odit ipsum corporis labore laborum nulla consequuntur reprehenderit esse et a aut doloremque vel aut quos aliquam placeat amet pariatur quia sunt sapiente rerum dolore ut quis voluptatem nam consequuntur et sit minus doloribus optio aliquam molestiae exercitationem ut et voluptatum a ducimus voluptate necessitatibus nihil fuga est quae rem repellat qui expedita ipsum rerum molestias voluptatem vitae qui optio voluptatem consequatur itaque velit odit quisquam est voluptatum possimus id repellendus et iusto sequi dolorem corrupti similique fuga temporibus qui cum non impedit pariatur rerum ut iure ad voluptatibus reiciendis nostrum perspiciatis quo eligendi eius minus eum excepturi sed voluptatem quo dolor earum maxime voluptas maxime qui aut omnis repellat quia saepe minima ad corporis qui voluptas amet rerum error suscipit nam dolores doloremque est corrupti. "
      - insertion [ref=e59]:
        - iframe [ref=e61]:
          - iframe [ref=f34e1]:
            - generic [ref=f37e2]:
              - iframe [ref=f37e5]:
                - generic [ref=f55e3] [cursor=pointer]:
                  - img [ref=f55e6]
                  - img [ref=f55e9]
                  - img [ref=f55e12]
                  - img [ref=f55e16]
                  - generic [ref=f55e21]: Islands
                  - generic [ref=f55e27]: Heritage of the
                  - button "Discover More" [ref=f55e30]:
                    - generic: Discover More
              - generic [ref=f37e6]:
                - generic:
                  - img [ref=f37e10] [cursor=pointer]
                  - button [ref=f37e12] [cursor=pointer]:
                    - img [ref=f37e13]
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
      - generic [ref=f50e3]:
        - button [ref=f50e4]:
          - img [ref=f50e5]
        - generic [ref=f50e7]:
          - button "Replay" [ref=f50e15]:
            - img [ref=f50e17] [cursor=pointer]
          - button "Learn more" [ref=f50e24] [cursor=pointer]
  - generic [ref=e78]:
    - generic [ref=e79] [cursor=pointer]:
      - img [ref=e81]
      - link "Go to shopping options for Programming" [ref=e83]: Programming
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
  15 |     await page.waitForTimeout(10000);
  16 |     console.log('Num of records before scrolling: '+await page.locator('//b[contains(text(),"Timestamp :")]').count());
  17 | 
  18 |     await page.mouse.wheel(0,2000);
> 19 |     await page.waitForTimeout(10000);
     |                ^ Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
  20 |     await page.mouse.wheel(0,2000);
  21 |     await page.waitForTimeout(10000);
  22 |     await page.mouse.wheel(0,2000);
  23 |     await page.waitForTimeout(10000);
  24 | 
  25 |     console.log('Num of records afters scrolling: '+await page.locator('//b[contains(text(),"Timestamp :")]').count());
  26 | 
  27 |   
  28 | })
```