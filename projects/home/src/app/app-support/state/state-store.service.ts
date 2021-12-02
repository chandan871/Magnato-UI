import { Injectable } from '@angular/core';
import { State } from './state';

@Injectable({
  providedIn: 'root'
})
export class StateStoreService {

  /**
   * store
   */
  public store: any;
  constructor() { 
    this.store = new State();
  }

  /**
   * setState
   * @param
   * @returns
   */
  public setState(path: string, value: any):void {
    this.store.keyValueStores[path] = value;
  }

  /**
   * setState
   * @param
   * @returns
   */
   public getState(path: string): string {
    return this.store.keyValueStores[path];
  }
}
