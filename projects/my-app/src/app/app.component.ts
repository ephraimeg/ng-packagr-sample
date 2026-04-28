import { Component, Injector } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  template: `
    <h1>Dynamic Module Loading</h1>
    <div>
      <button (click)="loadCoreModule()">Load Core Module</button>
    </div>
  `,
  standalone: true,
})
export class AppComponent {
  constructor(private injector: Injector) {}

  async loadCoreModule() {
    import("@projects/my-lib/secondary").then(m => {
      console.log(m);
      
      m.SecondaryAngularModule.forRoot();
    });
  }
}