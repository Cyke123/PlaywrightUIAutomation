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
  - waiting for locator('a#ui-id-6')
    - locator resolved to <a id="ui-id-6" tabindex="-1" role="menuitem" class="ui-corner-all" href="/download/jqueryui/menu/menu.pdf">PDF</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
      - waiting 100ms
    40 × waiting for element to be visible, enabled and stable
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
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=Cf-HB1q9kavjACNfL9fwPw6CjaLCYho-IAbjXwdrjFe3JjvewShABIJWUmaMBYOWCgIC8DqAB9_GA9j3IAQmpAtYUekckE7M-qAMBqgSlAk_QNI9aNkCX2k5O0hX9Cnly9jfijo2SsZWqRl6dIPqJg8okxrHttUFfbDEpMysdeOeNrAaVCScWyewXgt-x8KOTWw3IB9a6rTn0UcWDy3Kh9O4u0gVQKn9Epa5piuXZmjETsEBbFcojqleQngAr5B_8EfkbLnBvkXCldbL53L6-bdbvPCexLwi5zsIJvN2fCHNROBKr32PuzhsjJN1flIXhzREs8yfT_22jQy1Ek10MXre-2k2-tuNuiUCDKUKfULHM8sW_uS4_7-L2jkPkaRD7KtOH35w1QybaPI8xNhepJLIdAR2HWKxi6ajTBBv4OUFVFFEyL1aIlrpX1kI1RFrV2W9tNZCUCyjINCbuXIKtW-s7uWBnRkH1DDjO_MD-Z-fj3xV0wAS9hNum4AXgBAOIBYTi6atZkAYBoAYugAf3qdHVGKgHp8yxAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgHn-GxAqgHpuuxAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAtgHANIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpYtuG04O3tlQNgAYAKAZgLAcgLAYAMAaIMDCoKCgiO37ECleKxAqoNAklO6g0TCPaJteDt7ZUDFddlnQkdQ9AIDfANAogOCbATzoiUI7gT5APYEwqIFAHYFAHQFQHKFgIKAPgWAYAXAbIXEBgCKgo0OTcwMjEyMjIxUAboFwSqGBcJAAAAAAB59EASCjQ5NzAyMTIyMjEYAbIYCRIC5WsYLiIBANAZAdgZAQ&ae=1&num=1&cid=CAQSiwIAEQoqgaFVZhNbpiI5PBwh8lC4fibl2wSpR48-M_ppQrbiADri4YF0doAtqWS-cugQqAsiWR-JaOCRKq9n3eQFRlZCDpRU67_T-r4Yhy2CxBrrkjT5mEk8wbWwWnxae9hXWl_Iv7oA9mKM2PvEznct4SmReYKD4qdfdu-p5F52-Rb_-OwWSEZYA0uXwaoLWtqkYzezxZs0PlFOyDRrd2JvfxNdI2qsdcW6SE0GaXyyX4GnRKG3xiSxEXDA7biNExaXzwb124LLjyMY50ulybjvNiPA50nmCwrFcLzQwD25URkyp8szrd_KdHeF9BaduIOKcxlB0rExGfHW7qC-AYtrylWnLqs4LbUTBeUYAQ&sig=AOD64_0x8rTYGGA9oaJfDsflN-as75LVLg&client=ca-pub-1056034821646296&dbm_c=AKAmf-BR8eydaUwNqk0nHVxzXxvkUKNrViDef0LUjTA1mL9s5FXAmBTLHoy6EG4YLLhxo3rqNqdswN4jH4H0uV86uwwvXqrxkuWswK2fIJQ0sfV2wNlM6SyV4mSG8YZJ6HxCpvW7u2eQ-1Xv9_uBQvy_SHsdHyeT9CJ-bHxc0B4ujGh4ibW1TMxrkpL-ettpBvSKNpaPqmaq1rLYOWYWQWhhO5IZDsS6nLSNwZ11HReu26jr9qGG2UtFceuQ1-FQ6CDad9IALFI9YZDoOjdvnREAPQNiFjppoWN_vshYU3uIsb0AwR633WQ&dbm_d=AKAmf-DP50htmDCzFDmyoBhvQ5u9vKwkSp2tsQl_nt3TNgokSTnnZbaKhf_S1WymCiTf3HriBUDzwIHGzhIPE9QZBBl0w35tQyjYULDq3XOPKrdnHzhegb5JLHiRtmHZAOZEwUqsPpoiRr47FkhFIuogx3xLL63XWNoCTqiHk7Q-GHNI6roH_ntID0XX3vwMspVXYS2OadOIMkuJrDuxHIbClxMN_8wSbxiD9stsS-r23qLZL7E3ywzgoZn4M8axlhABTpizD-wVmrKPpreYdFKPegDEnPXrWTBwtpBQizldguIR6OYWajsz1OyFuIth0jKiJH-C3r3mW3W4U4gasSlhthDJxosOhVPzCqVvFjZPMOKmYrdUnjos3aOQlhLy4kTZbuGobc_TGyQa7XBE9cFBHR0UHayYIwWSkyxozqKK20085-sBGYQ&rf=1&nb=9&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMI-IO14O3tlQMV12WdCR1D0AgNEAEYASAAEgI30vD_BwE
                - img [ref=f26e8]
              - link "The future of glass" [ref=f26e11] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=Cf-HB1q9kavjACNfL9fwPw6CjaLCYho-IAbjXwdrjFe3JjvewShABIJWUmaMBYOWCgIC8DqAB9_GA9j3IAQmpAtYUekckE7M-qAMBqgSlAk_QNI9aNkCX2k5O0hX9Cnly9jfijo2SsZWqRl6dIPqJg8okxrHttUFfbDEpMysdeOeNrAaVCScWyewXgt-x8KOTWw3IB9a6rTn0UcWDy3Kh9O4u0gVQKn9Epa5piuXZmjETsEBbFcojqleQngAr5B_8EfkbLnBvkXCldbL53L6-bdbvPCexLwi5zsIJvN2fCHNROBKr32PuzhsjJN1flIXhzREs8yfT_22jQy1Ek10MXre-2k2-tuNuiUCDKUKfULHM8sW_uS4_7-L2jkPkaRD7KtOH35w1QybaPI8xNhepJLIdAR2HWKxi6ajTBBv4OUFVFFEyL1aIlrpX1kI1RFrV2W9tNZCUCyjINCbuXIKtW-s7uWBnRkH1DDjO_MD-Z-fj3xV0wAS9hNum4AXgBAOIBYTi6atZkAYBoAYugAf3qdHVGKgHp8yxAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgHn-GxAqgHpuuxAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAtgHANIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpYtuG04O3tlQNgAYAKAZgLAcgLAYAMAaIMDCoKCgiO37ECleKxAqoNAklO6g0TCPaJteDt7ZUDFddlnQkdQ9AIDfANAogOCbATzoiUI7gT5APYEwqIFAHYFAHQFQHKFgIKAPgWAYAXAbIXEBgCKgo0OTcwMjEyMjIxUAboFwSqGBcJAAAAAAB59EASCjQ5NzAyMTIyMjEYAbIYCRIC5WsYLiIBANAZAdgZAQ&ae=1&num=1&cid=CAQSiwIAEQoqgaFVZhNbpiI5PBwh8lC4fibl2wSpR48-M_ppQrbiADri4YF0doAtqWS-cugQqAsiWR-JaOCRKq9n3eQFRlZCDpRU67_T-r4Yhy2CxBrrkjT5mEk8wbWwWnxae9hXWl_Iv7oA9mKM2PvEznct4SmReYKD4qdfdu-p5F52-Rb_-OwWSEZYA0uXwaoLWtqkYzezxZs0PlFOyDRrd2JvfxNdI2qsdcW6SE0GaXyyX4GnRKG3xiSxEXDA7biNExaXzwb124LLjyMY50ulybjvNiPA50nmCwrFcLzQwD25URkyp8szrd_KdHeF9BaduIOKcxlB0rExGfHW7qC-AYtrylWnLqs4LbUTBeUYAQ&sig=AOD64_0x8rTYGGA9oaJfDsflN-as75LVLg&client=ca-pub-1056034821646296&dbm_c=AKAmf-BR8eydaUwNqk0nHVxzXxvkUKNrViDef0LUjTA1mL9s5FXAmBTLHoy6EG4YLLhxo3rqNqdswN4jH4H0uV86uwwvXqrxkuWswK2fIJQ0sfV2wNlM6SyV4mSG8YZJ6HxCpvW7u2eQ-1Xv9_uBQvy_SHsdHyeT9CJ-bHxc0B4ujGh4ibW1TMxrkpL-ettpBvSKNpaPqmaq1rLYOWYWQWhhO5IZDsS6nLSNwZ11HReu26jr9qGG2UtFceuQ1-FQ6CDad9IALFI9YZDoOjdvnREAPQNiFjppoWN_vshYU3uIsb0AwR633WQ&dbm_d=AKAmf-DP50htmDCzFDmyoBhvQ5u9vKwkSp2tsQl_nt3TNgokSTnnZbaKhf_S1WymCiTf3HriBUDzwIHGzhIPE9QZBBl0w35tQyjYULDq3XOPKrdnHzhegb5JLHiRtmHZAOZEwUqsPpoiRr47FkhFIuogx3xLL63XWNoCTqiHk7Q-GHNI6roH_ntID0XX3vwMspVXYS2OadOIMkuJrDuxHIbClxMN_8wSbxiD9stsS-r23qLZL7E3ywzgoZn4M8axlhABTpizD-wVmrKPpreYdFKPegDEnPXrWTBwtpBQizldguIR6OYWajsz1OyFuIth0jKiJH-C3r3mW3W4U4gasSlhthDJxosOhVPzCqVvFjZPMOKmYrdUnjos3aOQlhLy4kTZbuGobc_TGyQa7XBE9cFBHR0UHayYIwWSkyxozqKK20085-sBGYQ&rf=1&nb=0&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMI-IO14O3tlQMV12WdCR1D0AgNEAEYASAAEgI30vD_BwE
            - generic [ref=f26e12]:
              - link [ref=f26e13] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=Cf-HB1q9kavjACNfL9fwPw6CjaLCYho-IAbjXwdrjFe3JjvewShABIJWUmaMBYOWCgIC8DqAB9_GA9j3IAQmpAtYUekckE7M-qAMBqgSlAk_QNI9aNkCX2k5O0hX9Cnly9jfijo2SsZWqRl6dIPqJg8okxrHttUFfbDEpMysdeOeNrAaVCScWyewXgt-x8KOTWw3IB9a6rTn0UcWDy3Kh9O4u0gVQKn9Epa5piuXZmjETsEBbFcojqleQngAr5B_8EfkbLnBvkXCldbL53L6-bdbvPCexLwi5zsIJvN2fCHNROBKr32PuzhsjJN1flIXhzREs8yfT_22jQy1Ek10MXre-2k2-tuNuiUCDKUKfULHM8sW_uS4_7-L2jkPkaRD7KtOH35w1QybaPI8xNhepJLIdAR2HWKxi6ajTBBv4OUFVFFEyL1aIlrpX1kI1RFrV2W9tNZCUCyjINCbuXIKtW-s7uWBnRkH1DDjO_MD-Z-fj3xV0wAS9hNum4AXgBAOIBYTi6atZkAYBoAYugAf3qdHVGKgHp8yxAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgHn-GxAqgHpuuxAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAtgHANIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpYtuG04O3tlQNgAYAKAZgLAcgLAYAMAaIMDCoKCgiO37ECleKxAqoNAklO6g0TCPaJteDt7ZUDFddlnQkdQ9AIDfANAogOCbATzoiUI7gT5APYEwqIFAHYFAHQFQHKFgIKAPgWAYAXAbIXEBgCKgo0OTcwMjEyMjIxUAboFwSqGBcJAAAAAAB59EASCjQ5NzAyMTIyMjEYAbIYCRIC5WsYLiIBANAZAdgZAQ&ae=1&num=1&cid=CAQSiwIAEQoqgaFVZhNbpiI5PBwh8lC4fibl2wSpR48-M_ppQrbiADri4YF0doAtqWS-cugQqAsiWR-JaOCRKq9n3eQFRlZCDpRU67_T-r4Yhy2CxBrrkjT5mEk8wbWwWnxae9hXWl_Iv7oA9mKM2PvEznct4SmReYKD4qdfdu-p5F52-Rb_-OwWSEZYA0uXwaoLWtqkYzezxZs0PlFOyDRrd2JvfxNdI2qsdcW6SE0GaXyyX4GnRKG3xiSxEXDA7biNExaXzwb124LLjyMY50ulybjvNiPA50nmCwrFcLzQwD25URkyp8szrd_KdHeF9BaduIOKcxlB0rExGfHW7qC-AYtrylWnLqs4LbUTBeUYAQ&sig=AOD64_0x8rTYGGA9oaJfDsflN-as75LVLg&client=ca-pub-1056034821646296&dbm_c=AKAmf-BR8eydaUwNqk0nHVxzXxvkUKNrViDef0LUjTA1mL9s5FXAmBTLHoy6EG4YLLhxo3rqNqdswN4jH4H0uV86uwwvXqrxkuWswK2fIJQ0sfV2wNlM6SyV4mSG8YZJ6HxCpvW7u2eQ-1Xv9_uBQvy_SHsdHyeT9CJ-bHxc0B4ujGh4ibW1TMxrkpL-ettpBvSKNpaPqmaq1rLYOWYWQWhhO5IZDsS6nLSNwZ11HReu26jr9qGG2UtFceuQ1-FQ6CDad9IALFI9YZDoOjdvnREAPQNiFjppoWN_vshYU3uIsb0AwR633WQ&dbm_d=AKAmf-DP50htmDCzFDmyoBhvQ5u9vKwkSp2tsQl_nt3TNgokSTnnZbaKhf_S1WymCiTf3HriBUDzwIHGzhIPE9QZBBl0w35tQyjYULDq3XOPKrdnHzhegb5JLHiRtmHZAOZEwUqsPpoiRr47FkhFIuogx3xLL63XWNoCTqiHk7Q-GHNI6roH_ntID0XX3vwMspVXYS2OadOIMkuJrDuxHIbClxMN_8wSbxiD9stsS-r23qLZL7E3ywzgoZn4M8axlhABTpizD-wVmrKPpreYdFKPegDEnPXrWTBwtpBQizldguIR6OYWajsz1OyFuIth0jKiJH-C3r3mW3W4U4gasSlhthDJxosOhVPzCqVvFjZPMOKmYrdUnjos3aOQlhLy4kTZbuGobc_TGyQa7XBE9cFBHR0UHayYIwWSkyxozqKK20085-sBGYQ&rf=1&nb=19&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMI-IO14O3tlQMV12WdCR1D0AgNEAEYASAAEgI30vD_BwE
                - img [ref=f26e14]
              - link "glasstec Düsseldorf" [ref=f26e16] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=Cf-HB1q9kavjACNfL9fwPw6CjaLCYho-IAbjXwdrjFe3JjvewShABIJWUmaMBYOWCgIC8DqAB9_GA9j3IAQmpAtYUekckE7M-qAMBqgSlAk_QNI9aNkCX2k5O0hX9Cnly9jfijo2SsZWqRl6dIPqJg8okxrHttUFfbDEpMysdeOeNrAaVCScWyewXgt-x8KOTWw3IB9a6rTn0UcWDy3Kh9O4u0gVQKn9Epa5piuXZmjETsEBbFcojqleQngAr5B_8EfkbLnBvkXCldbL53L6-bdbvPCexLwi5zsIJvN2fCHNROBKr32PuzhsjJN1flIXhzREs8yfT_22jQy1Ek10MXre-2k2-tuNuiUCDKUKfULHM8sW_uS4_7-L2jkPkaRD7KtOH35w1QybaPI8xNhepJLIdAR2HWKxi6ajTBBv4OUFVFFEyL1aIlrpX1kI1RFrV2W9tNZCUCyjINCbuXIKtW-s7uWBnRkH1DDjO_MD-Z-fj3xV0wAS9hNum4AXgBAOIBYTi6atZkAYBoAYugAf3qdHVGKgHp8yxAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgHn-GxAqgHpuuxAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAtgHANIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpYtuG04O3tlQNgAYAKAZgLAcgLAYAMAaIMDCoKCgiO37ECleKxAqoNAklO6g0TCPaJteDt7ZUDFddlnQkdQ9AIDfANAogOCbATzoiUI7gT5APYEwqIFAHYFAHQFQHKFgIKAPgWAYAXAbIXEBgCKgo0OTcwMjEyMjIxUAboFwSqGBcJAAAAAAB59EASCjQ5NzAyMTIyMjEYAbIYCRIC5WsYLiIBANAZAdgZAQ&ae=1&num=1&cid=CAQSiwIAEQoqgaFVZhNbpiI5PBwh8lC4fibl2wSpR48-M_ppQrbiADri4YF0doAtqWS-cugQqAsiWR-JaOCRKq9n3eQFRlZCDpRU67_T-r4Yhy2CxBrrkjT5mEk8wbWwWnxae9hXWl_Iv7oA9mKM2PvEznct4SmReYKD4qdfdu-p5F52-Rb_-OwWSEZYA0uXwaoLWtqkYzezxZs0PlFOyDRrd2JvfxNdI2qsdcW6SE0GaXyyX4GnRKG3xiSxEXDA7biNExaXzwb124LLjyMY50ulybjvNiPA50nmCwrFcLzQwD25URkyp8szrd_KdHeF9BaduIOKcxlB0rExGfHW7qC-AYtrylWnLqs4LbUTBeUYAQ&sig=AOD64_0x8rTYGGA9oaJfDsflN-as75LVLg&client=ca-pub-1056034821646296&dbm_c=AKAmf-BR8eydaUwNqk0nHVxzXxvkUKNrViDef0LUjTA1mL9s5FXAmBTLHoy6EG4YLLhxo3rqNqdswN4jH4H0uV86uwwvXqrxkuWswK2fIJQ0sfV2wNlM6SyV4mSG8YZJ6HxCpvW7u2eQ-1Xv9_uBQvy_SHsdHyeT9CJ-bHxc0B4ujGh4ibW1TMxrkpL-ettpBvSKNpaPqmaq1rLYOWYWQWhhO5IZDsS6nLSNwZ11HReu26jr9qGG2UtFceuQ1-FQ6CDad9IALFI9YZDoOjdvnREAPQNiFjppoWN_vshYU3uIsb0AwR633WQ&dbm_d=AKAmf-DP50htmDCzFDmyoBhvQ5u9vKwkSp2tsQl_nt3TNgokSTnnZbaKhf_S1WymCiTf3HriBUDzwIHGzhIPE9QZBBl0w35tQyjYULDq3XOPKrdnHzhegb5JLHiRtmHZAOZEwUqsPpoiRr47FkhFIuogx3xLL63XWNoCTqiHk7Q-GHNI6roH_ntID0XX3vwMspVXYS2OadOIMkuJrDuxHIbClxMN_8wSbxiD9stsS-r23qLZL7E3ywzgoZn4M8axlhABTpizD-wVmrKPpreYdFKPegDEnPXrWTBwtpBQizldguIR6OYWajsz1OyFuIth0jKiJH-C3r3mW3W4U4gasSlhthDJxosOhVPzCqVvFjZPMOKmYrdUnjos3aOQlhLy4kTZbuGobc_TGyQa7XBE9cFBHR0UHayYIwWSkyxozqKK20085-sBGYQ&rf=1&nb=1&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMI-IO14O3tlQMV12WdCR1D0AgNEAEYASAAEgI30vD_BwE
              - link "Get Your Ticket" [ref=f26e17] [cursor=pointer]:
                - /url: https://googleads.g.doubleclick.net/dbm/clk?sa=L&ai=Cf-HB1q9kavjACNfL9fwPw6CjaLCYho-IAbjXwdrjFe3JjvewShABIJWUmaMBYOWCgIC8DqAB9_GA9j3IAQmpAtYUekckE7M-qAMBqgSlAk_QNI9aNkCX2k5O0hX9Cnly9jfijo2SsZWqRl6dIPqJg8okxrHttUFfbDEpMysdeOeNrAaVCScWyewXgt-x8KOTWw3IB9a6rTn0UcWDy3Kh9O4u0gVQKn9Epa5piuXZmjETsEBbFcojqleQngAr5B_8EfkbLnBvkXCldbL53L6-bdbvPCexLwi5zsIJvN2fCHNROBKr32PuzhsjJN1flIXhzREs8yfT_22jQy1Ek10MXre-2k2-tuNuiUCDKUKfULHM8sW_uS4_7-L2jkPkaRD7KtOH35w1QybaPI8xNhepJLIdAR2HWKxi6ajTBBv4OUFVFFEyL1aIlrpX1kI1RFrV2W9tNZCUCyjINCbuXIKtW-s7uWBnRkH1DDjO_MD-Z-fj3xV0wAS9hNum4AXgBAOIBYTi6atZkAYBoAYugAf3qdHVGKgHp8yxAqgHpr4bqAfMzrECqAfz0RuoB5bYG6gHqpuxAqgHjs4bqAeT2BuoB_DgG6gH7paxAqgH_p6xAqgHr76xAqgHn-GxAqgHpuuxAqgH1ckbqAfZtrECqAeaBqgH_56xAqgH35-xAqgH-MKxAqgH-8KxAtgHANIIMwiAYRABGJ8DMgiKgoCAgICACDoPgECAwICAgICogAKog4AQSL39wTpYtuG04O3tlQNgAYAKAZgLAcgLAYAMAaIMDCoKCgiO37ECleKxAqoNAklO6g0TCPaJteDt7ZUDFddlnQkdQ9AIDfANAogOCbATzoiUI7gT5APYEwqIFAHYFAHQFQHKFgIKAPgWAYAXAbIXEBgCKgo0OTcwMjEyMjIxUAboFwSqGBcJAAAAAAB59EASCjQ5NzAyMTIyMjEYAbIYCRIC5WsYLiIBANAZAdgZAQ&ae=1&num=1&cid=CAQSiwIAEQoqgaFVZhNbpiI5PBwh8lC4fibl2wSpR48-M_ppQrbiADri4YF0doAtqWS-cugQqAsiWR-JaOCRKq9n3eQFRlZCDpRU67_T-r4Yhy2CxBrrkjT5mEk8wbWwWnxae9hXWl_Iv7oA9mKM2PvEznct4SmReYKD4qdfdu-p5F52-Rb_-OwWSEZYA0uXwaoLWtqkYzezxZs0PlFOyDRrd2JvfxNdI2qsdcW6SE0GaXyyX4GnRKG3xiSxEXDA7biNExaXzwb124LLjyMY50ulybjvNiPA50nmCwrFcLzQwD25URkyp8szrd_KdHeF9BaduIOKcxlB0rExGfHW7qC-AYtrylWnLqs4LbUTBeUYAQ&sig=AOD64_0x8rTYGGA9oaJfDsflN-as75LVLg&client=ca-pub-1056034821646296&dbm_c=AKAmf-BR8eydaUwNqk0nHVxzXxvkUKNrViDef0LUjTA1mL9s5FXAmBTLHoy6EG4YLLhxo3rqNqdswN4jH4H0uV86uwwvXqrxkuWswK2fIJQ0sfV2wNlM6SyV4mSG8YZJ6HxCpvW7u2eQ-1Xv9_uBQvy_SHsdHyeT9CJ-bHxc0B4ujGh4ibW1TMxrkpL-ettpBvSKNpaPqmaq1rLYOWYWQWhhO5IZDsS6nLSNwZ11HReu26jr9qGG2UtFceuQ1-FQ6CDad9IALFI9YZDoOjdvnREAPQNiFjppoWN_vshYU3uIsb0AwR633WQ&dbm_d=AKAmf-DP50htmDCzFDmyoBhvQ5u9vKwkSp2tsQl_nt3TNgokSTnnZbaKhf_S1WymCiTf3HriBUDzwIHGzhIPE9QZBBl0w35tQyjYULDq3XOPKrdnHzhegb5JLHiRtmHZAOZEwUqsPpoiRr47FkhFIuogx3xLL63XWNoCTqiHk7Q-GHNI6roH_ntID0XX3vwMspVXYS2OadOIMkuJrDuxHIbClxMN_8wSbxiD9stsS-r23qLZL7E3ywzgoZn4M8axlhABTpizD-wVmrKPpreYdFKPegDEnPXrWTBwtpBQizldguIR6OYWajsz1OyFuIth0jKiJH-C3r3mW3W4U4gasSlhthDJxosOhVPzCqVvFjZPMOKmYrdUnjos3aOQlhLy4kTZbuGobc_TGyQa7XBE9cFBHR0UHayYIwWSkyxozqKK20085-sBGYQ&rf=1&nb=8&adurl=https://www.glasstec-online.com/en/Visitors/What_to_expect/Overview?utm_source=dv360&utm_medium=cpm&gclid=EAIaIQobChMI-IO14O3tlQMV12WdCR1D0AgNEAEYASAAEgI30vD_BwE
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
        - iframe [ref=e43]:
          - generic [active] [ref=f27e1]:
            - generic [ref=f27e3]:
              - link:
                - /url: https://googleads.g.doubleclick.net/aclk?sa=l&ai=C3xc81q9kav6yCZKWjMwP34K8mQaqpvnCiAG3uN6_hRbopbyFljAQASCVlJmjAWDlgoCAvA6gAZvU8MIoyAECqQL96bYk-DxGPqgDAcgDyQSqBJYCT9BIG5E_b2frkPvV7sHrwv5wEHU-IUpS9jOFOxsHfT6x61fXuC7Fya4ODm9daiSrVTwI_PpHMAAo_yjTScuw6M2OGu8rdu4Ddftfd_YtFGLuro7P0VYTv_f__JvrNswg1i_XTbNwY0Z1Me3P52yDrbjGbdHjTIq1hwXc74tJo7qLdvqUZ4FPOyxKkcO0EZ-qPWmnaeAoa3_duPW_a-yBf2_19GGiUzbz1JqLK761AxSFate-25opu0T_ZSi9DW7ULbbbqxvSPMQATQ3L4hWsVZi0LUxS4okxUxbdXd4orZ_ovEs7zKO88nnFsmY9RyomTS1wnHk90DuJMb81Rt0Oj9zv3twPZtmLjR9fqxwJ410XAaAzzUrABOuDq9nhBYgFsdD9wFmgBgKAB5uMwaIDqAenzLECqAfi2LECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcB0ggzCIBhEAEYnwMyCIqCgICAgIAIOg-AQIDAgICAgKiAAqiDgBBIvf3BOliL0bXg7e2VA2ABsQk62pAIHG-BB4AKAZgLAcgLAaIMDyoKCgiO37ECleKxApABAaoNAklOyA0B6g0TCOz7teDt7ZUDFRILgwMdXwEvY_ANAogOCdgTA9AVAZgWAcoWAgoA-BYBgBcBshcQGAEqCjI0MDYzMzU3NDNQBroXAjgBqhgXCQAAAAAA6rpAEgoyNDA2MzM1NzQzGAGyGAkSAqhOGAIiAQDQGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMI_vW14O3tlQMVEguDAx1fAS9jEAEYASAAEgI7IfD_BwE&num=1&cid=CAQSiwIAEQoqgQzxq3gr3QEIBaGwxcI34uIUeCL8NK3DdWeYa9_tol4SfSvwI76BAgKzDYz_aRveRCWcObW9kQAvTyqD-RJ511akjta31YFhejqGyA3lOjofcL2G-D4OPMLpNTOlxGrAjh0SeiQw-dKSbJB9tzJ5RSjB4692dH-OAjaO4vhxNl3lWKTkvKT98zeXJshu24Ltl4lgg3ViS9igs0J1lrbCskkAso1tjpEoLn1JfWMOpsPT9_UV8NNL86GU-QNn9uFxvUd3F-O26F6_Lvmwy-1Id4pdXKH76RyOch-KlT4UPanjMRTq_14TJlpCM4NeJJVWIEjdVdkZk_72bDs9UX11ziJ7A-rh9D0YAQ&sig=AOD64_0hX8QciYXZsv14DxEKdkmdTuWEaQ&client=ca-pub-1056034821646296&rf=2&nb=2&adurl=https://solis-yanmar.com/hi/campaign%3Fgad_source%3D5%26gad_campaignid%3D24027031601%26gclid%3DEAIaIQobChMI_vW14O3tlQMVEguDAx1fAS9jEAEYASAAEgI7IfD_BwE%23utm_source%3DGoogle%26utm_medium%3Dawareness%26utm_campaign%3DFoundationutsav%252726%26utm_term%3DHindi
              - img [ref=f27e7] [cursor=pointer]
              - button [ref=f27e9] [cursor=pointer]:
                - img [ref=f27e10]
            - iframe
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
          - generic [active] [ref=f28e1]:
            - generic [ref=f28e3]:
              - link:
                - /url: https://googleads.g.doubleclick.net/aclk?sa=l&ai=CJ2SW1q9kaqDTJbbf9fwPx6_g4QaqpvnCiAHvtt6_hRbopbyFljAQASCVlJmjAWDlgoCAvA6gAZvU8MIoyAECqQL96bYk-DxGPqgDAcgDyQSqBJYCT9Bftx2O9hds6cNzJc7pULy7h94GrKqzL2I_RY9rLxMK4DRcqeH8hEOhnlLljgyHXOEFbJK6bbaJRJfwChxWw5UgbazU1Lgtxr8lSrKXrT5Ts32GXrWjbNpQbFhtGVtEWOflmCHhEK3WEoiLvRDIAFk_e_6JOVvnHP8jEoqFKco8U0cbw8hlVL_70jebseEaFhnW6sEWGAFUSSDKJ0Tmmfa7UfqqCXNWmmkgPlwgE7b9R2mk1kI5ALkqmVEAkrAI8lVHgwPIUpbePaHxFeKuzAXIpLyRfmfOw9doNJ_-IpvGv1fJcBbpj3QAaBso_HUNyqfvdd1_A1494maTZGLMtTLaEJNZhYx10qpFJc9AkVHagDkqmsTABOuDq9nhBYgFsdD9wFmgBgKAB5uMwaIDqAenzLECqAfi2LECqAemvhuoB8zOsQKoB_PRG6gHltgbqAeqm7ECqAeOzhuoB5PYG6gH8OAbqAfulrECqAf-nrECqAevvrECqAef4bECqAem67ECqAfVyRuoB9m2sQKoB5oGqAf_nrECqAffn7ECqAf4wrECqAf7wrEC2AcB0ggzCIBhEAEYnwMyCIqCgICAgIAIOg-AQIDAgICAgKiAAqiDgBBIvf3BOljj9dHg7e2VA2ABsQk62pAIHG-BB4AKAZgLAcgLAaIMDyoKCgiO37ECleKxApABAaoNAklOyA0B6g0TCOGa0uDt7ZUDFbZvnQkdxxc4bPANAogOCdgTA9AVAZgWAcoWAgoA-BYBgBcBshcQGAEqCjI0MDYzMzU3NDNQBroXAjgBqhgXCQAAAAAA_LpAEgoyNDA2MzM1NzQzGAGyGAkSAqhOGAIiAQDQGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMIoJbS4O3tlQMVtm-dCR3HFzhsEAEYASAAEgI6_fD_BwE&num=1&cid=CAQSiwIAEQoqgfD4AWgCqxA1x34Qu16NsOAzgcWJ8XYWCHln1fk4qas46ANg70YtP0srV4RyWgU2IXxmuq03NDQ4k5Bob9VG2mors2bjTjlGBAeVyYxuqKNNCkWSm_9ZAchFaVPDWFWS5oU49DkA9w7rfhthJzi55Z2Oq5qpceJS-uWBS9qLhtuTFRqWoNM8qUKOyI5IVTN96N1V7MN3dKiiSR3y2wUSDG7jdMOoh4-DhXOIj5TYz1oIJhgItTsgWTrB69rb608GfU_MdTerzbOh7f-uQqr8QgV8hHF08QEKhhxHJtNxAQq6zZx92hd9Q7xhgh3KY2fnCBsOES_dcO0gEpzq_jRCbwH6S06jcmwYAQ&sig=AOD64_3E3TpJTsXgQe5CKgKfPb3CRGulIQ&client=ca-pub-1056034821646296&rf=2&nb=2&adurl=https://solis-yanmar.com/hi/campaign%3Fgad_source%3D5%26gad_campaignid%3D24027031601%26gclid%3DEAIaIQobChMIoJbS4O3tlQMVtm-dCR3HFzhsEAEYASAAEgI6_fD_BwE%23utm_source%3DGoogle%26utm_medium%3Dawareness%26utm_campaign%3DFoundationutsav%252726%26utm_term%3DHindi
              - img [ref=f28e7] [cursor=pointer]
              - button [ref=f28e9] [cursor=pointer]:
                - img [ref=f28e10]
            - iframe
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
      - generic [ref=f44e2]:
        - link "Advertisement" [ref=f44e4] [cursor=pointer]:
          - /url: https://ad.doubleclick.net/pcs/click?xai=AKAOjss1Sd8MN1X4STIdvfdzASP5GW8dDDIFBSB9_Rdpi3vDQEsuXaWwv_nQeGx6HBDIcqw_2HeV2TvIGq62Z1XTNg1UeZq2Lw3UT8RC5gsuMDzqcLBRUFZXAoltrRVpXpS9pmFuNKS6d50-ZrOgBfUuti9Z0u96KCpYI5vG1cr1Ft6HddP-PpvcfN4p9oYNjkOCqZ2OEylwVY3omu2CqJhNRLTD3VZE7BKPhe5kzHwspzAQu06jN0TFCJNxkrH1xcrZ3bRGYwQRnYkjJBjajYsRJtsrdQ0r0Vom4A2xU3UEVclpwZEH5QV-mmuORM-CfLpvtZ5gLBbBT8v5u40sqUvLQJw-2rPT7gslZhfLQwcDyvqSi98OJx5YpNFf27u1nAsb461LDPnrgis5kN6kQ8VVcwsCCaJ1aTr8xUeOr5rpkkFfru_uCTZrjVv9-i3XxMI2vFksYdwpf8O0nf6t376NYabNA-f0imBU6Ch8K_-FL7AebUknaCUwmgp9t3LnlaOyS14IKPn5_aBN7PuSVSH7gAsOy0LyOaeonm97eK4HdPa3MI_UHChW9Mo-toDfcbknpT2I_jSnK7lAs83PllGapBByG1zHvclSwBK5lpBwQgzxKycSPXsdP8LeO04dF_SabaFjDs6veU1p-OxXpJn1dsN5n7yhZgJ6jmMyfr0I9Y3HwSOcJI5rf7AT34LjjVyyOonibEMHCzwTsWRbCPXoCTnykr04skAdC73QC9zFy1bdIjPC95QpA1zagjO3RJFyv9tpXxAaYV3OfSLiIlL2kant1mVhyVhcbMtF656vd1tXdMeQ1vMnSclJXrVST7ewG3e0d6NjTrSJyw7-Mg7wwv-EMgXgKLX9GOTxqJLfl3pL6EBLfO8Cd6wqWjxTjj2YjKL5Q9iZhF3vvJIMGrkXX3aNEi337xOKE1vsO4H45GEYw2bdIg6TgTVvxajY8qKA0nggX4LWPjsMoEUxwyYAXMZrxUMEt29TS5yOspc3dFTbAIlu1nDzEkcfu1VnQO4vNlqsgUa-eCTtIztlh-P0odgVx3AdIGsp_iq_PGSmvkeRxm1lrNeJsz0e_c_qK1ItSHR5o-YfY3afis85AhmUPIbDmbbsm6HRb8HYcRmwF3bRHE9QrK1HxVmeblaHEQm1UTz5No5-8c-ayZvh8dzJ08ChGX_cXT1aVAqEgxJ6JL7gyvYlHhH3ygVWu4C9eLvcaAyyLKETaoibCDESKfHu2hey4WNuiTt95Kes_zLPxbTKsIBdPs1dPmuo_2CQz8UGPQjJbQlh7PvbnSFkm6Q0Ylc9o4gfYmYuKC-z6iZ66VdKVfaXkOpszVVM6BnfbPoYfjVT7Quc7sQo7G4b78XZuGSzJ2Auf4eiQhr6GOm87Pbfy6JvhYz7w-CnmZ7rSUCILVLfjr1woVaR7lNDMQ10TYHXO-HbGpZKg777UBfZV6SNkHPphmnDhm_FJ3aiRF0pghMiANvNrLzADEdA8-4OcoRZNCgeL2dzvCYJ3N6BX_154hrgr2nMJRk5TxG5qBM3dQ78wN7zoiD5_mLaSWZEPicgtFSSv_GtQymJys_D6Q8wtWusXdsJlsUX7CckoRaZLENnATHqAMkNsfvyTYxAVKVdAscrGCHLMmKOSfhuallRAPypd4tvtIACev0xwWDCNN3fU6MQclcwuHim8RrF2TvsdmuNqCWw804EVC6sXDr398L8YkilD3qfU7nVNt39kRGc6pKih7iujlSg6HP2rdbs5sZXllxW-bNMjmAoEl0U6QkDU2KkUryBybHoz4dI-5stgYaPC6BWflEOgc_qyBFfZlrG9vwD8jbpTPt4JsDeHUBcJoRwg2mLCBGIKxNxq_CpQ0UWWh97pfD9TrPeFD95wTgM99i95uBJq4ZsAb2prOvCyQtSK1MmkFU6De4zJ7mDC3HvSpHsR95CsdN5x7i7VV7156bo07Rs_Ml5o7rAfky0ZRl6nmavhaqn37zZLkZhGo_MD4Nb4VPP5MpxC7Okc74HQCMsOtk&sai=AMfl-YQSZTwoSysJkVQWGZD3LdQtrWBTDf0yybVDTMl0NDRsBuVR3BMX7AmOjYzDLklXQwki6O81prwT3kvf7HCJXVyBCSusgF2PErXCGKx9j2kKe-qh1m3IR_PgmuUkyKR5PSYN0fDWsDRWekPrQVc4DxjTwjodHwkCEPsKsbPl-cslXTikGHIlsK5iYgywPuV7fG6A9Pt4xzYXlImH8YJp4qKvMOStr0CjHfR5Ywf5yEPTh_og5KF6U77Er5slU55IYa9VVMIPLSS9vADxY-XC5yRDD07AQA9fhZwuPBLjIO25E7rerhzXOMj-gctpnSA95myLqy6Ar1Us9y66zalX6F-rBoyHsfmqTN7pFsB-EPCNy4V2RSalDtpWZt73PTg0kHJfttisKVenIHJBd4KZz9EAtdQ24ftR2M6OW50Y01-qwFKD8AaM7p9UnznkIrnleBJm7mfbQDvG9D3-6IuTx2Qzp9KaBERWBzHUWMiip38uo2LgXYk1GlRna5LePMozmq9IurUkGSVDvrMw0_PC6SOOrr3ZcmURSM7K0kxl-CMDGgZE1tl-ufDdh6V9zGonLCOok-B2_395ICSvYEXU_Jfedt7wvJooWFOY3iSrGegwwS8YaxSZKMcsK6L3hW4IdAsJZUUDyMkOgsYAKkVwabTz81Ozr8BBcIlbDfW4_piGsR7BXRJGhYAhmJ-dii_ZPUJusLk-9XBYrocphNqqNAxkOW0ePr63sUUS5TiLNKjgnnpkBJ4nE3VyjVMJWErExigmVh4t_xfP1s49IltDIWSpZig8pcvDK7UGkYZiwBsPd9_zo2ZsiXsStNQpVPSO64IH1laLVfmuuXPaOu8VzcJ0ZeDT77zEeup105VrOE2wP873JqeYmH3TDzRnLxyr4cUOqx3ROhyM5Ml_evyakpi-eg5qGK7zQs40oXg3ipUuh5J3zskcghs&sig=Cg0ArKJSzPYFMaDucJcd&fbs_aeid=%5Bgw_fbsaeid%5D&crd=aHR0cHM6Ly9jaXRpLmNvbQ&urlfix=1&adurl=https://jobs.citi.com/employment/pune-maharashtra-india-technology-jobs/287/19627/1269750-1264418-8133375-1259229/4%3Fsource%3DAPPLICANT_SOURCE-3-266%26utm_source%3Drd_programmatic_display%26utm_medium%3Ddisplay%26utm_campaign%3Dglobal_technology%26utm_content%3Dnetwork%26utm_term%3D445908244
          - img "Advertisement" [ref=f44e5]
        - generic [ref=f44e6]:
          - generic:
            - img [ref=f44e10] [cursor=pointer]
            - button [ref=f44e12] [cursor=pointer]:
              - img [ref=f44e13]
  - generic [ref=e85]:
    - generic [ref=e86] [cursor=pointer]:
      - img [ref=e88]
      - link "Go to shopping options for Software" [ref=e90]: Software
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
  18 |     const pdf_menu_item = page.locator('a#ui-id-6'); 
  19 | 
  20 |     console.log(await disabled_menu_item.allInnerTexts());
  21 |     console.log('Item Disabled: ' + await disabled_menu_item.isDisabled());
  22 |     await expect(disabled_menu_item).toBeDisabled();
  23 | 
  24 |     console.log(await enabled_menu_item.allInnerTexts());
  25 |     console.log('Item Disabled: ' + await enabled_menu_item.isDisabled());
  26 |     await expect(enabled_menu_item).toBeEnabled();
  27 | 
  28 |     await enabled_menu_item.hover();
  29 |     await downloads_menu_item.hover();
> 30 |     await pdf_menu_item.click();
     |                         ^ Error: locator.click: Test timeout of 30000ms exceeded.
  31 | 
  32 | 
  33 |   
  34 | })
```