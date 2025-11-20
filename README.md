# Consulting Website with Air Framework

A modern consulting website built with the Air web framework, featuring Jinja2 templating and TailwindCSS styling.

## Features

- Responsive design with mobile-friendly navigation
- Jinja2 templating with template inheritance
- TailwindCSS for modern styling
- Air Tags integration for dynamic content
- FastAPI-powered backend

## Prerequisites

- Python 3.8+
- [uv](https://github.com/astral-sh/uv) - Python package manager
- Node.js and npm (for TailwindCSS)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd <project-directory>
   ```

2. Create a virtual environment and install dependencies using uv:
   ```bash
   uv venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   uv init
   uv add air
   uv add "fastapi[standard]"
   ```

3. Install Node.js dependencies for TailwindCSS:
   ```bash
   npm install
   ```

## Development Setup

### Running the Application

1. Activate the virtual environment:
   ```bash
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   ```

2. Run the development server using FastAPI:
   ```bash
   fastapi dev main.py
   ```

3. Open your browser and navigate to `http://127.0.0.1:8000`

### Building TailwindCSS

To build the TailwindCSS stylesheets:

1. One-time build:
   ```bash
   npx tailwindcss -i ./static/css/input.css -o ./static/css/output.css
   ```

2. Watch mode for development:
   ```bash
   npx tailwindcss -i ./static/css/input.css -o ./static/css/output.css --watch
   ```

## Project Structure

```
.
├── main.py                 # Application entry point
├── templates/              # Jinja2 templates
│   └── consulting/         # Consulting website templates
│       ├── base.html       # Base template with navigation
│       ├── home.html       # Home page template
│       ├── consulting.html # Consulting page template
│       ├── about.html      # About page template
│       ├── reviews.html    # Reviews page template
│       ├── blog.html       # Blog page template
│       ├── contacts.html   # Contacts page template
│       ├── navigation.html # Navigation component
│       └── hero-section.html # Hero section component
├── static/                 # Static assets
│   ├── css/                # CSS files
│   │   ├── input.css       # TailwindCSS input file
│   │   └── output.css      # Generated TailwindCSS output
│   └── consulting/         # Consulting website assets
├── tailwind.config.js      # TailwindCSS configuration
├── package.json           # Node.js dependencies
└── pyproject.toml         # Python project configuration
```

## Key Components

### Template Inheritance

The project uses Jinja2 template inheritance to maintain consistency across pages:

- `templates/consulting/base.html` - Base template containing common elements
- All other templates extend the base template
- Navigation is included once in the base template to avoid duplication

### Routing

Routes are defined in `main.py` using Air's routing decorators:

- `/` - Home page
- `/consulting` - Consulting services page
- `/about-us` - About us page
- `/reviews` - Customer reviews page
- `/blog` - Blog page
- `/contacts` - Contact page

## Development Workflow

1. Make changes to templates in the `templates/` directory
2. Update styles in `static/css/input.css` if needed
3. Run `npx tailwindcss -i ./static/css/input.css -o ./static/css/output.css --watch` to rebuild CSS
4. Run `fastapi dev main.py` to start the development server
5. View changes at `http://127.0.0.1:8000`

## Deployment

For production deployment, use:

```bash
fastapi run main.py
```

Ensure that the `static/css/output.css` file is built before deployment.