<script setup lang="ts">
import { computed } from 'vue'
import { mockPatientKeyPoints } from './mock'
import type { PatientKeyPointsData, TimelineNodeType } from './types'

const props = withDefaults(
  defineProps<{
    data?: PatientKeyPointsData
    title?: string
  }>(),
  {
    title: '患者关键节点时间轴',
  },
)

const timelineData = computed(() => props.data ?? mockPatientKeyPoints)

const patientMeta = computed(() => {
  const patient = timelineData.value.patient

  return [
    { label: '性别', value: patient.sex },
    { label: '年龄', value: `${patient.age}岁` },
    { label: '出生日期', value: patient.birthDate },
    { label: '患者ID', value: patient.patientCode },
  ]
})

const visitTotal = computed(() => timelineData.value.patientTimelineList.length)

const nodeTotal = computed(() =>
  timelineData.value.patientTimelineList.reduce((total, visit) => total + visit.detailList.length, 0),
)

const nodeClassMap: Record<TimelineNodeType, string> = {
  admission: 'is-danger',
  diagnosis: 'is-primary',
  transfer: 'is-warning',
  surgery: 'is-purple',
  discharge: 'is-success',
}

function getNodeClass(type: TimelineNodeType) {
  return nodeClassMap[type]
}

function formatDate(value: string) {
  return formatDateTime(value).slice(0, 10)
}

function formatDateTime(value: string) {
  const date = new Date(value.replace(/-/g, '/'))

  if (Number.isNaN(date.getTime())) {
    return value || '-'
  }

  const pad = (num: number) => String(num).padStart(2, '0')

  return [
    date.getFullYear(),
    pad(date.getMonth() + 1),
    pad(date.getDate()),
  ].join('.') + ` ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}
</script>

<template>
  <section class="patient-key-points">
    <header class="patient-header">
      <div class="patient-title-block">
        <p class="section-label">患者概览</p>
        <h1>{{ timelineData.patient.name }}</h1>
        <div class="patient-meta">
          <span v-for="meta in patientMeta" :key="meta.label">
            {{ meta.label }}：{{ meta.value }}
          </span>
        </div>
      </div>

      <div class="patient-stats" aria-label="患者关键节点统计">
        <div>
          <strong>{{ visitTotal }}</strong>
          <span>次就诊</span>
        </div>
        <div>
          <strong>{{ nodeTotal }}</strong>
          <span>个节点</span>
        </div>
      </div>
    </header>

    <div class="timeline-panel">
      <div class="timeline-toolbar">
        <div>
          <h2>{{ title }}</h2>
          <p>
            统计时间：{{ formatDate(timelineData.startTime) }} - {{ formatDate(timelineData.endTime) }}
          </p>
        </div>
      </div>

      <div class="visit-list" aria-label="患者关键节点时间轴">
        <article
          v-for="visit in timelineData.patientTimelineList"
          :key="visit.id"
          class="visit-column"
        >
          <div class="visit-period">
            <strong>{{ formatDate(visit.admissionTime) }} 至 {{ formatDate(visit.dischargeTime) }}</strong>
            <span>{{ visit.department }}</span>
          </div>

          <div class="node-list">
            <div
              v-for="(node, nodeIndex) in visit.detailList"
              :key="node.id"
              class="timeline-node"
            >
              <div class="node-line" aria-hidden="true">
                <span class="node-dot"></span>
                <span
                  v-if="nodeIndex < visit.detailList.length - 1"
                  class="node-tail"
                ></span>
              </div>

              <div class="node-card">
                <div class="node-heading">
                  <span class="node-tag" :class="getNodeClass(node.type)">
                    {{ node.name }}
                  </span>
                  <time>{{ formatDateTime(node.time) }}</time>
                </div>

                <dl class="node-fields">
                  <div v-for="field in node.fields" :key="field.label">
                    <dt>{{ field.label }}：</dt>
                    <dd>{{ field.value }}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.patient-key-points {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  height: 100%;
  min-height: 0;
  padding: 16px;
  overflow: hidden;
  box-sizing: border-box;
  color: #303133;
  background: #f5f7fa;
}

.patient-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 16px 20px;
  background: #fff;
  border: 1px solid #ebeef5;
  border-radius: 6px;
}

.patient-title-block {
  min-width: 0;
}

.section-label {
  margin: 0 0 4px;
  color: #909399;
  font-size: 13px;
  line-height: 20px;
}

h1,
h2,
p {
  margin: 0;
}

h1 {
  color: #1f2d3d;
  font-size: 22px;
  font-weight: 600;
  line-height: 30px;
}

.patient-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
  margin-top: 8px;
  color: #606266;
  font-size: 14px;
  line-height: 22px;
}

.patient-stats {
  display: flex;
  flex: 0 0 auto;
  gap: 12px;
}

.patient-stats > div {
  min-width: 86px;
  padding: 10px 14px;
  text-align: center;
  background: #f7f9fc;
  border: 1px solid #ebeef5;
  border-radius: 6px;
}

.patient-stats strong {
  display: block;
  color: #1f2d3d;
  font-size: 22px;
  line-height: 26px;
}

.patient-stats span {
  color: #909399;
  font-size: 13px;
  line-height: 20px;
}

.timeline-panel {
  display: flex;
  flex: 1;
  min-height: 0;
  flex-direction: column;
  background: #fff;
  border: 1px solid #ebeef5;
  border-radius: 6px;
  overflow: hidden;
}

.timeline-toolbar {
  flex: 0 0 auto;
  padding: 14px 16px 10px;
  border-bottom: 1px solid #ebeef5;
}

.timeline-toolbar h2 {
  color: #606266;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
}

.timeline-toolbar p {
  margin-top: 2px;
  color: #909399;
  font-size: 14px;
  line-height: 22px;
}

.visit-list {
  display: flex;
  flex: 1;
  min-height: 0;
  gap: 12px;
  padding: 0 12px 12px;
  overflow-x: auto;
  overflow-y: hidden;
}

.visit-list::-webkit-scrollbar,
.node-list::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

.visit-list::-webkit-scrollbar-track,
.node-list::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 10px;
}

.visit-list::-webkit-scrollbar-thumb,
.node-list::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}

.visit-list::-webkit-scrollbar-thumb:hover,
.node-list::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

.visit-column {
  display: flex;
  flex: 0 0 400px;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  background: #fff;
  border-right: 1px solid #ebeef5;
}

.visit-column:last-child {
  border-right: 0;
}

.visit-period {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 56px;
  padding: 6px 12px;
  background: #fff;
  border-bottom: 1px solid #e4e7ed;
  box-sizing: border-box;
}

.visit-period strong {
  color: #606266;
  font-size: 14px;
  font-weight: 500;
  line-height: 22px;
}

.visit-period span {
  color: #909399;
  font-size: 13px;
  line-height: 18px;
}

.node-list {
  flex: 1;
  min-height: 0;
  padding: 12px 12px 20px;
  overflow-x: hidden;
  overflow-y: auto;
}

.timeline-node {
  display: flex;
  align-items: stretch;
}

.timeline-node:hover .node-dot {
  background: #fff;
  border-color: #409eff;
}

.timeline-node:hover .node-card {
  background: #fff;
  box-shadow: 0 6px 18px rgba(31, 45, 61, 0.08);
}

.node-line {
  display: flex;
  flex: 0 0 24px;
  flex-direction: column;
  align-items: center;
  padding-top: 7px;
}

.node-dot {
  width: 12px;
  height: 12px;
  margin: 6px;
  background: #e4e7ed;
  border: 1px solid transparent;
  border-radius: 50%;
  box-sizing: border-box;
  transition: all 0.2s ease;
}

.node-tail {
  width: 1px;
  flex: 1;
  background: #e4e7ed;
}

.node-card {
  flex: 1;
  min-width: 0;
  margin-bottom: 12px;
  padding: 8px;
  background: #f7f9fc;
  border-radius: 6px;
  transition: background 0.2s ease, box-shadow 0.2s ease;
}

.node-heading {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.node-tag {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  min-width: 40px;
  height: 20px;
  padding: 0 8px;
  color: #fff;
  font-size: 12px;
  line-height: 20px;
  border-radius: 4px;
  box-sizing: border-box;
}

.node-tag.is-danger {
  background: #f56c6c;
}

.node-tag.is-primary {
  background: #409eff;
}

.node-tag.is-warning {
  background: #e6a23c;
}

.node-tag.is-purple {
  background: #8e6cef;
}

.node-tag.is-success {
  background: #67c23a;
}

.node-heading time {
  min-width: 0;
  color: #909399;
  font-size: 14px;
  line-height: 22px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.node-fields {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0;
}

.node-fields div {
  display: flex;
  color: #606266;
  font-size: 14px;
  line-height: 22px;
}

.node-fields dt {
  flex: 0 0 auto;
  color: #606266;
  font-weight: 400;
}

.node-fields dd {
  min-width: 0;
  margin: 0;
  color: #303133;
  word-break: break-word;
}

@media (max-width: 900px) {
  .patient-header {
    align-items: stretch;
    flex-direction: column;
  }

  .patient-stats {
    width: 100%;
  }

  .patient-stats > div {
    flex: 1;
  }

  .visit-column {
    flex-basis: min(360px, calc(100vw - 56px));
  }
}
</style>
