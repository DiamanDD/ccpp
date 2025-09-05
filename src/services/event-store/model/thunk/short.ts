import { createAsyncThunk } from '@reduxjs/toolkit';

import { EventType } from '@/types';

import { vacuumEvent } from '../../api';
import { type StartPayload, type StartResponse, type VacuumEventPayload, type VacuumResponse } from '../../type';

type ShortPayloadType = Omit<VacuumEventPayload<StartPayload>, 'id'>;

export const short = createAsyncThunk<VacuumResponse<StartResponse>, ShortPayloadType>(
  'start/short',

  async (params, { rejectWithValue }) => {
    try {
      const data = await vacuumEvent<ShortPayloadType, VacuumResponse<StartResponse>>(EventType.SHORT, params);

      return data.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
