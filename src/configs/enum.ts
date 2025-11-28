type EnumInfo = {
  value: any
  label: string
}

export enum CustomerLevel {
  ORDINARY_CUSTOMER,
  PREMIUM_CUSTOMER,
  KEY_CUSTOMER,
  OTHER
}

export enum CustomerSource {
  PERSONAL_RESOURCE,
  CUSTOMER_REFERRAL,
  OFFICIAL_WEBSITE,
  OFFICIAL_ACCOUNT,
  DOUYIN,
  XIAOHONGSHU,
  OTHER
}

export enum Gender {
  MALE,
  FEMALE,
  SECRET
}

export enum FollowUpStatus {
  NEW_CUSTOMER,
  WAITING_FOR_COMMUNICATION,
  INTERESTED,
  CONVERTED_TO_OPPORTUNITY,
  INVALID
}

export enum IntoPublicSeaStatus {
  NOT_INTO_PUBLIC_SEA,
  INTO_PUBLIC_SEA
}

export enum IsKeyDecisionMaker {
  YES,
  NO
}

export enum ProductStatus {
  INITIALIZING = 0,
  ONLINE = 1,
  OFFLINE = 2
}

export enum ContractStatus {
  INITIALIZING,
  UNDER_REVIEW,
  APPROVED,
  REJECTED
}

export enum LeadStatus {
  NOT_CONVERTED,
  CONVERTED,
  INVALID
}

export enum FollowUpMethod {
  PHONE,
  VISIT,
  WECHAT,
  SMS
}

export enum BusinessType {
  OTHER,
  SELECT,
  INSERT_OR_UPDATE,
  DELETE,
  GRANT,
  EXPORT,
  IMPORT,
  FORCE,
  CLEAN
}

export enum BusinessStatus {
  SUCCESS,
  FAIL
}

export enum ApprovalStatus {
  INITIAL = 0, // 初始化
  APPROVED = 1, // 同意
  REJECTED = 2 // 拒绝
}

export enum ApprovalType {
  CONTRACT = 0, // 合同审核
  PAYMENT = 1 // 回款审核
}

export const ApprovalStatusList: { [key in ApprovalStatus]: EnumInfo } = {
  [ApprovalStatus.INITIAL]: { value: 0, label: '初始化' },
  [ApprovalStatus.APPROVED]: { value: 1, label: '同意' },
  [ApprovalStatus.REJECTED]: { value: 2, label: '拒绝' }
}

export const ApprovalTypeList: { [key in ApprovalType]: EnumInfo } = {
  [ApprovalType.CONTRACT]: { value: 0, label: '合同审核' },
  [ApprovalType.PAYMENT]: { value: 1, label: '回款审核' }
}

export const BusinessTypeList: { [key in BusinessType]: EnumInfo } = {
  [BusinessType.OTHER]: { value: 0, label: '其他' },
  [BusinessType.SELECT]: { value: 1, label: '查询' },
  [BusinessType.INSERT_OR_UPDATE]: { value: 2, label: '新增或修改' },
  [BusinessType.DELETE]: { value: 3, label: '删除' },
  [BusinessType.GRANT]: { value: 4, label: '授权' },
  [BusinessType.EXPORT]: { value: 5, label: '导出' },
  [BusinessType.IMPORT]: { value: 6, label: '导入' },
  [BusinessType.FORCE]: { value: 7, label: '强退' },
  [BusinessType.CLEAN]: { value: 8, label: '清空数据' }
}

export const BusinessStatusList: { [key in BusinessStatus]: EnumInfo } = {
  [BusinessStatus.SUCCESS]: { value: 0, label: '成功' },
  [BusinessStatus.FAIL]: { value: 1, label: '失败' }
}

export const CustomerLevelList: { [key in CustomerLevel]: EnumInfo } = {
  [CustomerLevel.ORDINARY_CUSTOMER]: { value: 0, label: '普通客户' },
  [CustomerLevel.PREMIUM_CUSTOMER]: { value: 1, label: '优质客户' },
  [CustomerLevel.KEY_CUSTOMER]: { value: 2, label: '重点客户' },
  [CustomerLevel.OTHER]: { value: 3, label: '其他' }
}

export const CustomerSourceList: { [key in CustomerSource]: EnumInfo } = {
  [CustomerSource.PERSONAL_RESOURCE]: { value: 0, label: '个人资源' },
  [CustomerSource.CUSTOMER_REFERRAL]: { value: 1, label: '客户介绍' },
  [CustomerSource.OFFICIAL_WEBSITE]: { value: 2, label: '官网咨询' },
  [CustomerSource.OFFICIAL_ACCOUNT]: { value: 3, label: '公众号' },
  [CustomerSource.DOUYIN]: { value: 4, label: '抖音' },
  [CustomerSource.XIAOHONGSHU]: { value: 5, label: '小红书' },
  [CustomerSource.OTHER]: { value: 6, label: '其他' }
}

export const FollowUpStatusList: { [key in FollowUpStatus]: EnumInfo } = {
  [FollowUpStatus.NEW_CUSTOMER]: { value: 0, label: '新客' },
  [FollowUpStatus.WAITING_FOR_COMMUNICATION]: { value: 1, label: '待再次沟通' },
  [FollowUpStatus.INTERESTED]: { value: 2, label: '有意向' },
  [FollowUpStatus.CONVERTED_TO_OPPORTUNITY]: { value: 3, label: '转入商机' },
  [FollowUpStatus.INVALID]: { value: 4, label: '无效' }
}

export const IntoPublicSeaStatusList: { [key in IntoPublicSeaStatus]: EnumInfo } = {
  [IntoPublicSeaStatus.NOT_INTO_PUBLIC_SEA]: { value: 0, label: '未转入公海' },
  [IntoPublicSeaStatus.INTO_PUBLIC_SEA]: { value: 1, label: '已转入公海' }
}

export const GenderList: { [key in Gender]: EnumInfo } = {
  [Gender.MALE]: { value: 0, label: '男' },
  [Gender.FEMALE]: { value: 1, label: '女' },
  [Gender.SECRET]: { value: 2, label: '保密' }
}

export const IsKeyDecisionMakerList: { [key in IsKeyDecisionMaker]: EnumInfo } = {
  [IsKeyDecisionMaker.YES]: { value: 0, label: '是' },
  [IsKeyDecisionMaker.NO]: { value: 1, label: '否' }
}

export const ProductStatusList: { [key in ProductStatus]: EnumInfo } = {
  [ProductStatus.INITIALIZING]: { value: 0, label: '初始化' },
  [ProductStatus.ONLINE]: { value: 1, label: '上架' },
  [ProductStatus.OFFLINE]: { value: 2, label: '下架' }
}

export const ContractStatusList: { [key in ContractStatus]: EnumInfo } = {
  [ContractStatus.INITIALIZING]: { value: 0, label: '初始化' },
  [ContractStatus.UNDER_REVIEW]: { value: 1, label: '审核中' },
  [ContractStatus.APPROVED]: { value: 2, label: '审核通过' },
  [ContractStatus.REJECTED]: { value: 3, label: '审核未通过' }
}

export const LeadStatusList: { [key in LeadStatus]: EnumInfo } = {
  [LeadStatus.NOT_CONVERTED]: { value: 0, label: '未转化成客户' },
  [LeadStatus.CONVERTED]: { value: 1, label: '已转化为客户' },
  [LeadStatus.INVALID]: { value: 2, label: '无用线索' }
}

export const FollowUpMethodList: { [key in FollowUpMethod]: EnumInfo } = {
  [FollowUpMethod.PHONE]: { value: 0, label: '电话' },
  [FollowUpMethod.SMS]: { value: 1, label: '短信' },
  [FollowUpMethod.VISIT]: { value: 2, label: '上门拜访' },
  [FollowUpMethod.WECHAT]: { value: 3, label: '微信' }
}
