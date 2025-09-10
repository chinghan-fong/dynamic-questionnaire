import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {



  private username$ = new Subject<string>();
  //private是私人的
  //後面宣告的變數沒有要公開給其他頁面使用
  //new Subject代表前面的變數可以被訂閱的值
  //後面的<>中指的就是這個值的類型
  private loading$ = new Subject<boolean>();
  private loading2$ = new BehaviorSubject<boolean>(false);

  //宣告一個公開的全域變數 讓他等於可以被訂閱的變數asObservable()方法
  //asObservable()方法只能去等待被訂閱的內容資料 更新不能修改內容
  _loading$ =this.loading$.asObservable();
  _loading2$ =this.loading2$.asObservable();
  _username$ = this.username$.asObservable();
  constructor() { }

  hide(){
    //要修改可以被修改的值要的是loading$  _loading是不能的
    this.loading$.next(false);
  }

  show(){
    this.loading$.next(true);
  }
  changename(name:string){
    this.username$.next(name);
  }


}
