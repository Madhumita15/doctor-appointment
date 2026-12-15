import { axiosInstance } from "@/lib/axiosInstance";
import { ENDPOINT } from "@/services/helper/endpoint";
import { AppointmentType } from "@/typescript/type/appointment.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface DoctorInitialInterface {
  error: {
    create: string | null;
    get: string | null;
  };
  loading: {
    create: boolean;
    get: boolean;
  };
  data: AppointmentType[];
}

const initialState: DoctorInitialInterface = {
  error: {
    create: null,
    get: null,
  },
  loading: {
    create: false,
    get: false,
  },
  data: [],
};

export const createDoctorAppointment = createAsyncThunk(
  "create/appointment",
  async ({ data }: { data: AppointmentType }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        `${ENDPOINT.appointment.create}`,
        data,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

export const getAllDoctorAppointments = createAsyncThunk(
  "get/all/appointment",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(
        `${ENDPOINT.appointment.create}`,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

const appointmentSlice = createSlice({
  name: "appointment/slice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createDoctorAppointment.pending, (state) => {
        state.error.create = null;
        state.loading.create = true;
      })
      .addCase(createDoctorAppointment.fulfilled, (state, action) => {
        state.error.create = null;
        state.loading.create = false;
        console.log("data", action.payload.data);
        state.data.push(action.payload.data);
      })
      .addCase(createDoctorAppointment.rejected, (state, action) => {
        state.loading.create = false;
        state.error.create =
          (action.payload as string) || "something went wrong";
      })
      .addCase(getAllDoctorAppointments.pending, (state) => {
        state.error.get = null;
        state.loading.get = true;
      })
      .addCase(getAllDoctorAppointments.fulfilled, (state, action) => {
        state.error.get = null;
        state.loading.get = false;
        console.log("data", action.payload.data);
        state.data = action.payload.data;
      })
      .addCase(getAllDoctorAppointments.rejected, (state, action) => {
        state.loading.get = false;
        state.error.get = (action.payload as string) || "something went wrong";
      });
  },
});

export default appointmentSlice.reducer;
