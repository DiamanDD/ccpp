import { createAsyncThunk } from '@reduxjs/toolkit';

import { EventType } from '@/types';

import { vacuumEvent } from '../../api';
import { type FinalPayload, type FinalResponse, type VacuumEventPayload, type VacuumResponse } from '../../type';

export const final = createAsyncThunk<VacuumResponse<FinalResponse>, VacuumEventPayload<FinalPayload>>(
  'start/final',

  async (params, { rejectWithValue }) => {
    try {
      const data = await vacuumEvent<VacuumEventPayload<FinalPayload>, VacuumResponse<FinalResponse>>(
        EventType.FINAL,
        params,
      );

      return data.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
