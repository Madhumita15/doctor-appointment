import { axiosInstance } from "@/lib/axiosInstance";
import { ENDPOINT } from "@/services/helper/endpoint";
import { getErrorMessage } from "@/services/helper/global.helper";
import { DoctorType } from "@/typescript/type/doctor.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface DoctorInitialInterface {
  error: {
    create: string | null;
    get: string | null;
    getById: string | null;
  };
  loading: {
    create: boolean;
    get: boolean;
    getById: boolean;
  };
  data: DoctorType[];
  doctorById:DoctorType | null
}

const initialState: DoctorInitialInterface = {
  error: {
    create: null,
    get: null,
    getById: null
  },
  loading: {
    create: false,
    get: false,
    getById: false
  },
  data: [],
  doctorById: null
};

export const createDoctor = createAsyncThunk(
  "create/doctor",
  async ({ data }: {data: DoctorType}, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        `${ENDPOINT.doctor.create}`,
        data,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const getAllDoctors = createAsyncThunk(
  "get/all/doctor",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`${ENDPOINT.doctor.create}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);



export const getDoctorById = createAsyncThunk(
  "get/id/doctor",
  async ({doctorId}: {doctorId:string}, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`${ENDPOINT.doctor.create}/${doctorId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);
const doctorSlice = createSlice({
  name: "doctor/slice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createDoctor.pending, (state) => {
        state.error.create = null;
        state.loading.create = true;
      })
      .addCase(createDoctor.fulfilled, (state, action) => {
        state.error.create = null;
        state.loading.create = false;
        console.log("data", action.payload.data);
        state.data.unshift(action.payload.data);
      })
      .addCase(createDoctor.rejected, (state, action) => {
        state.loading.create = false;
        state.error.create =
          (action.payload as string) || "something went wrong";
      })
      .addCase(getAllDoctors.pending, (state) => {
        state.error.get = null;
        state.loading.get = true;
      })
      .addCase(getAllDoctors.fulfilled, (state, action) => {
        state.error.get = null;
        state.loading.get = false;
        console.log("data", action.payload.data);
        state.data = action.payload.data;
      })
      .addCase(getAllDoctors.rejected, (state, action) => {
        state.loading.get = false;
        state.error.get = (action.payload as string) || "something went wrong";
      })
      .addCase(getDoctorById.pending, (state) => {
        state.error.getById = null;
        state.loading.getById = true;
      })
      .addCase(getDoctorById.fulfilled, (state, action) => {
        state.error.getById = null;
        state.loading.getById = false;
        console.log("data", action.payload.data);
        state.doctorById = action.payload.data;
      })
      .addCase(getDoctorById.rejected, (state, action) => {
        state.loading.getById = false;
        state.error.getById = (action.payload as string) || "something went wrong";
      });
  },
});

export default doctorSlice.reducer;
