import { ModuleWithProviders, NgModule } from '@angular/core';
import { PrimaryAngularComponent } from './primary.component';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [CommonModule],
  declarations: [PrimaryAngularComponent],
  exports: [PrimaryAngularComponent],
})
export class PrimaryAngularModule {
  static forRoot(config?:any):ModuleWithProviders<PrimaryAngularModule> {
    console.log("PrimaryAngularModule.forRoot()");
    if(!config){
      config = {baseRoute: 'primary'};
    }return{
      ngModule:PrimaryAngularModule,
      providers:[],
    }
  }
}