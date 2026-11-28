import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-notfound',
  imports: [RouterModule],
  standalone: true,
  templateUrl: './notfound.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./notfound.css', '../../../styles.css'],
})
export class Notfound {}
