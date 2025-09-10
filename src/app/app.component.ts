import { LoadingService } from './@service/loading.service';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { timeout, Subject } from 'rxjs';
import { FormsModule } from '@angular/forms';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule,MatProgressSpinnerModule,CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'demo0909';
  username!:string;
  openLoading = false;
  appLoading$:any;
  constructor(private loadingService:LoadingService) { }
  ngOnInit(): void {
    // setTimeout(() => {
    //   console.log("setTimeout");
    //   }, 3000);
    this.loadingService._loading$.subscribe((res) =>{

      this.openLoading=res;
    });
    this.appLoading$ = this.loadingService._loading$;
    this.loadingService._username$.subscribe((res)=>{

    })
  }
  updata(){
    this.loadingService.show()
  }
  UD(username:string){
    this.loadingService.changename(this.username)

  }
}
