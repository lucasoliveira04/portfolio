import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { Icon } from '../icon/icon';
import { CAREER_START, INTERESTS, SKILLS, TIMELINE } from '../../constants/about.constants';
@Component({
  selector: 'app-about-me',
  imports: [TranslateModule, Icon],
  templateUrl: './about-me.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './about-me.scss',
})
export class AboutMe {
  interests = INTERESTS.map((i) => ({ ...i, hover: false }));
  readonly skills = SKILLS;
  readonly timeline = TIMELINE;

  /** Tempo de experiência calculado automaticamente, mês a mês, a partir de CAREER_START. */
  get experienceParts(): { key: string; n: number }[] {
    const now = new Date();
    const total = Math.max(
      0,
      (now.getFullYear() - CAREER_START.getFullYear()) * 12 +
        (now.getMonth() - CAREER_START.getMonth()),
    );
    const years = Math.floor(total / 12);
    const months = total % 12;
    const parts: { key: string; n: number }[] = [];
    if (years > 0) {
      parts.push({ key: years === 1 ? 'ABOUT.EXPERIENCE_FMT.YEAR' : 'ABOUT.EXPERIENCE_FMT.YEARS', n: years });
    }
    if (years > 0 && months > 0) {
      parts.push({ key: 'ABOUT.EXPERIENCE_FMT.AND', n: 0 });
    }
    if (months > 0 || years === 0) {
      parts.push({ key: months === 1 ? 'ABOUT.EXPERIENCE_FMT.MONTH' : 'ABOUT.EXPERIENCE_FMT.MONTHS', n: months });
    }
    return parts;
  }
}
