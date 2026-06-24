import {EventTypes} from '../enamerator/event-types';

export interface Events {
  id: number;
  type: EventTypes;
  description: string;
  divide: string;
  ipAddress: string;
  createdAt: Date;
}
