import axios from 'axios'

const request = axios.create({
    // 与 Nest `setGlobalPrefix('api')` 一致
    baseURL: 'http://localhost:3001/api',
});

export default request;