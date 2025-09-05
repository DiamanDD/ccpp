import { createAsyncThunk } from '@reduxjs/toolkit';

import { EventType } from '@/types';

import { vacuumEvent } from '../../api';
import {
  type DeliveryPointSelectedPayload,
  type DeliveryPointSelectedResponse,
  type VacuumEventPayload,
  type VacuumResponse,
} from '../../type';

export const deliveryPointSelected = createAsyncThunk<
  VacuumResponse<DeliveryPointSelectedResponse>,
  VacuumEventPayload<DeliveryPointSelectedPayload>
>(
  'start/deliveryPointSelected',

  async (params, { rejectWithValue }) => {
    try {
      const { data } = await vacuumEvent<
        VacuumEventPayload<DeliveryPointSelectedPayload>,
        VacuumResponse<DeliveryPointSelectedResponse>
      >(EventType.DELIVERY_POINT_SELECTED_V2, params);

      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
