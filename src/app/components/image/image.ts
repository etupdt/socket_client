import { Component } from '@angular/core';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-image',
  imports: [],
  templateUrl: './image.html',
  styleUrl: './image.scss'
})
export class Image {
  useFrontEndUrl = environment.useFrontEndUrl
}
