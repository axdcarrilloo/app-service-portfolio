import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { LanguageService } from '../../../../core/services/language.service';

interface Project {
  icon:    string;
  nameEs:  string;
  nameEn:  string;
  descEs:  string;
  descEn:  string;
  tags:    string[];
  linkGithub: string;
  linkDemo:   string;
  featured?: boolean;
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  protected readonly lang = inject(LanguageService);

  protected readonly projects: Project[] = [
    {
      icon: '🏗️',
      nameEs: 'Cloud-Native Microservices Ecosystem',
      nameEn: 'Cloud-Native Microservices Ecosystem',
      descEs: 'Ecosistema escalable de microservicios multicapa con Java 21 y Quarkus, integración de Apache Kafka para eventos, Redis como caché y despliegue serverless en AWS.',
      descEn: 'Scalable multilayer microservices ecosystem with Java 21 and Quarkus, Apache Kafka for events, Redis as cache and serverless deployment on AWS.',
      tags: ['Java 21', 'Quarkus', 'Kafka', 'Redis', 'Docker', 'AWS Lambda', 'OpenShift'],
      linkGithub: 'https://github.com',
      linkDemo:   '#',
      featured: true,
    },
    {
      icon: '🎫',
      nameEs: 'Ticket de Quejas — Sistema Reactivo',
      nameEn: 'Ticket de Quejas — Reactive System',
      descEs: 'Sistema de gestión de quejas con microservicios reactivos, mensajería asíncrona con RabbitMQ, persistencia en MongoDB e interfaz Angular 13.',
      descEn: 'Complaint management system with reactive microservices, async messaging with RabbitMQ, MongoDB persistence and Angular 13 interface.',
      tags: ['Spring Boot', 'Spring WebFlux', 'RabbitMQ', 'MongoDB', 'Angular 13', 'Docker'],
      linkGithub: 'https://github.com',
      linkDemo:   '#',
    },
    {
      icon: '📡',
      nameEs: 'Masivian Clicks Masivos',
      nameEn: 'Masivian Mass Clicks',
      descEs: 'Aplicativo de envío masivo de comunicaciones con Java, Spring Boot, Node.js y Node-RED. Despliegue serverless en AWS con monitoreo CloudWatch.',
      descEn: 'Mass communication sending app with Java, Spring Boot, Node.js and Node-RED. Serverless deployment on AWS with CloudWatch monitoring.',
      tags: ['Java', 'Spring Boot', 'SQL Server', 'Node.js', 'Node-RED', 'AWS Lambda'],
      linkGithub: 'https://github.com',
      linkDemo:   '#',
    },
    {
      icon: '🏦',
      nameEs: 'OIPA — Plataforma Empresarial',
      nameEn: 'OIPA — Enterprise Platform',
      descEs: 'Desarrollo de módulos para la plataforma OIPA con Java, Spring Boot, servicios SOAP y frontend Angular 10 en Sofka Technologies.',
      descEn: 'Module development for the OIPA platform with Java, Spring Boot, SOAP services and Angular 10 frontend at Sofka Technologies.',
      tags: ['Java', 'Spring Boot', 'SOAP', 'XML', 'Angular 10', 'OracleDB', 'PostgreSQL'],
      linkGithub: 'https://github.com',
      linkDemo:   '#',
    },
    {
      icon: '🏥',
      nameEs: 'ZK ESE Admin — Software Hospitalario',
      nameEn: 'ZK ESE Admin — Hospital Software',
      descEs: 'Software administrativo hospitalario con Java, Spring Framework y MyBatis, con gestión de modelos de datos relacionales en PostgreSQL.',
      descEn: 'Hospital administrative software with Java, Spring Framework and MyBatis, with relational data model management in PostgreSQL.',
      tags: ['Java', 'Spring Framework', 'ZK Studio', 'MyBatis', 'PostgreSQL'],
      linkGithub: 'https://github.com',
      linkDemo:   '#',
    },
    {
      icon: '🤖',
      nameEs: 'AI-Assisted Dev Workflow',
      nameEn: 'AI-Assisted Dev Workflow',
      descEs: 'Integración de Kiro, Claude Code y Amazon Q para automatizar diseño de arquitectura, refactorización y creación de asistentes IA.',
      descEn: 'Integration of Kiro, Claude Code and Amazon Q to automate architecture design, refactoring and AI assistant creation.',
      tags: ['Kiro', 'Claude Code', 'Amazon Q', 'GitHub Copilot', 'IA Generativa'],
      linkGithub: 'https://github.com',
      linkDemo:   '#',
      featured: true,
    },
  ];
}
