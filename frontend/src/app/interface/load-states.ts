import {LoadState} from '../enamerator/load-types';

export interface State<T> {
  loadState: LoadState;
  appData?: T;
  error?: string;
}
