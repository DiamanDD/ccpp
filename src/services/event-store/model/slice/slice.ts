import {createSlice, isFulfilled, isPending, isRejected, Reducer} from '@reduxjs/toolkit';
import { type AxiosError } from 'axios';

import { getVacuumError } from '@/shared';
import {
  type ApplicationStatus,
  type CamelizeQueryParamsType,
  type DeliveryInfo,
  type DeliveryStatus,
  ErrorType,
  FrontStatus,
} from '@/types';

import { type OfferType } from '../../type';
import { deliveryPointSelected, final, short, start } from '../thunk';

export interface IInitialState {
  isLoading: boolean;
  frontStatus: FrontStatus | null;
  error: boolean;
  offer: OfferType;
  vacuumApplicationId: string | null;
  sessionId: string | null;
  deliveryInfo: DeliveryInfo;
  retryStatus: boolean;
  utmMarks: CamelizeQueryParamsType | null;
  deliveryType?: DeliveryStatus;
  vacuumApplicationStatus?: ApplicationStatus;
}

const initialState: IInitialState = {
  isLoading: false,
  frontStatus: null,
  offer: {} as OfferType,
  vacuumApplicationId: null,
  sessionId: null,
  deliveryInfo: {} as DeliveryInfo,
  error: false,
  retryStatus: false,
  utmMarks: null,
  deliveryType: undefined,
  vacuumApplicationStatus: undefined,
};

const slice = createSlice({
  name: 'vacuum',
  initialState,
  reducers: {
    resetState: () => initialState,
    setFinalStatus: (state) => {
      state.frontStatus = FrontStatus.FINAL;
    },
    setUpdateStatus: (state) => {
      state.frontStatus = FrontStatus.UPDATE_STATUS;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(final.fulfilled, (state, action) => {
        state.frontStatus = action.payload.metadata.frontStatus;
        state.deliveryType = action.payload.payload.vacuumApplication.delivery.type;
        state.vacuumApplicationStatus = action.payload.payload.vacuumApplication?.status;
        state.isLoading = false;
      })
      .addCase(deliveryPointSelected.fulfilled, (state, action) => {
        state.frontStatus = action.payload.metadata.frontStatus;
        state.vacuumApplicationId = action.payload.payload.vacuumApplication.id;
        state.vacuumApplicationStatus = action.payload.payload.vacuumApplication?.status;
        state.isLoading = false;
      })
      .addMatcher(
        (action) => [start, short].some((thunk) => isFulfilled(thunk)(action)),
        (state, action) => {
          state.utmMarks = action.payload.payload.vacuumApplication?.utmMarks || null;
          state.frontStatus = action.payload.metadata.frontStatus;
          state.vacuumApplicationStatus = action.payload.payload.vacuumApplication?.status;
          if (action.payload.payload.vacuumApplication?.offer) {
            state.offer = action.payload.payload.vacuumApplication.offer;
          }
          state.vacuumApplicationId = action.payload.payload.vacuumApplication.id;
          state.isLoading = false;
        },
      )
      .addMatcher(
        (action) => [start, short].some((thunk) => isPending(thunk)(action)),
        (state) => {
          state.retryStatus = false;
          state.isLoading = true;
        },
      )
      .addMatcher(
        (action) => [start, short].some((thunk) => isRejected(thunk)(action)),
        (state) => {
          state.frontStatus = FrontStatus.FINAL;
          state.isLoading = false;
        },
      )
      .addMatcher(
        (action) => [deliveryPointSelected, final].some((thunk) => isRejected(thunk)(action)),
        (state, action: { payload: AxiosError }) => {
          if (action.payload.response?.status === 404) {
            if (getVacuumError(action.payload, '0011') === ErrorType.RETRY) {
              state.retryStatus = true;
            }
          } else {
            state.frontStatus = FrontStatus.FINAL;
          }
          state.isLoading = false;
        },
      );
  },
});
export const { setFinalStatus, setUpdateStatus } = slice.actions;
export const vacuumReducer:Reducer<IInitialState> = slice.reducer;
