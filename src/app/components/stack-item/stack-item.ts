import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { Icon } from '../icon/icon';
import type { IconName } from '../icon/icons';

@Component({
  selector: 'app-stack-item',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './stack-item.html',
})
export class StackItem {
  @Input() name!: string;
  @Input() icon!: IconName;
  @Input() color: string = '';

  hover: boolean = false;
}
