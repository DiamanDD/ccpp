import { createAsyncThunk } from '@reduxjs/toolkit';

import { EventType } from '@/types';

import { vacuumEvent } from '../../api';
import { type StartPayload, type StartResponse, type VacuumEventPayload, type VacuumResponse } from '../../type';

type StartPayloadType = Omit<VacuumEventPayload<StartPayload>, 'id'>;

export const start = createAsyncThunk<VacuumResponse<StartResponse>, StartPayloadType>(
  'start/start',

  async (params, { rejectWithValue }) => {
    try {
      const data = await vacuumEvent<StartPayloadType, VacuumResponse<StartResponse>>(EventType.START, params);

      return data.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
