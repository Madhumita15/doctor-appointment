import { axiosInstance } from "@/lib/axiosInstance";
import { ENDPOINT } from "@/services/helper/endpoint";
import { getErrorMessage } from "@/services/helper/global.helper";
import { AppointmentType } from "@/typescript/type/appointment.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface DoctorInitialInterface {
  error: {
    create: string | null;
    get: string | null;
    update: string | null
  };
  loading: {
    create: boolean;
    get: boolean;
    update: boolean
  };
  data: AppointmentType[];
  myappointMentDate:AppointmentType[] 
}

const initialState: DoctorInitialInterface = {
  error: {
    create: null,
    get: null,
    update: null
  },
  loading: {
    create: false,
    get: false,
    update: false
  },
  data: [],
  myappointMentDate: []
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
        console.log("error from thunk", error)
      return rejectWithValue(getErrorMessage(error));
    }
  },
);


export const updateMyAppointmentStatus = createAsyncThunk(
  "update/appointment",
  async ({ status, appointmentId }: { status: "booked" | "cancelled", appointmentId:string }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(
        `${ENDPOINT.appointment.create}/${appointmentId}`,
        {status: status}
      );
      return response.data;
    } catch (error) {
        console.log("error from thunk", error)
      return rejectWithValue(getErrorMessage(error));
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
      return rejectWithValue(getErrorMessage(error));
    }
  },
);



export const getMyDoctorAppointments = createAsyncThunk(
  "get/my/appointment",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(
        `${ENDPOINT.appointment.create}/my`,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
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
        state.data.unshift(action.payload.data);
        
      })
      .addCase(createDoctorAppointment.rejected, (state, action) => {
        state.loading.create = false;
        state.error.create =
          (action.payload as string) || "something went wrong";
      })
      .addCase(updateMyAppointmentStatus.pending, (state) => {
        state.error.update = null;
        state.loading.update = true;
      })
      .addCase(updateMyAppointmentStatus.fulfilled, (state, action) => {
        state.error.update = null;
        state.loading.update = false;
        console.log("action", action.payload.data)
        state.data = state.data.map((item) => (
          item._id === action.payload.data._id ? {...item, status: action.payload.data.status} : item

        ))
        state.myappointMentDate = state.myappointMentDate.map((item) => (
          item._id === action.payload.data._id ? {...item, status: action.payload.data.status} : item

        ))
        
      })
      .addCase(updateMyAppointmentStatus.rejected, (state, action) => {
        state.loading.update = false;
        state.error.update =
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
      })
      .addCase(getMyDoctorAppointments.pending, (state) => {
        state.error.get = null;
        state.loading.get = true;
      })
      .addCase(getMyDoctorAppointments.fulfilled, (state, action) => {
        state.error.get = null;
        state.loading.get = false;
        console.log("data", action.payload.data);
        state.myappointMentDate = action.payload.data;
      })
      .addCase(getMyDoctorAppointments.rejected, (state, action) => {
        state.loading.get = false;
        state.error.get = (action.payload as string) || "something went wrong";
      })
      
  },
});

export default appointmentSlice.reducer;
