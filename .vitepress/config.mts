import { defineConfig } from "vitepress";

export default defineConfig({
  title: "Python 教程",
  description: "从零到实战的 Python 学习路线",
  base: "/python/",
  outDir: ".vitepress/dist",
  head: [
    [
      "script",
      {},
      `var _hmt = _hmt || [];
(function() {
  var hm = document.createElement("script");
  hm.src = "https://hm.baidu.com/hm.js?a882362addbd48ea19fed0193c9d08e8";
  var s = document.getElementsByTagName("script")[0];
  s.parentNode.insertBefore(hm, s);
})();`
    ]
  ],
  lang: "zh-CN",
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: "首页", link: "/" },
      { text: "教程", link: "/guide/what-is-python" }
    ],
    sidebar: [
      {
        text: "Python 简介与环境搭建",
        items: [
          { text: "什么是 Python？", link: "/guide/what-is-python" },
          { text: "安装 Python", link: "/guide/install-python" },
          { text: "开发环境", link: "/guide/development-environment" },
          { text: "第一个程序：Hello World", link: "/guide/hello-world" }
        ]
      },
      {
        text: "Python 语法基础",
        items: [
          { text: "关键字", link: "/basics/keywords" },
          { text: "标识符", link: "/basics/identifier" },
          { text: "变量", link: "/basics/variables" },
          { text: "注释", link: "/basics/comments" },
          { text: "文档字符串", link: "/basics/docstrings" },
          { text: "语句", link: "/basics/statements" },
          { text: "数据类型", link: "/basics/data-types" },
          { text: "运算符", link: "/basics/operators" },
          { text: "逻辑运算符", link: "/basics/logical-operators" },
          { text: "比较运算符", link: "/basics/comparison-operators" },
          { text: "位运算符", link: "/basics/bit-operators" },
          { text: "数字", link: "/basics/numbers" },
          { text: "字符串函数", link: "/basics/string-functions" },
          { text: "capitalize() 方法", link: "/basics/capitalize-method" },
          { text: "字符串反转", link: "/basics/reverse-string" },
          { text: "字符串比较", link: "/basics/compare-string" },
          { text: "缩进", link: "/basics/indentation" },
        ]
      },
      {
        text: "Python 数据结构",
        items: [
          { text: "列表", link: "/data-type/lists" },
          { text: "元组", link: "/data-type/tuples" },
          { text: "字典", link: "/data-type/dictionaries" },
          { text: "集合", link: "/data-type/sets" },
          { text: "Collections", link: "/data-type/collections" },
          { text: "列表推导式", link: "/data-type/list-comprehension"},
          { text: "循环", link: "/data-type/loops" },
        ]
      },
      {
        text: "Python 进阶语法",
        items: [
          { text: "函数", link: "/advanced/functions" },
          { text: "pass 语句", link: "/advanced/pass-statement" },
          { text: "return 语句", link: "/advanced/return-statement" },
          { text: "if else elif 语句", link: "/advanced/if-else-elif-statement" },
          { text: "while 循环", link: "/advanced/while-loop" },
          { text: "break 语句", link: "/advanced/break-statement" },
          { text: "continue 语句", link: "/advanced/continue-statement" },
          { text: "input() 函数", link: "/advanced/input-function" },
          { text: "包导入", link: "/advanced/package-import" },
          { text: "lambda 函数", link: "/advanced/lambda-function" },
          { text: "递归", link: "/advanced/recursion" },
          { text: "命名空间和变量作用域解析", link: "/advanced/namespace-and-variable-scope-resolution" },
          { text: "数组", link: "/advanced/arrays" },
          { text: "self 变量", link: "/advanced/self-variable" },
          { text: "取模运算", link: "/advanced/modulo-operation" },
          { text: "三元运算符", link: "/advanced/ternary-operator" },
          { text: "模块", link: "/advanced/modules" },
          { text: "内置函数", link: "/advanced/builtin-functions" },
        ]
      },
      {
        text: "Python 扩展知识",
        items: [
          { text: "命令行参数", link: "/extended/command-line-arguments" },
          { text: "环境变量", link: "/extended/environment-variables" },
          { text: "*args 和 **kwargs 参数", link: "/extended/args-and-kwargs" },
          { text: "main 函数示例", link: "/extended/main-function-example" },
          { text: "yield 语句", link: "/extended/yield-statement" },
          { text: "类和对象", link: "/extended/class-and-object" },
          { text: "静态方法", link: "/extended/static-method" },
          { text: "类构造函数", link: "/extended/class-constructor" },
          { text: "类的继承", link: "/extended/class-inheritance" },
          { text: "多重继承", link: "/extended/multiple-inheritance" },
          { text: "多态", link: "/extended/polymorphism" },
          { text: "面向对象编程", link: "/extended/object-oriented-programming" },
          { text: "运算符重载", link: "/extended/operator-overloading" },
          { text: "异常处理", link: "/extended/exception-handling" },
        ]
      }
    ],
    socialLinks: [{ icon: "github", link: "https://github.com/" }]
  }
});
