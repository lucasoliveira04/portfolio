import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-notfound',
  imports: [RouterModule],
  standalone: true,
  templateUrl: './notfound.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './notfound.scss',
})
export class Notfound {}
