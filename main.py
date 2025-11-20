#!/usr/bin/env python3

import air
import uvicorn

app = air.Air()

# Serve static files
app.mount("/static", air.StaticFiles(directory="static"), name="static")


# Route handlers

# Home page route - Serves the main landing page of the consulting website
@app.get("/")
@app.page
def home(request: air.Request):
    """Home page route"""
    return air.JinjaRenderer(directory="templates")(
        request, name="consulting/home.html", title="Home - Consulting"
    )


# Consulting page route - Serves the main consulting services page with hero section
@app.page
def consulting(request: air.Request):
    """Main consulting page route"""
    return air.JinjaRenderer(directory="templates")(
        request, name="consulting/consulting.html", title="Consulting - Technology, Support, Growth"
    )


# About Us page route - Serves the company information and team details
@app.page
def about_us(request: air.Request):
    """About Us page route"""
    return air.JinjaRenderer(directory="templates")(
        request, name="consulting/about.html", title="About Us - Consulting"
    )


# Reviews page route - Serves customer testimonials and ratings
@app.page
def reviews(request: air.Request):
    """Reviews page route"""
    return air.JinjaRenderer(directory="templates")(
        request, name="consulting/reviews.html", title="Reviews - Consulting"
    )


# Blog page route - Serves the company blog with latest articles and news
@app.page
def blog(request: air.Request):
    """Blog page route"""
    return air.JinjaRenderer(directory="templates")(
        request, name="consulting/blog.html", title="Blog - Consulting"
    )


# Contacts page route - Serves the contact form and company contact information
@app.page
def contacts(request: air.Request):
    """Contacts page route"""
    return air.JinjaRenderer(directory="templates")(
        request, name="consulting/contacts.html", title="Contact Us - Consulting"
    )


if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8001, reload=True)