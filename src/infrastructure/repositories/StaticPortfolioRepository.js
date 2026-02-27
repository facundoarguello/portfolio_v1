import { PortfolioRepository } from '../../domain/repositories/PortfolioRepository.js';
import { Profile } from '../../domain/models/Profile.js';

export class StaticPortfolioRepository extends PortfolioRepository {
  getProfile() {
    return new Profile({
      about: {
        es: 'Soy un programador generalista con fuerte foco en backend y arquitectura. Me caracterizan la curiosidad, la persistencia y la capacidad de destrabar problemas complejos. Trabajo con Go, Python, SQL, Docker y AWS, buscando combinar velocidad, calidad y observabilidad en producción.',
        en: 'I am a generalist software developer focused on backend and architecture. I am driven by curiosity, persistence, and the ability to unblock complex problems. I work with Go, Python, SQL, Docker and AWS, always balancing speed, quality and production observability.'
      },
      timeline: [
        { year: '2015-2017', kind: 'education', title: { es: 'Tecnicatura en software', en: 'Software Technician Degree' }, description: { es: 'Instituto Técnico Superior Córdoba: base sólida en desarrollo de software.', en: 'Instituto Técnico Superior Córdoba: strong software development foundations.' } },
        { year: '2018', kind: 'education', title: { es: 'Inicio universitario', en: 'University start' }, description: { es: 'Comienzo formación en Ciencias de la Computación (UNC/FaMAF).', en: 'Started Computer Science studies (UNC/FaMAF).' } },
        { year: '2020', kind: 'work', title: { es: 'Megevand Soft', en: 'Megevand Soft' }, description: { es: 'Primer rol profesional: desarrollo para industria (VB6 + SQL Server).', en: 'First professional role: industry software development (VB6 + SQL Server).' } },
        { year: '2021', kind: 'work', title: { es: 'Flexxus', en: 'Flexxus' }, description: { es: 'Desarrollo ERP para pymes con Object Pascal/Delphi y Firebird.', en: 'ERP development for SMEs using Object Pascal/Delphi and Firebird.' } },
        { year: '2022-2024', kind: 'work', title: { es: 'Liricus', en: 'Liricus' }, description: { es: 'Backend con Python en AWS, APIs multiservicio en Node.js y colaboración con React.', en: 'Python backend on AWS, multi-service APIs with Node.js and React collaboration.' } },
        { year: '2024', kind: 'education', title: { es: 'Diplomatura DevOps', en: 'DevOps Diploma' }, description: { es: 'Mundos E: prácticas cloud, automatización y cultura DevOps.', en: 'Mundos E: cloud practices, automation and DevOps culture.' } },
        { year: '2024-2025', kind: 'work', title: { es: 'Rosario Software', en: 'Rosario Software' }, description: { es: 'Desarrollador backend orientado a servicios productivos.', en: 'Backend developer focused on production services.' } },
        { year: '2025-Now', kind: 'work', title: { es: 'Mercado Libre', en: 'Mercado Libre' }, description: { es: 'Software Engineer SSR con Go, Fury, Grafana y Datadog.', en: 'SSR Software Engineer working with Go, Fury, Grafana and Datadog.' } }
      ],
      highlights: [
        { label: { es: 'Experiencia profesional', en: 'Professional experience' }, value: { es: '+4 años', en: '+4 years' } },
        { label: { es: 'Foco principal', en: 'Main focus' }, value: { es: 'Backend & Arquitectura', en: 'Backend & Architecture' } },
        { label: { es: 'Stack fuerte', en: 'Core stack' }, value: { es: 'Go · Python · SQL · AWS', en: 'Go · Python · SQL · AWS' } }
      ],
      recruiter: [
        {
          title: { es: 'Perfil backend orientado a negocio', en: 'Business-oriented backend profile' },
          description: {
            es: 'Diseño y construcción de servicios confiables, mantenibles y observables para entornos productivos.',
            en: 'Design and build reliable, maintainable and observable services for production environments.'
          }
        },
        {
          title: { es: 'Stack productivo moderno', en: 'Modern production stack' },
          description: {
            es: 'Experiencia hands-on en Go, Python, SQL, Docker, Kubernetes, AWS, CI/CD y observabilidad.',
            en: 'Hands-on experience with Go, Python, SQL, Docker, Kubernetes, AWS, CI/CD and observability.'
          }
        },
        {
          title: { es: 'Entrega y ownership', en: 'Delivery and ownership' },
          description: {
            es: 'Participación end-to-end: diseño técnico, implementación, monitoreo y mejora continua.',
            en: 'End-to-end contribution: technical design, implementation, monitoring and continuous improvement.'
          }
        }
      ],
      tools: [
        { name: 'Go', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg' },
        { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
        { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
        { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
        { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
        { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
        { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
        { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
        { name: 'Kubernetes', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
        { name: { es: 'Arquitectura Hexagonal', en: 'Hexagonal Architecture' }, emoji: '⬢' },
        { name: 'Fury (Mercado Libre)', icon: './src/ui/assets/fury.svg' },
        { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
        { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
        { name: 'Cursor', icon: './src/ui/assets/cursor.svg' },
        { name: 'Claude Code', icon: './src/ui/assets/claude-code.svg' },
        { name: 'OpenClaw', emoji: '🦞' },
        { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
        { name: 'GitHub Actions', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg' },
        { name: 'Bitbucket Pipelines', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bitbucket/bitbucket-original.svg' },
        { name: 'Jenkins', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg' },
        { name: 'Jira', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg' },
        { name: 'Opsgenie', icon: './src/ui/assets/opsgenie.svg' },
        { name: 'Jira Service Management', icon: './src/ui/assets/jsm.svg' },
        {
          name: 'AWS',
          icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',
          details: {
            es: 'Lambda, S3, API Gateway, RDS, EDS, SQS, SNS, AWS IoT, EC2 y CloudWatch',
            en: 'Lambda, S3, API Gateway, RDS, EDS, SQS, SNS, AWS IoT, EC2 and CloudWatch'
          }
        },
        { name: 'Grafana', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/grafana/grafana-original.svg' },
        { name: 'Datadog', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/datadog/datadog-original.svg' }
      ],
      experiences: [
        { company: 'Mercado Libre', role: { es: 'Software Engineer SSR', en: 'SSR Software Engineer' }, period: 'Jun 2025 - Present', details: { es: 'Desarrollo backend con Go y herramientas internas como Fury. Observabilidad con Grafana y Datadog.', en: 'Backend development with Go and internal tools such as Fury. Observability with Grafana and Datadog.' } },
        { company: 'Rosario Software', role: { es: 'Desarrollador Back End', en: 'Backend Developer' }, period: 'Jun 2024 - Jun 2025', details: { es: 'Desarrollo de servicios backend y mantenimiento de soluciones productivas.', en: 'Backend services development and maintenance of production solutions.' } },
        { company: 'Liricus', role: { es: 'Back End Developer', en: 'Back End Developer' }, period: 'Mar 2022 - Jul 2024', details: { es: 'Backend de proyecto de deportes en Python + AWS, APIs Node.js y colaboración frontend en React.', en: 'Sports project backend in Python + AWS, Node.js APIs and frontend collaboration in React.' } },
        { company: 'Flexxus', role: { es: 'Developer', en: 'Developer' }, period: 'Jul 2021 - Apr 2022', details: { es: 'ERP para pymes con Object Pascal (Delphi) y base de datos Firebird.', en: 'ERP for SMEs with Object Pascal (Delphi) and Firebird database.' } },
        { company: 'Megevand Soft', role: { es: 'Programador de Software', en: 'Software Developer' }, period: 'Dec 2020 - Jun 2021', details: { es: 'Desarrollo de solución para fábricas de aluminio en VB6 + SQL Server.', en: 'Development of a solution for aluminum factories using VB6 + SQL Server.' } }
      ],
      contact: {
        email: 'facundo.cesar.arguello@gmail.com',
        phone: '+54 9 351 221 5828',
        linkedin: 'https://www.linkedin.com/in/facundo-arg%C3%BCello-dev/',
        github: 'https://github.com/facundoarguello'
      }
    });
  }
}
