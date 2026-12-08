# 1 - Introduction to DevOps

## DevOps tools
- **Git**: source code management
- **Docker**: package management
- **Terraform, Ansible**: infrastructure as code
- **Jenkins / GitLab**: Continuous Integration / Delivery
- **Kubernetes**: container orchestration
- **AWS, Azure, GCP**: cloud (serverless applications)
- **Prometheus**: continuous monitoring

## Core of DevOps
The **CI/CD pipeline** for an automated release process:

**Commit code → Test → Build → Push → Deploy**

## Roles and responsibilities
1. **DEVELOPMENT** (programming languages, test frameworks, databases, version control)
    1. Developers code the application (people who write code for new features or fix issues in an application)
    2. Developers and QAs test new features (making sure the application works in regression). Operations or IT Operations release the application on production
2. **OPERATIONS** (OS, mostly Linux, command line, scripting, monitoring tools)

## Software Development Lifecycle (SDLC)
1. Planning
2. Analysis
3. Design
4. Implementation
5. Testing and Integration
6. Maintenance

## Traditional: Development vs Operations
1. Operations is responsible for releasing the application
2. Deployment requires configuration (e.g. environment variables, a folder on the server, a database with a certain configuration)
3. The development team documents for the operations team how to deploy the application
4. The operations team tries to prepare the application for release, but this usually doesn't work, maybe because the instructions are wrong or not clear enough

## The traditional way was ineffective → Solution: DevOps culture
1. DevOps was just a way of working between devs and ops
2. A common language to communicate
3. DevOps became its own role and job

## DevOps tasks and responsibilities
DevOps is a role between the developer and operations.
1. Needs some know-how from the dev and ops teams
2. DevOps has its own technical skills and know-how (e.g. building CI/CD pipelines is knowledge strongly related to DevOps)

## Agile methodologies
1. **Waterfall** (ineffective process): Requirements (plan everything beforehand) → Development (code the complete app) → Testing (test after everything has been developed) → Operations
2. **Agile** (Scrum and Kanban): the more popular and effective methodology. It is the heart of CI/CD because every feature is developed, tested and released in isolation, so feedback is faster.

## CI/CD
1. **Continuous Integration**: Plan → Code → Build
2. → **Test**
3. **Continuous Delivery**: Release → Deploy → Operations
