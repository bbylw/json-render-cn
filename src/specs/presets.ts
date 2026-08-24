/**
 * 演练场预设。
 *
 * 注意：这些 Spec 不能作为 Playground 组件的 props 传入——
 * 外层渲染器会递归解析 props 中的所有表达式（$template / $bindState / $state），
 * 用外层（空）状态模型提前求值，导致嵌套 Spec 被破坏。
 * 因此由 Playground 组件直接导入使用。
 */

/** 预设一：数据仪表盘（$template 状态插值） */
export const presetDashboard = {
  root: "stack",
  state: {
    dashboard: {
      revenue: "¥ 128,430",
      growth: "+18.2%",
      activeUsers: "8,192",
      systemStatus: "运行平稳",
    },
  },
  elements: {
    stack: {
      type: "Stack",
      props: { direction: "vertical", gap: "md" },
      children: ["card", "row"],
    },
    card: {
      type: "Card",
      props: {
        title: "业务实时概览",
        description: "指标数值由 $template 从状态模型实时插值渲染",
      },
      children: ["grid"],
    },
    grid: {
      type: "ResponsiveGrid",
      props: { cols: "3" },
      children: ["m1", "m2", "m3"],
    },
    m1: {
      type: "Stack",
      props: { direction: "vertical", gap: "none" },
      children: ["m1a", "m1b"],
    },
    m1a: { type: "Text", props: { text: "今日总收入", variant: "muted" } },
    m1b: {
      type: "Text",
      props: { text: { $template: "${/dashboard/revenue}" }, variant: "lead" },
    },
    m2: {
      type: "Stack",
      props: { direction: "vertical", gap: "none" },
      children: ["m2a", "m2b"],
    },
    m2a: { type: "Text", props: { text: "活跃用户数", variant: "muted" } },
    m2b: {
      type: "Text",
      props: { text: { $template: "${/dashboard/activeUsers}" }, variant: "lead" },
    },
    m3: {
      type: "Stack",
      props: { direction: "vertical", gap: "none" },
      children: ["m3a", "m3b"],
    },
    m3a: { type: "Text", props: { text: "月环比增长", variant: "muted" } },
    m3b: {
      type: "Text",
      props: { text: { $template: "${/dashboard/growth}" }, variant: "lead" },
    },
    row: {
      type: "Stack",
      props: { direction: "horizontal", gap: "sm" },
      children: ["b1", "b2"],
    },
    b1: { type: "Button", props: { label: "导出报表", variant: "primary" } },
    b2: { type: "Button", props: { label: "刷新数据", variant: "secondary" } },
  },
};

/** 预设二：交互控制与条件可见性（$bindState + visible + $cond） */
export const presetInteractive = {
  root: "stack",
  state: {
    form: {
      notify: true,
      user: "张工程师",
      plan: "Enterprise",
      isVip: true,
    },
  },
  elements: {
    stack: {
      type: "Stack",
      props: { direction: "vertical", gap: "md" },
      children: ["card", "hint"],
    },
    card: {
      type: "Card",
      props: {
        title: "系统通知与权限配置",
        description: "切换开关——下方卡片根据 visible 条件动态显隐",
      },
      children: ["sw", "alert"],
    },
    sw: {
      type: "Switch",
      props: {
        label: "启用即时安全推送",
        name: "notify",
        checked: { $bindState: "/form/notify" },
      },
    },
    alert: {
      type: "Alert",
      props: {
        title: { $template: "已为 ${/form/user} 开启高级通知" },
        message: {
          $template: "当前订阅等级：${/form/plan}。所有异常报警将在 10 秒内推送到绑定的企业微信。",
        },
        type: "info",
      },
      visible: { $state: "/form/notify" },
    },
    hint: {
      type: "Alert",
      props: {
        title: "条件渲染原理解析",
        message:
          "当开关关闭时，上方卡片自动卸载隐藏；visible 属性监听 /form/notify 的真假状态。",
        type: "warning",
      },
    },
  },
};

/** 预设三：标准表单（$bindState 双向数据流） */
export const presetForm = {
  root: "card",
  state: {
    auth: {
      username: "antigravity",
      email: "developer@json-render.dev",
      role: "admin",
    },
  },
  elements: {
    card: {
      type: "Card",
      props: {
        title: "开发者接入凭证",
        description: "所有表单输入通过 $bindState 自动双向绑定到状态模型",
      },
      children: ["i1", "i2", "i3", "row"],
    },
    i1: {
      type: "Input",
      props: {
        label: "项目标识 (App ID)",
        name: "username",
        type: "text",
        value: { $bindState: "/auth/username" },
      },
    },
    i2: {
      type: "Input",
      props: {
        label: "管理员邮箱",
        name: "email",
        type: "email",
        value: { $bindState: "/auth/email" },
      },
    },
    i3: {
      type: "Input",
      props: {
        label: "访问密钥 (API Key)",
        name: "apikey",
        type: "password",
        placeholder: "sk-json-render-live-key...",
      },
    },
    row: {
      type: "Stack",
      props: { direction: "horizontal", gap: "sm" },
      children: ["b1", "b2"],
    },
    b1: { type: "Button", props: { label: "保存配置", variant: "primary" } },
    b2: { type: "Button", props: { label: "重置", variant: "secondary" } },
  },
};

export const playgroundPresets = [
  { label: "数据仪表盘 ($template)", spec: presetDashboard },
  { label: "交互与条件显隐 (visible)", spec: presetInteractive },
  { label: "配置表单 ($bindState)", spec: presetForm },
];
