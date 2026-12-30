import { Component } from '@angular/core';
import { Carousel } from '../carousel/carousel';
import { Textbox } from '../textbox/textbox';

@Component({
  imports: [Carousel, Textbox],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {}
