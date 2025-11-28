// * 请求响应参数(不包含data)
export interface Result {
  code: string
  msg: string
}

// * 请求响应参数(包含data)
export interface ResultData<T = any> extends Result {
  data: T
}

// * 分页响应参数
export interface ResPage<T> {
  list: T[]
  page: number
  limit: number
  total: number
}

// * 分页请求参数
export interface ReqPage {
  page: number
  limit: number
}

// * 登录模块
export namespace Login {
  export interface ReqLoginForm {
    account: string
    password: string
  }
  export interface ResLogin {
    access_token: string
    // 新增部门信息字段
    deptId?: number
    deptName?: string
    deptIds?: number[]
  }
}

// * 管理员管理模块
export namespace SysManager {
  export interface ReqGetManagerParams extends ReqPage {
    account?: string
  }
  export interface ResManagerList {
    id: number
    account: string
    status: number
    createTime: string
    // 新增部门信息字段
    departId?: number
    departName?: string
  }
  export interface ReqEditManagerParams {
    id?: number
    account: string
    status: number
    roleId: number
    password?: string
    // 新增部门字段
    departId?: number
  }

  export interface ReqEditPasswordParams {
    password?: string
    code?: string
  }
}

// * 角色模块
export namespace SysRole {
  export interface ReqGetRoleParams extends ReqPage {
    name?: string
  }
  export interface ResRoleList {
    id: number
    name: string
    remark: string
    menuIds: number[]
    createTime: string
  }
  export interface ReqEditRoleParams {
    id?: number
    name: string
    remark: string
    menuIds: number[]
  }
}

// * 菜单模块
export namespace SysMenu {
  export interface ReqLoginForm {
    account: string
    password: string
  }
  export interface ResMenuList {
    title: string
    id: number
    pid: number
    path: string
    name: string
    icon: string
    component?: string
    type: 'MENU_DIR' | 'MENU' | 'BUTTON'
    openType: 'TAB' | 'URL'
    url?: string
    auth?: string
    keepalive: boolean
    sort: number
    parentName: String
    children: ResMenuList[]
    hide?: boolean
  }
}

// * 文件上传模块
export namespace Upload {
  export interface ResFileUrl {
    fileUrl: string
  }
}

export namespace Forum {
  export interface Post {
    nickname: string
  }
}

export interface TradeArray {
  timeList: string[]
  countList?: number[]
}

// * 新增：客户模块
export namespace Customer {
  export interface CustomerVO {
    id: number
    name: string
    phone: string
    email?: string
    level?: number
    source?: number
    address?: string
    followStatus?: number
    nextFollowStatus?: string
    remark?: string
    createrId?: number
    createrName?: string
    isPublic?: number
    ownerId?: number
    ownerName?: string
    isKeyDecisionMaker?: number
    gender?: number
    dealCount?: number
    createTime?: string
    // 新增部门信息字段
    ownerDeptId?: number
    ownerDeptName?: string
  }

  export interface CustomerQuery extends ReqPage {
    name?: string
    phone?: string
    level?: number
    source?: number
    followStatus?: number
    isPublic?: number
  }

  export interface CustomerPageResult {
    records: CustomerVO[]
    total: number
  }
}

// * 新增：部门模块
export namespace Department {
  export interface DepartmentVO {
    id: number
    name: string
    parentId: number
    parentIds?: string
    level?: number
    children?: DepartmentVO[]
  }

  export interface DepartmentQuery extends ReqPage {
    name?: string
  }

  export interface DepartmentPageResult {
    records: DepartmentVO[]
    total: number
  }
}
