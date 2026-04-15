import type en from './en';

const zh: Record<keyof typeof en, string> = {
  // App
  'app.title': '我的待办',

  // Header
  'header.search.placeholder': '搜索待办事项...',

  // Theme
  'theme.light': '亮色',
  'theme.dark': '暗色',

  // Language
  'lang.en': 'EN',
  'lang.zh': 'CN',

  // Priority
  'priority.high': '高',
  'priority.medium': '中',
  'priority.low': '低',

  // Todo Input
  'input.placeholder': '有什么需要做的？',
  'input.add': '添加',

  // Todo Item
  'todo.edit': '编辑',
  'todo.delete': '删除',
  'todo.save': '保存',
  'todo.cancel': '取消',

  // Empty State
  'empty.title': '暂无待办',
  'empty.description': '添加第一个待办事项开始吧',
  'empty.noResults': '没有匹配的待办',
  'empty.noResultsDescription': '试试其他搜索词',

  // Dashboard
  'dashboard.title': '数据看板',
  'dashboard.total': '总计',
  'dashboard.completed': '已完成',
  'dashboard.pending': '待完成',
  'dashboard.completionRate': '完成率',
  'dashboard.priorityDistribution': '优先级分布',

  // Confirm Dialog
  'confirm.deleteTitle': '删除待办',
  'confirm.deleteMessage': '确定要删除这个待办事项吗？此操作无法撤销。',
  'confirm.delete': '删除',
  'confirm.cancel': '取消',
};

export default zh;
