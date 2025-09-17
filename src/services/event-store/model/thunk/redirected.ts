import { createAsyncThunk } from '@reduxjs/toolkit';

import { EventType } from '@/types';

import { vacuumEvent } from '../../api';
import { type RedirectedPayload, type VacuumEventPayload } from '../../type';

export const redirect = createAsyncThunk<void, VacuumEventPayload<RedirectedPayload>>(
  'start/redirect',
  async (params, { rejectWithValue }) => {
    try {
      await vacuumEvent<VacuumEventPayload<RedirectedPayload>>(EventType.REDIRECTED, params);
      return undefined as void;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
