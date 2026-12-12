import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

const quebrarLint: any = 'teste'; // teste para quebrar o lint e testar o comando "lint" do package.json

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('my-nostalgic-portfolio');
}
