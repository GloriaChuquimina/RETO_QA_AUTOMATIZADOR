#import pytest
import allure
#from playwright.sync_api import sync_playwright, expect

# ---------- FIXTURES (BeforeAll / AfterAll) ----------
"""
@pytest.fixture(scope="session")
def playwright_instance():
    with sync_playwright() as p:
        yield p


@pytest.fixture(scope="session")
def browser(playwright_instance):
    browser = playwright_instance.chromium.launch(headless=False)
    yield browser
    browser.close()


# ---------- FIXTURES (BeforeEach / AfterEach) ----------

@pytest.fixture
def context(browser):
    context = browser.new_context()
    yield context
    context.close()


@pytest.fixture
def page(context):
    page = context.new_page()
    page.goto("https://www.demoblaze.com/index.html")
    yield page
    page.close()
"""

# ---------- TEST ----------
@allure.feature("Registro")
@allure.story("Registro exitoso")
@allure.severity(allure.severity_level.CRITICAL)

def test_producto_registro(page: Page):
    page.goto("https://www.demoblaze.com/index.html")
    with allure.step("Seleccionar Producto para carrito de compras"):
        page.get_by_role("link", name="Laptops").click()
    with allure.step("Seleccionar"):
        page.get_by_role("link", name="MacBook air").click()
        page.once("dialog", lambda dialog: dialog.dismiss())
    with allure.step("Añadir a carrito de compra"):
        page.get_by_role("link", name="Add to cart").click()
        # Espera opcional para ver resultado
        page.wait_for_timeout(3000)
        page.get_by_role("link", name="Cart", exact=True).click()
    with allure.step("Captura final registro"):
        screenshot = page.screenshot()
        allure.attach(
            screenshot,
            name="Estado Final Registro Carrito",
            attachment_type=allure.attachment_type.PNG
        )
    