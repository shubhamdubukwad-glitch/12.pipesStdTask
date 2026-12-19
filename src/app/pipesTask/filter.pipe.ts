import { Pipe, PipeTransform } from '@angular/core';
import { Iplayers } from '../model/playerInter';
import { transition } from '@angular/animations';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(arr: Iplayers[], searchvAL?:String) : Iplayers[] {
     if(!searchvAL){
      return arr
     }

     if(!arr){
      return []
     }

     let filterArr=arr.filter(p=>p.team.toLocaleLowerCase().includes(searchvAL.toLocaleLowerCase()))
       return filterArr;
  }
}
