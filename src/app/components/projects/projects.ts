import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { Icon } from '../icon/icon';
import {
  PROJECTS,
  Project,
  ProjectVersion,
  versionSourceUrl,
} from '../../constants/projects.constants';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [TranslateModule, Icon],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class ProjectsComponent {
  readonly projects = PROJECTS;

  /** Projeto aberto no modal de detalhes. */
  readonly selected = signal<Project | null>(null);

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    // Se o componente sair da tela com o modal aberto, libera a rolagem da página.
    inject(DestroyRef).onDestroy(() =>
      document.documentElement.classList.remove('overflow-hidden'),
    );
  }

  /** Chave de tradução de um texto do projeto, ex.: PROJECTS.ITEMS.PORTFOLIO.NAME */
  text(project: Project, field: string): string {
    return `PROJECTS.ITEMS.${project.key}.${field}`;
  }

  versionText(project: Project, version: ProjectVersion): string {
    return this.text(project, `VERSIONS.${version.key}`);
  }

  /** "1 versão" ou "{{n}} versões". */
  versionsCountKey(project: Project): string {
    return project.versions.length === 1 ? 'PROJECTS.VERSIONS_ONE' : 'PROJECTS.VERSIONS_COUNT';
  }

  sourceUrl(project: Project, version: ProjectVersion): string | null {
    return versionSourceUrl(project, version);
  }

  open(project: Project): void {
    this.selected.set(project);
    document.documentElement.classList.add('overflow-hidden');
    this.dialog().nativeElement.showModal();
  }

  close(): void {
    this.dialog().nativeElement.close();
  }

  /** Disparado pelo próprio <dialog>, inclusive quando fecha com Esc. */
  onClosed(): void {
    document.documentElement.classList.remove('overflow-hidden');
    this.selected.set(null);
  }

  /** Fecha ao clicar fora do conteúdo (no fundo escurecido). */
  onDialogClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) {
      this.close();
    }
  }
}
