/**
 * 演练场预设（与 0.24 上游能力同步）。
 * 说明：这些 Spec 由 Playground 组件直接导入，不经过外层渲染器的参数表达式求值。
 */

/** 01 · 数据仪表盘：$template 状态插值 */
export const presetDashboard = {
  root: "root",
  state: {
    dashboard: {
      revenue: "¥ 128,430",
      growth: "+18.2%",
      activeUsers: "8,192",
    },
  },
  elements: {
    root: {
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
      type: "Grid",
      props: { columns: 3, gap: "md" },
      children: ["m1", "m2", "m3"],
    },
    m1: {
      type: "Stack",
      props: { direction: "vertical", gap: "none" },
      children: ["m1a", "m1b"],
    },
    m1a: { type: "Text", props: { text: "今日总收入", variant: "caption" } },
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

/** 02 · 交互与条件可见性：$bindState + visible */
export const presetInteractive = {
  root: "root",
  state: {
    form: { notify: true, user: "张工程师", plan: "Enterprise" },
  },
  elements: {
    root: {
      type: "Stack",
      props: { direction: "vertical", gap: "md" },
      children: ["card", "hint"],
    },
    card: {
      type: "Card",
      props: {
        title: "系统通知与权限",
        description: "切换开关——下方提示根据 visible 条件动态挂载 / 卸载",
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
          $template: "当前订阅等级：${/form/plan}。异常报警将在 10 秒内推送到企业微信。",
        },
        type: "success",
      },
      visible: { $state: "/form/notify" },
    },
    hint: {
      type: "Alert",
      props: {
        title: "条件渲染",
        message:
          "visible 监听 /form/notify 的真假：关闭开关，上方提示会被渲染器直接卸载。",
        type: "info",
      },
    },
  },
};

/** 03 · 配置表单：$bindState 双向绑定 */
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
        description: "所有输入通过 $bindState 双向写回状态模型",
      },
      children: ["i1", "i2", "i3", "t", "row"],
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
    t: {
      type: "Text",
      props: {
        text: { $template: "将把密钥绑定到 ${/auth/username}（${/auth/email}）" },
        variant: "muted",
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

/** 04 · 过滤列表：repeat + 容器级 $item 条件 + $bindItem */
export const presetFilteredList = {
  root: "root",
  state: {
    tasks: [
      { id: "t1", title: "翻译 TUI 文档", status: "todo", done: false },
      { id: "t2", title: "补齐 0.24 新 API", status: "todo", done: true },
      { id: "t3", title: "发布中文站", status: "done", done: true },
    ],
  },
  elements: {
    root: {
      type: "Stack",
      props: { direction: "vertical", gap: "md" },
      children: ["banner", "list"],
    },
    banner: {
      type: "Alert",
      props: {
        title: "容器级 $item 过滤",
        message:
          "repeat 容器上的 visible 只渲染 /tasks 中 status === \"todo\" 的项，第 3 项被跳过。",
        type: "info",
      },
    },
    list: {
      type: "Stack",
      props: { direction: "vertical", gap: "sm" },
      repeat: { statePath: "/tasks", key: "id" },
      visible: { $item: "status", eq: "todo" },
      children: ["task"],
    },
    task: {
      type: "Card",
      props: {
        title: { $item: "title" },
        description: "在 React 渲染器中按当前项作用域求值 $item 与 $bindItem",
      },
      children: ["done"],
    },
    done: {
      type: "Checkbox",
      props: {
        label: "标记为已完成",
        name: "done",
        checked: { $bindItem: "done" },
      },
    },
  },
};

export const playgroundPresets = [
  {
    id: "dashboard",
    label: "数据仪表盘",
    hint: "$template",
    icon: "LayoutGrid",
    spec: presetDashboard,
  },
  {
    id: "interactive",
    label: "条件显隐",
    hint: "visible",
    icon: "ToggleLeft",
    spec: presetInteractive,
  },
  {
    id: "form",
    label: "配置表单",
    hint: "$bindState",
    icon: "Sliders",
    spec: presetForm,
  },
  {
    id: "filtered",
    label: "过滤列表",
    hint: "repeat + $item",
    icon: "ListChecks",
    spec: presetFilteredList,
  },
];
