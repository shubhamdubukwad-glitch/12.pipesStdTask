import { Component } from '@angular/core';
import { Iplayers } from './model/playerInter';
import { playerArr } from './const/playersdata';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  searchValue: string = 'ind'
  playerArr: Array<Iplayers> = playerArr

  onSearch(eve: Event) {
    let val = (eve.target as HTMLInputElement).value.toLocaleLowerCase()
    this.searchValue=val
  }

}
