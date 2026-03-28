import axios from 'axios'
import { ElMessage } from 'element-plus'

const request = axios.create({
  baseURL: 'http://localhost:8080',
  timeout: 10000,
})

request.interceptors.response.use(
  (response) => {
    const data = response.data

    if (data && typeof data.code !== 'undefined' && data.code !== 200) {
      ElMessage.error(data.message || data.msg || '请求失败')
      return Promise.reject(new Error(data.message || data.msg || 'Error'))
    }

    return data
  },
  (error) => {
    ElMessage.error(error.message || '网络异常，请稍后重试')
    return Promise.reject(error)
  },
)

export default request
