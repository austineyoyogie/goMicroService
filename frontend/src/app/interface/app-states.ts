import {User} from './user-models';
import {LoadState} from '../enamerator/load-types';
import {Events} from './event-states';
import {Role} from './role-states';

export interface LoginState {
  loadState: LoadState;
  loginSuccess?: boolean;
  error?: string;
  message?: string;
  isUsingMfa?: boolean;
  mobile?: string;
}

class LoginStateA {
  loadState: LoadState;
  loginSuccess?: boolean;
  error?: string;
  message?: string;
  isUsingMfa?: boolean;
  mobile?: string;
}

export interface IResponse<T> {
  timestamp: Date;
  statusCode: number;
  status: string;
  message: string;
  reason?: string;
  developerMessage?: string;
  data?: T;
}

export interface Profile {
  user: User;
  events?: Events[];
  roles?: Role[];
  access_token?: string;
  refresh_token?: string;
}



export interface RegisterState {
  loadState: LoadState;
  registerSuccess?: boolean;
  error?: string;
  message?: string;
}

export type AccountType = 'account' | 'password';

export interface VerifySate {
  loadState: LoadState;
  verifySuccess?: boolean;
  error?: string;
  message?: string;
  title?: string;
  type?: AccountType;
}
















/*
export interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

export  const initialState: AuthState = {
  user: null,
  isLoading: false,
  error: null,
};
*/
