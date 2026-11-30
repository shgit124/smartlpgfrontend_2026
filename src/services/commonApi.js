

// import axios from "axios";

// const commonApi = async (reqUrl, reqMethod, reqData, reqHeader) => {
//     const config = {
        
//         url: reqUrl,
//         method: reqMethod,
//         data: reqData,
       
//         headers: reqHeader ? reqHeader : { 'content-type': 'application/json' }
        
//     };

//     try {
//         const res = await axios(config);
//         return res;
//     } catch (err) {
//         return err;
//     }
// };

// export default commonApi;


// import axios from "axios";

// const commonApi = async (reqUrl, reqMethod, reqData, reqHeader) => {
//   const config = {
//     url: reqUrl,
//     method: reqMethod,
//     data: reqData,
//     headers: {
//       "Content-Type": "application/json",
//       ...reqHeader
//     }
//   };

//   try {
//     const res = await axios(config);
//     return res;
//   } catch (err) {
//     return err;
//   }
// };

// export default commonApi;


import axios from "axios";

const commonApi = async (reqUrl, reqMethod, reqData, reqHeader) => {
  const config = {
    url: reqUrl,
    method: reqMethod,
    data: reqData,
    headers: {
      "Content-Type": "application/json",
      ...reqHeader
    }
  };

  try {
    const res = await axios(config);
    return res;
  } catch (err) {
    console.error("API Error:", err.response?.data || err.message);
    throw err;
  }
};

export default commonApi;
