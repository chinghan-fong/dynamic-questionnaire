import { LoadingService } from './../@service/loading.service';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-first',
  imports: [],
  templateUrl: './first.component.html',
  styleUrl: './first.component.scss'
})
export class FirstComponent {
  username!:string;
  constructor(private loadingService:LoadingService){}

  openLoading(){
    this.loadingService.show();
    setTimeout(()=>{this.loadingService.hide();},3000)
  }



  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
      this.loadingService._username$.subscribe((res)=>{this.username=res})
  }
}
