import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { LanguageService } from '../../../../core/services/language.service';

interface Service {
  icon: string;
  titleEs: string; titleEn: string;
  descEs:  string; descEn:  string;
  tags:    string[];
  color:   string;
}

@Component({
  selector: 'app-services',
  templateUrl: './services.html',
  styleUrl: './services.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Services {
  protected readonly lang = inject(LanguageService);

  protected readonly items: Service[] = [
    {
      icon: '⚙️',
      titleEs: 'Microservicios & Backend',
      titleEn: 'Microservices & Backend',
      descEs:  'Diseño e implementación de ecosistemas de microservicios multicapa con Java 21 y Quarkus, optimizando rendimiento y escalabilidad.',
      descEn:  'Design and implementation of multilayer microservices ecosystems with Java 21 and Quarkus, optimizing performance and scalability.',
      tags:    ['Java 21', 'Quarkus', 'Spring Boot', 'WebFlux', 'REST', 'SOAP'],
      color:   'orange',
    },
    {
      icon: '🎨',
      titleEs: 'Ingeniería Frontend',
      titleEn: 'Frontend Engineering',
      descEs:  'Construcción de aplicaciones web modernas en Angular con componentes de alta fidelidad, diseño atómico y metodología BEM.',
      descEn:  'Building modern web applications in Angular with high-fidelity components, atomic design and BEM methodology.',
      tags:    ['Angular v18+', 'TypeScript', 'SCSS/BEM', 'RxJS', 'Signals'],
      color:   'blue',
    },
    {
      icon: '☁️',
      titleEs: 'Cloud & Serverless',
      titleEn: 'Cloud & Serverless',
      descEs:  'Despliegues serverless con Node.js y AWS Lambda, orquestando infraestructura en OpenShift y Docker mediante GitLab CI/CD.',
      descEn:  'Serverless deployments with Node.js and AWS Lambda, orchestrating infrastructure on OpenShift and Docker via GitLab CI/CD.',
      tags:    ['AWS Lambda', 'Docker', 'OpenShift', 'GitLab CI/CD', 'Node.js'],
      color:   'cyan',
    },
    {
      icon: '🤖',
      titleEs: 'Automatización con IA',
      titleEn: 'AI Automation',
      descEs:  'Creación de asistentes y agentes de IA con Claude Code y Kiro para acelerar arquitectura, refactorización y ciclos de desarrollo.',
      descEn:  'Building AI assistants and agents with Claude Code and Kiro to accelerate architecture, refactoring and development cycles.',
      tags:    ['Claude Code', 'Kiro', 'Amazon Q', 'GitHub Copilot', 'IA Generativa'],
      color:   'purple',
    },
    {
      icon: '🔗',
      titleEs: 'Arquitectura de Eventos',
      titleEn: 'Event-Driven Architecture',
      descEs:  'Implementación de arquitecturas orientadas a eventos con Apache Kafka y RabbitMQ, garantizando escalabilidad del procesamiento.',
      descEn:  'Event-driven architecture implementation with Apache Kafka and RabbitMQ, ensuring processing scalability.',
      tags:    ['Apache Kafka', 'RabbitMQ', 'Redis', 'MongoDB', 'PostgreSQL'],
      color:   'yellow',
    },
    {
      icon: '🛡️',
      titleEs: 'Calidad & Testing',
      titleEn: 'Quality & Testing',
      descEs:  'Aseguramiento de calidad mediante pruebas unitarias y mocks, aplicando SOLID, Clean Code y análisis con SonarQube.',
      descEn:  'Quality assurance through unit tests and mocks, applying SOLID, Clean Code and analysis with SonarQube.',
      tags:    ['JUnit 5', 'Mockito', 'Jest', 'Vitest', 'SonarQube', 'SOLID'],
      color:   'green',
    },
  ];
}
