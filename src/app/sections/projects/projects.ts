import { ChangeDetectionStrategy, Component, viewChild } from '@angular/core';
import { personal } from '../../core/data/personal.data';
import { aiWorkflows, featuredProjects } from '../../core/data/projects.data';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { ProjectItem } from '../../core/models/project.model';
import { LocalizedPipe } from '../../core/pipes/localized.pipe';
import { TranslatePipe } from '../../core/pipes/translate.pipe';
import { ProjectDetail } from '../../shared/ui/project-detail/project-detail';

@Component({
  selector: 'section[appProjects]',
  imports: [LocalizedPipe, TranslatePipe, ProjectDetail, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div appReveal class="ledger-heading">
      <h2 id="projects-title">{{ 'nav.projects' | t }}</h2>
      <a class="text-link" [href]="github">GitHub <span aria-hidden="true">↗</span></a>
    </div>
    @for (project of items; track project.id) {
      <article appReveal class="ledger-entry project-entry" [id]="project.id">
        <div>
          <h3>{{ project.name }}</h3>
          <p class="entry-meta meta-label">
            @if (project.context) {
              <span>{{ project.context | loc }} ·</span>
            }
            <span>
              {{ 'projects.category.' + project.category | t }}
              @if (project.year) {
                · {{ project.year }}
              }
            </span>
          </p>
          <p class="entry-context">{{ project.tagline | loc }}</p>
        </div>
        <div>
          <p class="entry-description">
            {{ project.summary | loc }} {{ project.contribution | loc }}
          </p>
          @if (project.status) {
            <p class="project-status">{{ project.status | loc }}</p>
          }
          <div class="entry-links flex flex-wrap items-center gap-x-4">
            @if (!project.sourcePrivate && project.links?.github; as url) {
              <a
                class="text-link"
                [href]="url"
                [attr.aria-label]="project.name + ' · ' + ('projects.cta.code' | t)"
              >
                {{ 'projects.cta.code' | t }} <span aria-hidden="true">↗</span>
              </a>
            }
            @if (project.links?.demo; as url) {
              <a
                class="text-link"
                [href]="url"
                [attr.aria-label]="project.name + ' · ' + ('projects.cta.demo' | t)"
              >
                {{ 'projects.cta.demo' | t }} <span aria-hidden="true">↗</span>
              </a>
            }
            @if (project.links?.article; as url) {
              <a
                class="text-link"
                [href]="url"
                [attr.aria-label]="project.name + ' · ' + ('projects.cta.article' | t)"
              >
                {{ 'projects.cta.article' | t }} <span aria-hidden="true">↗</span>
              </a>
            }
            @if (project.gallery?.[0]; as screenshot) {
              <a
                class="text-link"
                [href]="screenshot.src"
                [attr.aria-label]="project.name + ' · ' + ('projects.cta.gallery' | t)"
              >
                {{ 'projects.cta.gallery' | t }} <span aria-hidden="true">↗</span>
              </a>
            }
            <button
              #opener
              type="button"
              class="text-link project-opener"
              aria-haspopup="dialog"
              [attr.aria-label]="project.name + ' · ' + ('projects.cta.details' | t)"
              (click)="openProject(project, opener)"
            >
              {{ 'projects.cta.details' | t }}
            </button>
          </div>
        </div>
      </article>
    }
    <details appReveal class="supplement more-projects">
      <summary>{{ 'projects.more' | t }}</summary>
      <p class="supplement-body">
        <a class="text-link" [href]="aiWorkflows.url"
          >{{ aiWorkflows.name }} <span aria-hidden="true">↗</span></a
        >
        {{ aiWorkflows.summary | loc }}
      </p>
    </details>
    <app-project-detail class="contents" />
  `,
})
export class Projects {
  private readonly detail = viewChild.required(ProjectDetail);
  protected readonly items = featuredProjects;
  protected readonly aiWorkflows = aiWorkflows;
  protected readonly github = personal.social.github;

  protected openProject(project: ProjectItem, opener: HTMLButtonElement): void {
    this.detail().open(project, opener);
  }
}
