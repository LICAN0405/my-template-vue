import type { PatientKeyPointsData } from './types'

export const mockPatientKeyPoints: PatientKeyPointsData = {
  startTime: '2026-01-05 09:20:00',
  endTime: '2026-04-18 14:20:00',
  patient: {
    name: '李明',
    sex: '男',
    birthDate: '1968-08-12',
    patientCode: 'P202603190018',
    age: 57,
  },
  patientTimelineList: [
    {
      id: 'visit-001',
      admissionTime: '2026-01-05 09:20:00',
      dischargeTime: '2026-01-22 11:30:00',
      department: '重症医学科',
      detailList: [
        {
          id: 'node-001-1',
          name: '入院',
          type: 'admission',
          time: '2026-01-05 09:20:00',
          fields: [
            { label: '入院科室', value: '急诊重症监护病区' },
            { label: '入院诊断', value: '重症肺炎、I 型呼吸衰竭、感染性休克' },
            { label: '入院方式', value: '急诊转入，气管插管后机械通气' },
          ],
        },
        {
          id: 'node-001-2',
          name: '诊断',
          type: 'diagnosis',
          time: '2026-01-06 14:45:00',
          fields: [
            { label: '主要诊断', value: 'ARDS，中度；脓毒症相关急性肾损伤' },
            { label: '关键检查', value: 'PCT 18.6 ng/mL，乳酸 3.8 mmol/L，PaO2/FiO2 142' },
          ],
        },
        {
          id: 'node-001-3',
          name: '转科',
          type: 'transfer',
          time: '2026-01-12 10:10:00',
          fields: [
            { label: '转出科室', value: '急诊 ICU' },
            { label: '转入科室', value: '综合 ICU' },
            { label: '转科原因', value: '循环稳定后继续呼吸支持及感染控制' },
          ],
        },
        {
          id: 'node-001-4',
          name: '诊断',
          type: 'diagnosis',
          time: '2026-01-16 08:35:00',
          fields: [
            { label: '复查结果', value: '胸部 CT 提示双肺渗出较前吸收，少量胸腔积液' },
            { label: '感染指标', value: 'PCT 降至 2.1 ng/mL，白细胞 11.2 x10^9/L' },
            { label: '治疗调整', value: '抗感染方案降阶梯，逐步下调呼吸机支持参数' },
          ],
        },
        {
          id: 'node-001-5',
          name: '离院',
          type: 'discharge',
          time: '2026-01-22 11:30:00',
          fields: [
            { label: '离院方式', value: '转普通病房' },
            { label: '离院状态', value: '拔除气管导管，鼻导管吸氧，生命体征平稳' },
          ],
        },
      ],
    },
    {
      id: 'visit-001-follow',
      admissionTime: '2026-01-26 10:15:00',
      dischargeTime: '2026-01-29 16:20:00',
      department: '感染科',
      detailList: [
        {
          id: 'node-001-follow-1',
          name: '入院',
          type: 'admission',
          time: '2026-01-26 10:15:00',
          fields: [
            { label: '入院科室', value: '感染科' },
            { label: '入院原因', value: 'ICU 转出后继续抗感染治疗及肝肾功能监测' },
          ],
        },
        {
          id: 'node-001-follow-2',
          name: '诊断',
          type: 'diagnosis',
          time: '2026-01-27 09:10:00',
          fields: [
            { label: '主要问题', value: '肺部感染恢复期，低蛋白血症，轻度贫血' },
            { label: '营养评估', value: '白蛋白 30 g/L，建议高蛋白饮食及肠内营养补充' },
          ],
        },
        {
          id: 'node-001-follow-3',
          name: '离院',
          type: 'discharge',
          time: '2026-01-29 16:20:00',
          fields: [
            { label: '离院方式', value: '出院' },
            { label: '离院状态', value: '体温正常，咳痰减少，可室内缓慢活动' },
            { label: '医嘱', value: '完成口服抗感染疗程，1 周后复查血常规及肝肾功能' },
          ],
        },
      ],
    },
    {
      id: 'visit-002',
      admissionTime: '2026-02-08 16:05:00',
      dischargeTime: '2026-02-24 10:00:00',
      department: '心外 ICU',
      detailList: [
        {
          id: 'node-002-1',
          name: '入院',
          type: 'admission',
          time: '2026-02-08 16:05:00',
          fields: [
            { label: '入院科室', value: '心外 ICU' },
            { label: '入院诊断', value: '冠状动脉粥样硬化性心脏病，三支病变' },
          ],
        },
        {
          id: 'node-002-2',
          name: '手术',
          type: 'surgery',
          time: '2026-02-10 08:30:00',
          fields: [
            { label: '手术名称', value: '冠状动脉旁路移植术 CABG' },
            { label: '麻醉方式', value: '全身麻醉' },
            { label: '术后去向', value: '带气管插管返回心外 ICU' },
          ],
        },
        {
          id: 'node-002-3',
          name: '诊断',
          type: 'diagnosis',
          time: '2026-02-14 09:00:00',
          fields: [
            { label: '并发症评估', value: '术后低心排综合征风险，持续血流动力学监测' },
            { label: '治疗重点', value: '容量管理、抗凝调整、早期康复' },
          ],
        },
        {
          id: 'node-002-4',
          name: '转科',
          type: 'transfer',
          time: '2026-02-18 15:30:00',
          fields: [
            { label: '转出科室', value: '心外 ICU' },
            { label: '转入科室', value: '心脏康复病区' },
            { label: '转科原因', value: '循环稳定，需继续切口护理、抗凝管理及康复训练' },
          ],
        },
        {
          id: 'node-002-5',
          name: '离院',
          type: 'discharge',
          time: '2026-02-24 10:00:00',
          fields: [
            { label: '离院方式', value: '出院随访' },
            { label: '医嘱', value: '心内科门诊复诊，规律服药，监测 INR' },
          ],
        },
      ],
    },
    {
      id: 'visit-003',
      admissionTime: '2026-03-10 12:40:00',
      dischargeTime: '2026-03-19 15:10:00',
      department: '呼吸与危重症医学科',
      detailList: [
        {
          id: 'node-003-1',
          name: '入院',
          type: 'admission',
          time: '2026-03-10 12:40:00',
          fields: [
            { label: '入院科室', value: '呼吸与危重症医学科' },
            { label: '入院原因', value: '反复发热咳痰，活动后气促加重' },
          ],
        },
        {
          id: 'node-003-2',
          name: '诊断',
          type: 'diagnosis',
          time: '2026-03-11 17:25:00',
          fields: [
            { label: '主要诊断', value: '慢性阻塞性肺疾病急性加重，肺部感染' },
            { label: '病原学', value: '痰培养提示铜绿假单胞菌阳性' },
          ],
        },
        {
          id: 'node-003-3',
          name: '诊断',
          type: 'diagnosis',
          time: '2026-03-15 10:05:00',
          fields: [
            { label: '肺功能评估', value: 'FEV1/FVC 52%，提示中重度通气功能障碍' },
            { label: '氧疗评估', value: '静息 SpO2 93%，活动后降至 88%' },
            { label: '治疗重点', value: '支气管舒张剂雾化、排痰训练、家庭氧疗宣教' },
          ],
        },
        {
          id: 'node-003-4',
          name: '离院',
          type: 'discharge',
          time: '2026-03-19 15:10:00',
          fields: [
            { label: '离院方式', value: '出院' },
            { label: '随访计划', value: '2 周后呼吸专科门诊复诊，继续家庭氧疗评估' },
          ],
        },
      ],
    },
    {
      id: 'visit-004',
      admissionTime: '2026-03-26 18:30:00',
      dischargeTime: '2026-04-03 09:45:00',
      department: '肾内科',
      detailList: [
        {
          id: 'node-004-1',
          name: '入院',
          type: 'admission',
          time: '2026-03-26 18:30:00',
          fields: [
            { label: '入院科室', value: '肾内科病区' },
            { label: '入院原因', value: '少尿、水肿 2 天，复查肌酐升高' },
            { label: '既往情况', value: '近期多次重症感染及手术后恢复期' },
          ],
        },
        {
          id: 'node-004-2',
          name: '诊断',
          type: 'diagnosis',
          time: '2026-03-27 11:00:00',
          fields: [
            { label: '主要诊断', value: '急性肾损伤恢复期波动，容量负荷过重' },
            { label: '关键检查', value: 'Scr 182 umol/L，尿蛋白 (+)，BNP 860 pg/mL' },
          ],
        },
        {
          id: 'node-004-3',
          name: '转科',
          type: 'transfer',
          time: '2026-03-29 14:20:00',
          fields: [
            { label: '转出科室', value: '肾内科病区' },
            { label: '转入科室', value: '综合内科' },
            { label: '转科原因', value: '尿量恢复，需继续多系统慢病管理' },
          ],
        },
        {
          id: 'node-004-4',
          name: '离院',
          type: 'discharge',
          time: '2026-04-03 09:45:00',
          fields: [
            { label: '离院方式', value: '出院随访' },
            { label: '离院状态', value: '尿量稳定，水肿减轻，肌酐降至 126 umol/L' },
            { label: '随访计划', value: '肾内科 2 周后复诊，记录每日体重和尿量' },
          ],
        },
      ],
    },
    {
      id: 'visit-005',
      admissionTime: '2026-04-12 08:50:00',
      dischargeTime: '2026-04-18 14:20:00',
      department: '康复医学科',
      detailList: [
        {
          id: 'node-005-1',
          name: '入院',
          type: 'admission',
          time: '2026-04-12 08:50:00',
          fields: [
            { label: '入院科室', value: '康复医学科' },
            { label: '入院原因', value: '重症后肌力下降，步行耐量差，需系统康复训练' },
          ],
        },
        {
          id: 'node-005-2',
          name: '诊断',
          type: 'diagnosis',
          time: '2026-04-13 09:40:00',
          fields: [
            { label: '功能评估', value: 'MRC 肌力评分 42 分，6 分钟步行距离 180 米' },
            { label: '康复目标', value: '提升下肢耐力、改善呼吸肌训练依从性、降低再入院风险' },
          ],
        },
        {
          id: 'node-005-3',
          name: '诊断',
          type: 'diagnosis',
          time: '2026-04-16 15:15:00',
          fields: [
            { label: '阶段评估', value: '可独立床椅转移，步行距离提升至 320 米' },
            { label: '治疗调整', value: '增加阻力训练，继续呼吸训练器每日 3 次' },
          ],
        },
        {
          id: 'node-005-4',
          name: '离院',
          type: 'discharge',
          time: '2026-04-18 14:20:00',
          fields: [
            { label: '离院方式', value: '居家康复' },
            { label: '离院状态', value: '生活自理能力改善，活动后轻度气促' },
            { label: '随访计划', value: '4 周后康复门诊评估运动处方执行情况' },
          ],
        },
      ],
    },
  ],
}
