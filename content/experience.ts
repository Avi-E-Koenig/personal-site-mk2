/**
 * Experience strip: one line per role, newest first (prototype, Sheet 05).
 * The current/most recent employer stays anonymous, like the case studies.
 */

export interface Role {
  period: string
  title: string
  organization: string
  summary: string
}

export const experience: Role[] = [
  {
    period: '2025 – Sep 2026',
    title: 'Full-Stack Engineer & Technical Lead',
    organization: 'Metal-cladding and CNC manufacturer',
    summary:
      'Business-critical systems, Priority ERP, factory operations, optimization, OCR, AI, infrastructure and technical leadership.',
  },
  {
    period: '2023 – 2024',
    title: 'Backend Infrastructure Developer',
    organization: 'FLARE',
    summary:
      'NestJS and GraphQL; direct NetSuite APIs; financial audit workflows for pre-IPO readiness, with Deloitte representatives.',
  },
  {
    period: '2021 – 2022',
    title: 'Backend / Integrations Developer',
    organization: 'Tictuk',
    summary:
      'Maintained Node.js and TypeScript services for sync, validation and data transfer, on MongoDB, Elasticsearch, Kafka and RabbitMQ.',
  },
  {
    period: '2020 – 2021',
    title: 'Full-Stack Tech Lead',
    organization: 'Partner Telecom',
    summary: 'Modernization and developer enablement.',
  },
  {
    period: '2017 – 2020',
    title: 'Full-Stack Developer',
    organization: 'Eden Internet Systems',
    summary: 'ERP dispatch and quoting workflows; legacy modernization.',
  },
]
