import axios from "axios";
import { serverUrl } from "../App";
import { setUserData } from "../redux/userSlice";

export const getCurrentUser = async (dispatch) => {
  try {
    const result = await axios.get(`${serverUrl}/api/user/current`, {
      withCredentials: true,
    })
  
    dispatch(setUserData(result.data))
    return result.data;
  } catch (error) {
    console.log(error)
  }
}

export const generateNotes = async (payload) => {
  try {
    const result = await axios.post(serverUrl+ "/api/notes/generate-notes", payload, {withCredentials:true})
    console.log(result.data)
    return result.data

  } catch (error) {
    console.log(error)
    throw error;
  }
}

export const getMyNotes = async () => {
  const result = await axios.get(`${serverUrl}/api/notes/getnotes`, {
    withCredentials: true,
  });
  return result.data;
};

export const getSingleNote = async (id) => {
  const result = await axios.get(`${serverUrl}/api/notes/${id}`, {
    withCredentials: true,
  });
  return result.data;
};

export const createRazorpayOrder = async (payload) => {
  const result = await axios.post(`${serverUrl}/api/create-order`, payload, {
    withCredentials: true,
  });
  return result.data;
};

export const verifyRazorpayPayment = async (payload) => {
  const result = await axios.post(`${serverUrl}/api/verify-payment`, payload, {
    withCredentials: true,
  });
  return result.data;
};
