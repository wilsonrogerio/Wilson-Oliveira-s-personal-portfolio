import { computed, Injectable, signal } from '@angular/core';

export interface Project {
  id: string;
  imgUrl: string;
  category: string;
  title: string;
  tecName: string[];
  descript: string;
  repoUrl: string;
  demoUrl?: string;
}

export interface MarqueeProject extends Project {
  trackKey: string;
}

@Injectable({
  providedIn: 'root',
})
export class ProjectsService {
  readonly projects = signal<Project[]>([
    {
      id: 'portfolio-ssr',
      imgUrl: '/portifolio.png',
      category: 'web',
      title: 'Portfólio Angular SSR',
      tecName: ['Angular', 'SCSS', 'TypeScript'],
      descript:
        'Aplicação web desenvolvida com Angular SSR, página de portfólio dinâmica aplicando conceitos modernos de arquitetura e performance.',
      demoUrl: 'https://portifolio-wilson-fullstack.vercel.app/inicio',
      repoUrl: 'https://github.com/wilsonrogerio',
    },
    {
      id: 'nest-api',
      imgUrl: '/nest-api.png',
      category: 'backend',
      title: 'API Backend NestJS',
      tecName: ['Node.js', 'NestJS', 'TypeScript'],
      descript:
        'API REST desenvolvida com NestJS, um framework Node.js TypeScript progressivo para construção de aplicações eficientes e escaláveis.',
      repoUrl: 'https://github.com/wilsonrogerio/API-REST-NESTJS',
    },
    {
      id: 'get-pet',
      imgUrl: '/get-pet.png',
      category: 'fullstack',
      title: 'Aplicação de Adoção de Pets',
      tecName: ['Angular', 'Node.js', 'MongoDB'],
      descript:
        'API REST desenvolvida com Node.js e Express integrada ao Angular para uma aplicação full stack MVC de adoção de pets.',
      repoUrl: 'https://github.com/wilsonrogerio/MVC-Angular-Node',
    },
    {
      id: 'social-dev',
      imgUrl: '/social-dev.png',
      category: 'fullstack',
      title: 'Rede Social para Devs',
      tecName: ['Angular', 'NestJS', 'SQLite'],
      descript:
        'Aplicação full stack desenvolvida com Angular no front-end e NestJS no back-end, seguindo a arquitetura MVC.',
      repoUrl: 'https://github.com/wilsonrogerio/Social-Dev',
    },
    {
      id: 'angular-tailwind',
      imgUrl: '/angular-tailwind.png',
      category: 'web',
      title: 'Página Registro de Lugares',
      tecName: ['Angular', 'Tailwind', 'TypeScript'],
      descript:
        'Projeto moderno de aplicação web desenvolvido com Angular 20 e Tailwind CSS focado em registro e visualização de lugares.',
      repoUrl: 'https://github.com/wilsonrogerio/Angular-Tailwind',
    },
    {
      id: 'reaction-time',
      imgUrl: '/reaction-time.png',
      category: 'web',
      title: 'Página de Teste de Reflexo',
      tecName: ['HTML', 'CSS', 'JavaScript'],
      descript:
        'Mini game interativo de teste de reflexo com medição de tempo de reação em milissegundos e média de resultados.',
      demoUrl: 'https://reaction-pro-time.vercel.app/',
      repoUrl: 'https://github.com/wilsonrogerio',
    },
  ]);

  /** Lista duplicada de forma computada para manter o loop contínuo do marquee sem cortes */
  readonly marqueeProjects = computed<MarqueeProject[]>(() => {
    const list = this.projects();
    return [...list, ...list].map((project, index) => ({
      ...project,
      trackKey: `${project.id}-${index}`,
    }));
  });
}
