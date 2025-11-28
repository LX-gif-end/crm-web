import http from '@/api'
import { COMMON_ADMIN_API } from '@/api/axios/servicePort'

/**
 * @name 首页统计
 */
const DashboardApi = {
  // 获取首页统计概览
  getHomeStats: () => http.get(COMMON_ADMIN_API + '/home/stats')
}

// 命名导出
export { DashboardApi }

// 默认导出
export default DashboardApi
