import axiosInstance from '@/app/lib/axios';
import { setCookie } from '@/app/lib/cookies';
import axios from 'axios';

export const registerUser= async (userData: {email: string, fullName: string, password : string, role:string, phone?: string, address?: string, saveVehicleDTOList?: any[]})=>{
    try{
        const response = await axiosInstance.post(`/user-service/api/v1/users`, userData);
        return response.data;
    }catch(error){
        if (axios.isAxiosError(error)) {
            const errorMessage = error.response?.data?.message || error.response?.data?.error || "Registration failed. Please try again.";
            throw new Error(errorMessage);
        }
        throw new Error("An unexpected error occurred during registration.");
    }
}


export const sendOtp = async (otpCode:string)=>{
    try{
        const response = await axiosInstance.post(`/user-service/api/v1/auth/verify-otp`,  {otpCode} );
        return response.data;
    }catch(error){
        if (axios.isAxiosError(error)) {
            const errorMessage = error.response?.data?.message || error.response?.data?.error || "OTP verification failed. Please try again.";
            throw new Error(errorMessage);
        }
        throw new Error("An unexpected error occurred during OTP verification.");
    }
}


export const loginUser = async (loginData: { email: string; password: string }) => {
  try {
    console.log("Login Data:", loginData);
    const response = await axiosInstance.post(`/user-service/api/v1/auth/login`, loginData);

    const data = response.data;
    if (data?.token) {
      // Store access token in secure cookie (1 hour expiry)
      setCookie('authToken', data.token, 3600);
      
      // Store refresh token in secure cookie (7 days expiry)
      if (data.refreshToken) {
        setCookie('refreshToken', data.refreshToken, 7 * 24 * 3600); // 7 days
      }
      
      // Store user role and userId in cookie
      if (data.role) {
        setCookie('userRole', data.role, 3600);
      }
      if (data.userId) {
        setCookie('userId', data.userId.toString(), 3600);
      }
      if (data.fullName) {
        setCookie('fullName', data.fullName, 3600);
      }
    }

    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const errorMessage = error.response?.data?.message || error.response?.data?.error || "Login failed. Please check your credentials.";
      throw new Error(errorMessage);
    }
    throw new Error("An unexpected error occurred during login.");
  }
};


export const forgotPassword = async (email: string) => {
  try {
    const response = await axiosInstance.post(`/user-service/api/v1/auth/forgot-password`, { email });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const errorMessage = error.response?.data?.message || error.response?.data?.error || "Failed to send reset email. Please try again.";
      throw new Error(errorMessage);
    }
    throw new Error("An unexpected error occurred while requesting password reset.");
  }
};


export const resetPassword = async (resetData: { email: string; otp: string; newPassword: string }) => {
  try {
    const response = await axiosInstance.post(`/user-service/api/v1/auth/reset-password`, resetData);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const errorMessage = error.response?.data?.message || error.response?.data?.error || "Failed to reset password. Please try again.";
      throw new Error(errorMessage);
    }
    throw new Error("An unexpected error occurred while resetting password.");
  }
};
