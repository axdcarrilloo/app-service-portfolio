import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { LanguageService } from '../../../../core/services/language.service';

interface ExperienceItem {
  company: string;
  roleEs: string;
  roleEn: string;
  period: string;
  descEs: string;
  descEn: string;
  achievements: string[];
  technologies: string[];
}

@Component({
  selector: 'app-experience',
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Experience {
  protected readonly lang = inject(LanguageService);

  protected readonly experiences: ExperienceItem[] = [
    {
      company: 'Freelance',
      roleEs: 'Desarrollador Fullstack Sr.',
      roleEn: 'Senior Fullstack Developer',
      period: 'Mayo 2025 — Presente',
      descEs: 'Diseño e implementación de un ecosistema escalable de microservicios multicapa, integrando herramientas de IA para acelerar la arquitectura y el desarrollo.',
      descEn: 'Design and implementation of a scalable multilayer microservices ecosystem, integrating AI tools to accelerate architecture and development.',
      achievements: [
        'Microservicios multicapa con Java 21 y Quarkus, optimizando tiempos de respuesta',
        'Integración de IA (Kiro, Amazon Q, Claude Code) para arquitectura y refactorización',
        'REST/SOAP síncronos + arquitectura de eventos con Apache Kafka y Redis como caché',
        'Despliegues serverless en AWS Lambda con Docker y GitLab CI/CD en OpenShift',
      ],
      technologies: ['Java 21', 'Quarkus', 'Apache Kafka', 'Redis', 'Angular', 'Docker', 'AWS Lambda', 'Claude Code'],
    },
    {
      company: 'XpertGroup',
      roleEs: 'Analista de Desarrollo',
      roleEn: 'Development Analyst',
      period: 'Mayo 2024 — Marzo 2025',
      descEs: 'Desarrollo evolutivo del software SGI, implementación del aplicativo Masivian y modernización del frontend Angular desde v6 hasta v16.',
      descEn: 'Evolutionary development of SGI software, implementation of Masivian app and Angular frontend modernization from v6 to v16.',
      achievements: [
        'Soporte y evolución del software SGI con Java, Spring WebFlux y MySQL',
        'Implementación de Masivian Clicks Masivos con Java, Spring Boot y SQL Server',
        'Integración de microservicios Node.js y Node-RED con despliegue serverless en AWS',
        'Migración Angular v6 → v16 y pruebas unitarias con JUnit 5, Mockito, Jest y Vitest',
      ],
      technologies: ['Java', 'Spring WebFlux', 'Spring Boot', 'Angular 16', 'MySQL', 'SQL Server', 'Node.js', 'AWS'],
    },
    {
      company: 'Freelance',
      roleEs: 'Desarrollador Java Freelance',
      roleEn: 'Freelance Java Developer',
      period: 'Diciembre 2023 — Mayo 2024',
      descEs: 'Construcción del Sistema Integral "Ticket de Quejas" con microservicios reactivos, mensajería asíncrona y frontend Angular.',
      descEn: 'Building the Ticket de Quejas system with reactive microservices, async messaging and Angular frontend.',
      achievements: [
        'Microservicios con Spring Boot y módulos reactivos en Spring WebFlux',
        'RabbitMQ para mensajería asíncrona y MongoDB para persistencia NoSQL',
        'Interfaz dinámica en Angular 13 integrada con APIs REST del backend',
        'Dockerización de servicios para consistencia entre entornos',
      ],
      technologies: ['Java', 'Spring Boot', 'Spring WebFlux', 'Angular 13', 'RabbitMQ', 'MongoDB', 'Docker', 'Git'],
    },
    {
      company: 'Sofka Technologies',
      roleEs: 'Desarrollador Consultor',
      roleEn: 'Consultant Developer',
      period: 'Marzo 2022 — Diciembre 2023',
      descEs: 'Desarrollo e integración de módulos para la plataforma empresarial OIPA con frontend Angular e interfaces conectadas a APIs backend.',
      descEn: 'Development and integration of modules for the OIPA enterprise platform with Angular frontend and UI connected to backend APIs.',
      achievements: [
        'Módulos para OIPA con Java, Spring Boot, XML y servicios web SOAP',
        'Interfaces en Angular 10 conectadas a APIs del backend',
        'Consultas avanzadas en OracleDB y PostgreSQL; estructuras en MongoDB',
        'Docker para AWS con soporte reactivo con JUnit y Mockito',
      ],
      technologies: ['Java', 'Spring Boot', 'Angular 10', 'SOAP', 'OracleDB', 'PostgreSQL', 'MongoDB', 'Docker', 'AWS'],
    },
    {
      company: 'Mas-Global Consulting',
      roleEs: 'Desarrollador de Software',
      roleEn: 'Software Developer',
      period: 'Octubre 2021 — Marzo 2022',
      descEs: 'Soluciones backend en Java y Spring Boot; frontend Angular con BEM y Diseño Atómico; soporte al aplicativo BambooHR.',
      descEn: 'Backend solutions in Java and Spring Boot; Angular frontend with BEM and Atomic Design; BambooHR app support.',
      achievements: [
        'Backend escalable en Java y Spring Boot en colaboración con el cliente',
        'Interfaz en Angular bajo metodología BEM y Diseño Atómico',
        'Gestión de bases de datos relacionales (PostgreSQL) y NoSQL',
        'Desarrollo evolutivo del aplicativo BambooHR',
      ],
      technologies: ['Java', 'Spring Boot', 'Angular', 'BEM', 'PostgreSQL', 'MongoDB', 'Git'],
    },
    {
      company: 'Zabud Technologies',
      roleEs: 'Desarrollador de Software',
      roleEn: 'Software Developer',
      period: 'Abril 2020 — Octubre 2021',
      descEs: 'Nuevos módulos para el software de facturación RIPS e integración del sistema ADAPTER OASIS.',
      descEn: 'New modules for RIPS billing software and integration of the ADAPTER OASIS system.',
      achievements: [
        'Módulos para RIPS con Java y Spring Boot mejorando la eficiencia',
        'Integración de ADAPTER OASIS optimizando consultas en OracleDB y MySQL',
        'Alta disponibilidad de datos transaccionales con metodologías ágiles',
      ],
      technologies: ['Java', 'Spring Boot', 'OracleDB', 'MySQL', 'Git'],
    },
    {
      company: 'ESE',
      roleEs: 'Desarrollador de Software',
      roleEn: 'Software Developer',
      period: 'Junio 2018 — Marzo 2020',
      descEs: 'Desarrollo y soporte del software hospitalario ZK ESE ADMIN y ESESALUD, participando en el SDLC completo.',
      descEn: 'Development and support of ZK ESE ADMIN and ESESALUD hospital software, participating in the full SDLC.',
      achievements: [
        'Módulos hospitalarios con Java, Spring Framework y MyBatis',
        'Mantenimiento de ESESALUD mejorando la experiencia de usuario',
        'Modelos de datos relacionales en PostgreSQL',
      ],
      technologies: ['Java', 'Spring Framework', 'ZK Studio', 'MyBatis', 'PostgreSQL'],
    },
  ];
}
