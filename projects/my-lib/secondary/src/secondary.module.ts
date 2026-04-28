import { ModuleWithProviders, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SecondaryAngularComponent } from './secondary.component';

@NgModule({
  imports: [CommonModule],
  declarations: [SecondaryAngularComponent],
  exports: [SecondaryAngularComponent],
})
export class SecondaryAngularModule {
  static forRoot(config?:any):ModuleWithProviders<SecondaryAngularModule> {
    console.log("SecondaryAngularModule.forRoot()");
    if(!config){
      config = {baseRoute: 'secondary'};
    }return{
      ngModule:SecondaryAngularModule,
      providers:[],
    }
  }
}