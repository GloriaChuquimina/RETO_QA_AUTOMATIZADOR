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
@allure.feature("Eliminacion de producto")
@allure.story("Eliminación")
@allure.severity(allure.severity_level.CRITICAL)

def test_producto_eliminacion(page: Page):
    page.goto("https://www.demoblaze.com/index.html")
    with allure.step("Seleccionar Item"):
        page.get_by_role("link", name="Laptops").click()
        page.get_by_role("link", name="Laptops").click()
    with allure.step("Agregar al carrito de compra"):
        page.get_by_role("link", name="MacBook air").click()
        page.once("dialog", lambda dialog: dialog.dismiss())
        page.get_by_role("link", name="Add to cart").click()
    with allure.step("Ingresar al carrito de compra"):
        page.get_by_role("link", name="Cart", exact=True).click()
    with allure.step("Eliminar Item"):
        page.get_by_role("link", name="Delete").click()
        # Espera opcional para ver resultado
        page.wait_for_timeout(3000)
        page.get_by_role("link", name="Cart", exact=True).click()
    with allure.step("Captura final eliminacion"):
        screenshot = page.screenshot()
        allure.attach(
            screenshot,
            name="Estado Final Eliminacion de carrito",
            attachment_type=allure.attachment_type.PNG
        )
    