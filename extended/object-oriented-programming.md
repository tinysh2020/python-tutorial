# Python 面向对象编程（OOP）

**面向对象编程**把程序里的概念组织成**对象**：对象持有**数据（属性）**并提供**行为（方法）**。类是创建对象的**蓝图**；**继承**复用并扩展行为；**多态**让不同类对「同一套操作」各自实现。Python 同时支持 OOP 与其它范式（如过程式、函数式），可按场景混用。

本篇是概览；细节见各专题：

- [类与对象](class-and-object.md)
- [self 变量](../advanced/self-variable.md)、[类构造函数](class-constructor.md)
- [类的继承](class-inheritance.md)、[多重继承](multiple-inheritance.md)
- [静态方法](static-method.md)
- [多态](polymorphism.md)、[运算符重载](operator-overloading.md)

## 类（class）

**类**描述一类对象共有的结构与能力，本身**不是**运行时里的那个「具体个体」。定义类时通常还不会为「某个具体对象」分配专属状态（实例在**实例化**时创建）。

**语法：**

```python
class 类名:
    pass
```

**示例：**

```python
class Animal:
    pass
```

## 对象（实例）

**对象**是类的**实例**。通过 **`类名(...)`** 调用构造逻辑（常见为 **`__init__`**）得到具体实体。

**语法：**

```python
对象名 = 类名(参数列表)
```

**示例：**

```python
class Dog:
    species = "狗"  # 类属性

    def __init__(self, name, age):
        self.name = name
        self.age = age


a = Dog("Blu", 10)
b = Dog("Woo", 15)

print(f"A 是 {a.__class__.species}")
print(f"B 也是 {a.__class__.species}")
print(f"{a.name} 今年 {a.age} 岁")
print(f"{b.name} 今年 {b.age} 岁")
```

**输出：**

```text
A 是狗
B 也是狗
Blu 今年 10 岁
Woo 今年 15 岁
```

## 抽象（abstraction）

**抽象**强调**对外暴露必要接口、隐藏内部实现细节**。在 Python 中常通过**清晰的公开方法**、**模块/包划分**、**抽象基类（`abc`）** 或**约定（协议）** 体现，而不是单一语法糖。

## 封装（encapsulation）

**封装**把**数据**与**操作数据的方法**绑在同一抽象边界内（典型即**类**）。Python 不强制私有成员，惯例用**单下划线 `_x`**、**双下划线 `__x`（名称改写）** 表达「不建议外部直接使用」，见 [类与对象](class-and-object.md) 与相关进阶资料。

## 继承（inheritance）

**子类**可以**继承**父类的属性与方法，并**新增或重写**行为，以提高复用性。详见 [类的继承](class-inheritance.md)。

**示例：**

```python
class Dog:
    species = "哺乳动物"

    def __init__(self, name, age):
        self.name = name
        self.age = age

    def description(self):
        return f"{self.name} 今年 {self.age} 岁"

    def speak(self, sound):
        return f"{self.name} 说：{sound}"


class Bulldog(Dog):
    def run(self, speed):
        return f"{self.name} 以 {speed} 奔跑"


jim = Bulldog("Jim", 12)
print(jim.description())
print(jim.run("慢速"))
```

**输出：**

```text
Jim 今年 12 岁
Jim 以 慢速 奔跑
```

## 多态（polymorphism）

**多态**指**同一操作**（如同名方法、同一函数接口）作用于**不同类型**的对象时，表现出**各自实现**。Python 中常见**鸭子类型**：不强制继承同一父类，只要对象有对应方法即可。

更系统的说明见 [多态](polymorphism.md)。

**示例：**

```python
class Rectangle:
    def draw(self):
        print("绘制矩形")


class Triangle:
    def draw(self):
        print("绘制三角形")


def draw_shape(shape):
    shape.draw()


a = Rectangle()
b = Triangle()

draw_shape(a)
draw_shape(b)
```

**输出：**

```text
绘制矩形
绘制三角形
```

## 小结

| 概念 | 要点 |
| --- | --- |
| **类 / 对象** | 类是模板，对象是实例 |
| **封装** | 数据与方法绑在一起，控制可见性靠约定与少量机制 |
| **抽象** | 暴露接口、隐藏细节 |
| **继承** | 基于父类扩展，注意 `super()` 与 MRO（多重继承） |
| **多态** | 同一接口，不同实现；Python 中鸭子类型很普遍 |

## 参考

- [Python 教程：类](https://docs.python.org/zh-cn/3/tutorial/classes.html)
