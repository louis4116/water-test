import axios from 'axios'


const serverInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

serverInstance.interceptors.request.use((config) => {
  config.headers['interviewerName'] = "louis"
  return config
})

serverInstance.interceptors.response.use(
  (response) => {
    const { status } = response
    if (status === 201||status === 200) {
      console.log(response.data)
      return response.data
    }
  },
  (error) => {
    return Promise.reject(error)
  },
)

export default serverInstance
