# CodeHub - Ariel Marcelo's Developer Portfolio

<p align="center">
  <img src="https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white" alt="Angular">
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Sass-CC6699?style=for-the-badge&logo=sass&logoColor=white" alt="Sass">
  <img src="https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white" alt="GitHub Pages">
</p>

This repository hosts **CodeHub**, a personal developer portfolio meticulously crafted by Ariel Marcelo. It serves as a dynamic showcase of my technical skills, professional experience, and impactful projects, designed to provide a comprehensive overview of my capabilities to potential employers and collaborators.

## ✨ Live Demo

Explore the live application: [https://ariel-marcelo.github.io/CodeHub/](https://ariel-marcelo.github.io/CodeHub/)

## 🚀 Features

*   **About Me:** A detailed introduction highlighting my passion for full-stack development and expertise in modern web technologies.
*   **Skills Showcase:** A comprehensive list of my technical proficiencies, including frontend, backend, database, mobile, cloud, and DevOps tools.
*   **Project Portfolio:** A dedicated section featuring significant projects, complete with descriptions, technologies used, links to source code, and live demos.
*   **Professional Experience:** A chronological timeline of my work history, detailing roles, companies, periods, and key achievements.
*   **Responsive Design:** Optimized for a seamless viewing experience across various devices.
*   **Intuitive Navigation:** Easy-to-use sidebar navigation for quick access to different sections.

## 🛠 Technologies Used

**Frontend:**
*   Angular (v17)
*   TypeScript
*   Sass
*   Vue.js (mentioned in projects/experience)
*   React (mentioned in projects/experience)
*   React Native (mentioned in projects/experience)

**Backend (conceptual/experience):**
*   .NET Core
*   Spring Boot
*   C#
*   Java

**Database (conceptual/experience):**
*   SQL Server
*   PostgreSQL
*   Store Procedures

**Cloud & DevOps:**
*   Azure (Azure Functions, Static Web Apps, Active Directory, Service Bus)
*   Docker
*   GitHub Actions
*   Azure DevOps
*   GitLab
*   CI/CD Principles

## 💻 Local Development

To get a local copy up and running, follow these simple steps.

### Prerequisites

Make sure you have `Node.js` and `Angular CLI` installed.

*   npm
    ```bash
    npm install npm@latest -g
    ```
*   Angular CLI
    ```bash
    npm install -g @angular/cli
    ```

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/Ariel-Marcelo/CodeHub.git
    ```
2.  Navigate to the project directory:
    ```bash
    cd CodeHub/code-hub
    ```
3.  Install NPM dependencies:
    ```bash
    npm install
    ```

### Running the Application

To run the application locally in development mode:

```bash
ng serve
```

Open your browser and navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

### Building for Production

To build the project for production:

```bash
ng build
```

The build artifacts will be stored in the `dist/` directory.

## 📝 Content Management

Portfolio content (profile, bio, skills, projects, and experience) is maintained in [`PORTFOLIO.md`](./PORTFOLIO.md) at the repository root, with automatic fallback to `README.md` if `PORTFOLIO.md` is not present. Before `npm start`, `npm run build`, `npm run watch`, or `npm test`, `npm run generate:data` automatically compiles the Markdown file into `code-hub/src/app/shared/generated/portfolio.json`.

## ☁️ Deployment

This application is deployed on GitHub Pages via GitHub Actions, automatically building and publishing updates on every push to `master`.

## 🤝 Connect with Me

*   **GitHub:** [https://github.com/Ariel-Marcelo](https://github.com/Ariel-Marcelo)
*   **LinkedIn:** [https://www.linkedin.com/in/ariel-marcelo-pillajo-pijal-822092219/](https://www.linkedin.com/in/ariel-marcelo-pillajo-pijal-822092219/)

---
<p align="center">Made with ❤️ by Ariel Marcelo</p>
