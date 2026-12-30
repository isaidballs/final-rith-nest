import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Accordian } from './accordian/accordian';
import { Carousel } from './carousel/carousel';
import { Home } from './home/home';
import { Textbox } from './textbox/textbox';
import { About } from './about/about';
import { Contact } from './contact/contact';

@Component({
  imports: [RouterOutlet, Navbar, Accordian, Carousel, Home, Textbox, About, Contact],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('proj');
}
