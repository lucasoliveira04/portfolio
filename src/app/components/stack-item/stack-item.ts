import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-stack-item',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './stack-item.html',
})
export class StackItem {
  @Input() name!: string;
  @Input() icon!: string;
  @Input() color: string = '';

  hover: boolean = false;
}
