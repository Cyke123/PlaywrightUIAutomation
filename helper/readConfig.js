import dotenv from 'dotenv'

dotenv.config({path:'./.env'})

export const configData = {
    eCommerceApp_BaseURL: process.env.ECOMMERCE_APP_BASE_URL,
    screenshotsPath: process.env.ECOMMERCE_APP_SCREENSHOTS_PATH,
    fullPageScreenshotReqd: process.env.FULL_SCREENSHOTS_REQD
}