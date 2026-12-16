
import { axiosInstance } from "@/lib/axiosInstance";
import { ENDPOINT } from "@/services/helper/endpoint";
import { getErrorMessage } from "@/services/helper/global.helper";
import { InitialStateInterface } from "@/typescript/interface/auth.interface";
import { LoginType, RegisterType, VerifyEmailType } from "@/typescript/type/auth.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {setCookie, getCookie, deleteCookie} from 'cookies-next'

const user = getCookie("user") ? JSON.parse(getCookie("user") as string) : null
const role = getCookie("role") as string ?? null




const initialState: InitialStateInterface = {
  error: {
    login: null,
    register: null,
    logout: null,
    verifyEmail: null,
    
  },
  loading: {
    login: false,
    register: false,
    logout: false,
    verifyEmail: false,
   
  },
  user: user,
  role: role,
};

export const registerThunk = createAsyncThunk(
  "auth/register",
  async ({ data }: { data: RegisterType }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        `${ENDPOINT.auth.register}`,
        data
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const login = createAsyncThunk(
  "auth/login",
  async ({data}: {data: LoginType}, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`${ENDPOINT.auth.login}`, data);
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const verifyEmail = createAsyncThunk(
  "auth/verify-email",
  async ({data}: {data: VerifyEmailType}, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        `${ENDPOINT.auth.verifyEmail}`,
        data,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);



export const logoutthunk = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        `${ENDPOINT.auth.logout}`,
        
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);




const authSlice = createSlice({
  name: "/auth/slice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(registerThunk.pending, (state) => {
        state.loading.register = true;
        state.error.register = null;
      })
      .addCase(registerThunk.fulfilled, (state) => {
        state.loading.register = false;
        state.error.register = null;
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.loading.register = false;
        state.error.register =
          (action.payload as string) || "something went wrong";
      })
      .addCase(verifyEmail.pending, (state) => {
        state.loading.verifyEmail = true;
        state.error.verifyEmail = null;
      })
      .addCase(verifyEmail.fulfilled, (state) => {
        state.loading.verifyEmail = false;
        state.error.verifyEmail = null;
        
      })
      .addCase(verifyEmail.rejected, (state, action) => {
        state.loading.verifyEmail = false;
        state.error.verifyEmail =
          (action.payload as string) || "something went wrong";
      })
      .addCase(login.pending, (state) => {
        state.loading.login = true;
        state.error.login = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading.login = false;
        state.error.login = null;
        state.user = action.payload.data
        state.role = action.payload.data.role
        setCookie("user", action.payload.data, {
          maxAge: 7 * 24 * 60 * 60
        })
        setCookie("role", action.payload.data.role, {
          maxAge: 7 * 24 * 60 * 60
        })
      
      })
      .addCase(login.rejected, (state, action) => {
        state.loading.login = false;
        state.error.login =
          (action.payload as string) || "something went wrong";
      })
      .addCase(logoutthunk.pending, (state) => {
        state.loading.logout = true;
        state.error.logout = null;
      })
      .addCase(logoutthunk.fulfilled, (state) => {
        state.loading.logout = false;
        state.error.logout = null;
        state.role = null
        state.user = null
        deleteCookie("role")
        deleteCookie("user")
      })
      .addCase(logoutthunk.rejected, (state, action) => {
        state.loading.logout = false;
        state.error.logout =
          (action.payload as string) || "something went wrong";
        
      })
      
  },
});

export default authSlice.reducer;
