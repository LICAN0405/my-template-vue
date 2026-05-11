export type TimelineNodeType = 'admission' | 'diagnosis' | 'transfer' | 'surgery' | 'discharge'

export interface TimelineField {
  label: string
  value: string
}

export interface TimelineNode {
  id: string
  name: string
  type: TimelineNodeType
  time: string
  fields: TimelineField[]
}

export interface PatientVisitTimeline {
  id: string
  admissionTime: string
  dischargeTime: string
  department: string
  detailList: TimelineNode[]
}

export interface PatientProfile {
  name: string
  sex: string
  birthDate: string
  patientCode: string
  age: number
}

export interface PatientKeyPointsData {
  startTime: string
  endTime: string
  patient: PatientProfile
  patientTimelineList: PatientVisitTimeline[]
}
