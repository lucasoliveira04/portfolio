import {
  Component,
  OnInit,
  AfterViewInit,
  QueryList,
  ViewChildren,
  ElementRef,
  ChangeDetectorRef,
  ChangeDetectionStrategy
} from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';

interface Link {
  type: 'playstore' | 'github' | 'website';
  url: string;
}

interface Client {
  visible?: boolean;
  name: string;
  period?: string;
  role: string;
  techs: string[];
  description: string;
}

interface Experience {
  visible?: boolean;
  period: string;
  role: string;
  company: string;
  description: string;
  techs: string[];
  links?: Link[];
  clients?: Client[];
}

@Component({
  selector: 'second-page',
  standalone: true,
  imports: [TranslateModule, CommonModule],
  templateUrl: './second-page.html',
  styleUrl: './second-page.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  animations: [
    trigger('cardEnter', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(40px)' }),
        animate(
          '500ms cubic-bezier(0.4, 0, 0.2, 1)',
          style({ opacity: 1, transform: 'translateY(0)' }),
        ),
      ]),
    ]),
    trigger('clientsExpand', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-8px)' }),
        animate(
          '250ms cubic-bezier(0.4, 0, 0.2, 1)',
          style({ opacity: 1, transform: 'translateY(0)' }),
        ),
      ]),
      transition(':leave', [
        animate(
          '200ms cubic-bezier(0.4, 0, 0.2, 1)',
          style({ opacity: 0, transform: 'translateY(-8px)' }),
        ),
      ]),
    ]),
  ],
})
export class SecondPage implements OnInit, AfterViewInit {
  expandedClients: number | null = null;
  experiences: Experience[] = [];
  visibleCards = new Set<number>();

  @ViewChildren('cardRef') cardRefs!: QueryList<ElementRef>;

  constructor(
    private translate: TranslateService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadExperiences();
    this.translate.onLangChange.subscribe(() => this.loadExperiences());
  }

  ngAfterViewInit(): void {
    this.observeCards();
    this.cardRefs.changes.subscribe(() => this.observeCards());
  }

  private observeCards(): void {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number((entry.target as HTMLElement).dataset['index']);
            this.visibleCards = new Set(this.visibleCards).add(index);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    this.cardRefs.forEach((ref) => observer.observe(ref.nativeElement));
  }

  private loadExperiences(): void {
    this.translate.get('EXPERIENCE.LIST').subscribe((list: Experience[]) => {
      this.experiences = (Array.isArray(list) ? list : [])
        .filter((experience) => experience.visible !== false)
        .map((experience) => ({
          ...experience,
          clients: experience.clients?.filter((client) => client.visible !== false),
        }));
      this.expandedClients = null;

      const jaEstaVisivel = this.visibleCards.size > 0;

      this.visibleCards = new Set<number>();
      this.cdr.detectChanges();

      if (jaEstaVisivel) {
        this.experiences.forEach((_, i) => this.visibleCards.add(i));
        this.cdr.detectChanges();
      } else {
        this.observeCards();
      }
    });
  }
  toggleClients(index: number): void {
    this.expandedClients = this.expandedClients === index ? null : index;
  }
}
