import { Injectable } from '@angular/core';
import { StateStoreService } from '../state/state-store.service';

@Injectable({
  providedIn: 'root'
})
export class StateStoreUtilService {

  constructor(private stateStoreService: StateStoreService) { }
  /**
   * @param id
   * setImdbId
   * @returns void
   */
  public setImdbId(id: string): void {
    this.stateStoreService.setState('imdbId', id);
  }

  /**
   * @param id
   * setImdbId
   * @returns {string} imdb Id
   */
   public getImdbId(): string {
    return this.stateStoreService.getState('imdbId');
  }
}
