import sys
from playwright.sync_api import sync_playwright

src, out, width, height = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(
        executable_path='/usr/bin/google-chrome',
        args=['--no-sandbox', '--disable-dev-shm-usage']
    )
    page = browser.new_page(viewport={'width': width, 'height': height}, device_scale_factor=1)
    page.goto('file://' + src)
    page.evaluate('document.fonts.ready')
    page.wait_for_timeout(400)
    page.screenshot(path=out)
    browser.close()
