import commonApi from "./commonApi";
import base_url from "./base_url";
import { data } from "react-router-dom";



//signUP Api request

export const signupApi=async(data)=>{
return await commonApi(`${base_url}/signup`, 'POST', data, '')
}


// signin Aoi request

export const signinApi = async(data)=>{
    return await commonApi(`${base_url}/signin`,'POST',data,'')
}

// googlrsignin API

export const googlesigninApi = async(data)=>{
    return await commonApi(`${base_url}/google-signin`,'POST',data,'')
}

//user register Api


export const userRegisterApi = async(data)=>{
    return await commonApi(`${base_url}/reg-application`,'POST',data,'')
}


// Lpg booking Api

export const usergasBookingApi = (data) => {
  const header = {
    Authorization: `Bearer ${sessionStorage.getItem("token")}`,
    "Content-Type": "application/json"
  };

  return commonApi(`${base_url}/gas-booking`, "POST", data, header);
};

// get user booking list

export const userBookingListApi = (data) =>{
  const header={
    Authorization :`Bearer ${sessionStorage.getItem("token")}`,
  }
  return commonApi(`${base_url}/get-bookinglist`,"GET",data,header)
}

//purchase lpg with stripe


export const purchaseLpgApi = (data)=>{
   const header={
    Authorization :`Bearer ${sessionStorage.getItem("token")}`,
  }

  return commonApi(`${base_url}/conform-booking`,"POST",data,header)
}

// get user applications
export const getUserProfileApi = (id) => {
  const header = {
    Authorization: `Bearer ${sessionStorage.getItem("token")}`,
  };

  return commonApi(
    `${base_url}/get-userprofile/${id}`,
    "GET",
    "",
    header
  );
};
// payment status updation
// export const updateBookingStatusApi = async (bookingId) => {
//   const header = {
//     Authorization: `Bearer ${sessionStorage.getItem("token")}`,
//     "Content-Type": "application/json"
//   };
//   return await commonApi(
//     `${base_url}/booking-status/${bookingId}`,  // ✅ Add base_url
//     "PUT",
//     {
//       status: "confirmed",
//       paymentStatus: "Paid"
//     },
//     header  // ✅ Add Authorization header
//   )
// }

// book complaint 
export const updateBookingStatusApi = async (id) => {
  const token = sessionStorage.getItem("token");

  return await commonApi(
    `http://localhost:3001/booking-status/${id}`,
    "PUT",
    {},
    {
      Authorization: `Bearer ${token}`
    }
  );
};

//service register api
export const bookCompliantApi = (data)=>{
   const header={
    Authorization :`Bearer ${sessionStorage.getItem("token")}`,
  }

  return commonApi(`${base_url}/service-booking`,"POST",data,header)
}


// list user service 
export const listCompliantApi = ()=>{
   const header = {
      Authorization: `Bearer ${sessionStorage.getItem("token")}`
   }

   return commonApi(
      `${base_url}/service-list`,
      "GET",
      "",
      header
   )
}

//ADMIN RELATED API

export const allRegisterdUserListApi = (data) =>{
  const header={
    Authorization :`Bearer ${sessionStorage.getItem("token")}`,
  }
  return commonApi(`${base_url}/all-userList`,"GET",data,header)
}

//get All users BookingList

export const alluserslpgBookingListApi = (data) =>{

  const header={
    Authorization :`Bearer ${sessionStorage.getItem('token')}`
  }
  return commonApi(`${base_url}/all-bookinglist`,"GET",data,header)
}