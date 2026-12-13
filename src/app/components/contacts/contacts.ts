import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { SOCIAL_LINKS } from '../../constants/social.constants';
import { Icon } from '../icon/icon';
import type { IconName } from '../icon/icons';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, TranslateModule, Icon],
  templateUrl: './contacts.html',
  styleUrl: './contacts.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class ContactComponent {
  sending = false;
  sent = false;

  form = { name: '', email: '', subject: '', message: '' };

  contactLinks: { label: string; value: string; href: string; icon: IconName; external: boolean }[] = [
    {
      label: 'Email',
      value: SOCIAL_LINKS.email,
      href: `mailto:${SOCIAL_LINKS.email}`,
      icon: 'envelope',
      external: false,
    },
    {
      label: 'LinkedIn',
      value: `linkedin.com/in/${SOCIAL_LINKS.user_linkedin}`,
      href: `${SOCIAL_LINKS.linkedin}`,
      icon: 'linkedin',
      external: true,
    },
    {
      label: 'GitHub',
      value: `github.com/${SOCIAL_LINKS.user_github}`,
      href: `${SOCIAL_LINKS.github}`,
      icon: 'github',
      external: true,
    },
  ];

  setField(field: keyof typeof this.form, event: Event): void {
    this.form[field] = (event.target as HTMLInputElement | HTMLTextAreaElement).value;
  }

  sendMessage(): void {
    const { name, email, message } = this.form;
    if (!name.trim() || !email.trim() || !message.trim()) return;

    this.sending = true;

    setTimeout(() => {
      this.sending = false;
      this.sent = true;
      this.form = { name: '', email: '', subject: '', message: '' };
      setTimeout(() => (this.sent = false), 5000);
    }, 1200);
  }
}
