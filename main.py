#!/usr/bin/env python3

import air
import uvicorn

app = air.Air()

# Serve static files
app.mount("/static", air.StaticFiles(directory="static"), name="static")


# Route handlers
@app.get("/")
def root(request: air.Request):
    """Redirect root path to home page"""
    return air.RedirectResponse(url="/home")


@app.get("/consulting")
def consulting_redirect(request: air.Request):
    """Redirect /consulting to the consulting page"""
    return air.RedirectResponse(url="/consulting-page")


@app.page
def home(request: air.Request):
    """Home page route"""
    return air.JinjaRenderer(directory="templates")(
        request,
        name="landingpages/pricing/pricing.html",
        title="Auto-Stats - AI Driven stats",
    )


@app.page
def about(request: air.Request):
    """About page route"""
    return air.JinjaRenderer(directory="templates")(
        request, name="about/about_page.html", title="About Us - PremiumShop"
    )


@app.page
def contact(request: air.Request):
    """Contact page route"""
    return air.JinjaRenderer(directory="templates")(
        request, name="contact/contact_page.html", title="Contact Us - PremiumShop"
    )


@app.page
def consulting_page(request: air.Request):
    """Consulting page route"""
    return air.JinjaRenderer(directory="templates")(
        request, name="consulting/consulting.html", title="Consulting - Technology, Support, Growth"
    )


if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)