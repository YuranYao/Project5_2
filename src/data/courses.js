import htmlCover from '../assets/covers/html.svg'
import cssCover from '../assets/covers/css.svg'
import jsCover from '../assets/covers/js.svg'
import pythonCover from '../assets/covers/python.svg'
import uiCover from '../assets/covers/ui.svg'
import colorCover from '../assets/covers/color.svg'
import typeCover from '../assets/covers/type.svg'
import iconCover from '../assets/covers/icon.svg'

export const categories = ['编程基础', '设计入门']

export const courses = [
  {
    id: 'html-intro',
    name: 'HTML 网页结构入门',
    instructor: '王老师',
    category: '编程基础',
    cover: htmlCover,
    description:
      '从零认识网页的骨架 HTML，学会用标签搭建标题、段落、图片与链接，写出你的第一个网页。',
    chapters: [
      {
        title: '第 1 章 认识 HTML',
        lessons: ['什么是 HTML', '开发工具准备', '我的第一个网页'],
      },
      {
        title: '第 2 章 常用标签',
        lessons: ['标题与段落', '图片与链接', '列表与表格'],
      },
      {
        title: '第 3 章 网页结构',
        lessons: ['语义化标签', '表单基础', '综合练习'],
      },
    ],
  },
  {
    id: 'css-basics',
    name: 'CSS 样式美化基础',
    instructor: '李老师',
    category: '编程基础',
    cover: cssCover,
    description:
      '学习用 CSS 为网页添加颜色、字体与布局，掌握选择器、盒模型与 Flex 布局的核心用法。',
    chapters: [
      {
        title: '第 1 章 CSS 入门',
        lessons: ['CSS 是什么', '三种引入方式', '选择器基础'],
      },
      {
        title: '第 2 章 样式属性',
        lessons: ['颜色与字体', '盒模型', '背景与边框'],
      },
      {
        title: '第 3 章 布局实战',
        lessons: ['Flex 布局', '常用布局案例', '响应式简介'],
      },
    ],
  },
  {
    id: 'js-basics',
    name: 'JavaScript 编程基础',
    instructor: '张老师',
    category: '编程基础',
    cover: jsCover,
    description:
      '掌握编程的核心概念：变量、条件、循环与函数，让网页真正“动起来”。',
    chapters: [
      {
        title: '第 1 章 编程入门',
        lessons: ['变量与数据类型', '运算符', '控制台调试'],
      },
      {
        title: '第 2 章 流程控制',
        lessons: ['条件判断', '循环结构', '数组与对象'],
      },
      {
        title: '第 3 章 函数与 DOM',
        lessons: ['函数定义与调用', 'DOM 操作', '事件处理'],
      },
    ],
  },
  {
    id: 'python-intro',
    name: 'Python 入门与实践',
    instructor: '赵老师',
    category: '编程基础',
    cover: pythonCover,
    description:
      '用简洁易读的 Python 快速上手编程，学会基础语法，并用小项目巩固所学。',
    chapters: [
      {
        title: '第 1 章 Python 起步',
        lessons: ['安装与环境', '变量与输入输出', '基础数据类型'],
      },
      {
        title: '第 2 章 控制与容器',
        lessons: ['条件与循环', '列表与字典', '字符串处理'],
      },
      {
        title: '第 3 章 小项目实战',
        lessons: ['函数与模块', '猜数字游戏', '简易记账本'],
      },
    ],
  },
  {
    id: 'ui-basics',
    name: 'UI 设计基础',
    instructor: '陈老师',
    category: '设计入门',
    cover: uiCover,
    description:
      '了解界面设计的基本原则，学习如何规划布局、组织信息，做出清晰好用的界面。',
    chapters: [
      {
        title: '第 1 章 设计认知',
        lessons: ['什么是 UI 设计', '设计流程', '常用工具'],
      },
      {
        title: '第 2 章 界面元素',
        lessons: ['按钮与表单', '导航与列表', '卡片设计'],
      },
      {
        title: '第 3 章 规范与协作',
        lessons: ['设计规范', '栅格系统', '标注与交付'],
      },
    ],
  },
  {
    id: 'color-theory',
    name: '色彩搭配原理',
    instructor: '林老师',
    category: '设计入门',
    cover: colorCover,
    description:
      '从色相、明度与饱和度出发，理解配色原理，掌握常用的配色方法与搭配技巧。',
    chapters: [
      {
        title: '第 1 章 色彩基础',
        lessons: ['色彩三要素', '色相环', '冷暖色'],
      },
      {
        title: '第 2 章 配色方法',
        lessons: ['同类色与邻近色', '对比色与互补色', '主色与点缀色'],
      },
      {
        title: '第 3 章 实战练习',
        lessons: ['界面配色', '配色工具', '常见配色误区'],
      },
    ],
  },
  {
    id: 'typography',
    name: '版式设计入门',
    instructor: '周老师',
    category: '设计入门',
    cover: typeCover,
    description:
      '学习文字排版与页面留白，让内容更有层次与节奏感，提升信息传达效率。',
    chapters: [
      {
        title: '第 1 章 字体基础',
        lessons: ['字体的性格', '字号与行高', '对齐方式'],
      },
      {
        title: '第 2 章 版式原理',
        lessons: ['对比与层级', '留白与节奏', '网格排布'],
      },
      {
        title: '第 3 章 版式实战',
        lessons: ['海报版式', '卡片版式', '长文排版'],
      },
    ],
  },
  {
    id: 'icon-illustration',
    name: '图标与插画基础',
    instructor: '吴老师',
    category: '设计入门',
    cover: iconCover,
    description:
      '从简单几何图形出发，学习绘制统一风格的图标与插画，为界面增添细节与温度。',
    chapters: [
      {
        title: '第 1 章 图形基础',
        lessons: ['基本几何形', '布尔运算', '图形组合'],
      },
      {
        title: '第 2 章 图标绘制',
        lessons: ['线性图标', '面性图标', '图标规范'],
      },
      {
        title: '第 3 章 插画入门',
        lessons: ['风格参考', '构图方法', '小场景练习'],
      },
    ],
  },
]

export function getCourseById(id) {
  return courses.find((course) => course.id === id)
}
