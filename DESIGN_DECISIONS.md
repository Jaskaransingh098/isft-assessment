# Note on Platform Choice & Design Decisions

## 1. Platform Choice & Technology Stack

### 1.1 Next.js, React & TypeScript

The platform is built using **Next.js with the App Router** alongside **React and TypeScript**. This stack was selected to provide strong performance, scalability, maintainability and SEO capabilities.

**Static Site Generation (SSG)**
Static pages are pre-rendered at build time which enables fast page delivery with low server response times. This also improves availability and supports strong Core Web Vitals performance.

**Type-Safe Domain Modeling**
TypeScript provides structured and consistent data models across academic tracks, six-module syllabi, faculty credentials and admissions forms. This reduces the likelihood of data inconsistencies and runtime errors.

**Native SEO Architecture**
Next.js provides a structured approach to metadata management including page metadata, Open Graph previews and canonical URLs. This supports institutional discoverability and improves how pages appear across search engines and social platforms.

### 1.2 Tailwind CSS & Semantic Design Tokens

**Tailwind CSS** is used for the styling system with custom semantic design tokens to maintain consistency across the platform.

The primary visual palette consists of:

* Navy: `#090E17`
* Cream: `#FAF9F6`
* Teal: `#0D9488`
* Cyan: `#0284C7`

The typography system uses three complementary typefaces:

* **Newsreader:** Serif typography used to communicate academic prestige and institutional character.
* **Inter:** Primary body typeface selected for readability and interface clarity.
* **IBM Plex Mono:** Used for quantitative and technical information where a precise financial or analytical aesthetic is appropriate.

### 1.3 GitHub & Vercel Integration

The project uses a Git-based deployment workflow through **GitHub and Vercel**.

Every push to the repository can automatically trigger:

* Production or preview builds
* Deployment checks
* Automated deployment
* Global CDN delivery
* Preview environments for development and review

This creates a streamlined CI/CD workflow while reducing manual deployment overhead.

## 2. Core Design & Architectural Decisions

### 2.1 Institute-First Identity

The platform intentionally moves away from the visual language of consumer trading terminals.

Instead of relying on flashing stock tickers, order book widgets and excessive market-data elements, the interface establishes an **institutional and practitioner-first identity**.

The Hero section is therefore centered around the institute's educational mission and career outcomes.

The primary positioning statement is:

**"Where Finance Professionals Are Made"**

This is reinforced through supporting proof points including:

* 94% completion rate
* 3 specialized tracks
* 1-on-1 mentorship
* Institutional and practitioner-focused visual language

The objective is to communicate credibility and professional development rather than simulate a trading terminal.

### 2.2 Zero-Shift Single-Line Headline Animation

The Hero section uses an inline typewriter animation that cycles through multiple action-oriented statements:

* **Are Made.**
* **Master Risk.**
* **Build Edge.**
* **Trade Live.**
* **Scale Desks.**

The animation is designed to remain on a single line using `whitespace-nowrap`.

This prevents the headline from changing its vertical dimensions during animation and eliminates unnecessary layout shifts. The result is a more stable and polished Hero experience.

### 2.3 Bento Grid Curriculum Architecture

Academic tracks are organized using a modular **Bento Grid** structure.

Each curriculum card presents key information in a compact and visually scannable format including:

* Core competencies
* Program duration
* Prerequisites
* Six-module curriculum roadmap
* Track-specific information

This approach allows users to compare academic pathways quickly while maintaining a structured information hierarchy.

### 2.4 Tri-Pillar Credibility Framework

The platform's credibility system is structured around three core pillars:

#### 1. Practitioner Faculty

The faculty positioning emphasizes experienced practitioners with Tier-1 financial institution backgrounds including:

* Ex-Goldman Sachs
* Ex-Citadel
* Ex-Barclays
* Ex-Point72

The purpose is to establish that the curriculum is informed by real-world financial market experience.

#### 2. Lab Infrastructure

The platform highlights practical technical infrastructure rather than relying solely on theoretical education.

Examples include:

* L2/L3 tick replay
* SABR volatility engines
* Python Polars pipelines
* VectorBT quantitative research pipelines

This communicates that students are exposed to tools and workflows relevant to professional financial environments.

#### 3. Verified Outcomes

The platform uses measurable outcomes and alumni examples to reinforce credibility.

Key metrics include:

* 87% six-month transition rate
* $145k average base salary
* Alumni case studies

These metrics are intended to demonstrate tangible career outcomes rather than relying solely on qualitative claims.

## 3. Deployment Flow

The deployment architecture follows a simple Git-driven workflow.

### Step 1: GitHub

**GitHub** acts as the central repository for the project and serves as the single source of truth for the version-controlled codebase.

### Step 2: Vercel

**Vercel** is connected directly to the GitHub repository.

When new changes are pushed to the `main` branch Vercel automatically handles:

* Build execution
* Deployment
* Edge caching
* Production delivery
* Preview environments for new changes

This workflow provides a fast and reliable path from code changes to production while keeping deployments consistent and minimizing manual intervention.

## 4. Overall Design Objective

The overall platform direction is to combine **institutional credibility, academic clarity and modern financial technology aesthetics**.

The technology stack is optimized for performance and maintainability while the design system focuses on presenting the institute as a serious professional education platform rather than a consumer-facing trading product.

The resulting architecture provides a foundation that can scale across additional academic programs, faculty profiles, curriculum content and admissions workflows without requiring major structural changes.
