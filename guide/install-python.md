# 安装 Python

我们可以在几乎所有主流操作系统上安装Python。大多数情况下，我们使用Windows、Linux或Mac OS。本节将介绍如何在这些操作系统上安装Python

## 在 Windows 上安装 Python

接下来我们将在 Windows 10 上安装 Python。目前 Python 的稳定版本是 3.7，3.8 版本即将发布。如果您要安装其他版本，以下步骤可能会略有不同，但总体来说，所有版本的安装步骤都相同。

**步骤 1**：访问[Python Windows 版本官方网站](https://www.python.org/downloads/windows/)。

**步骤 2**：在“**稳定版本**”部分，点击“**下载 Windows x86-64 可执行安装程序**”。如果您的 Windows 系统是 32 位，则点击“**下载 Windows x86 可执行安装程序**”。这将下载 Python 安装程序可执行文件。

![下载 Python](../public/download-python.png)

**步骤 3**：运行安装程序文件。如果出现任何警告，请忽略并单击“**运行**”按钮。您应该会看到安装窗口

**步骤 4**：确保勾选“**为所有用户安装启动器**”和“**将 Python 3.13 添加到 PATH 环境变量**”复选框。然后点击“**立即安装**”按钮。如果弹出窗口询问您是否允许该应用更改系统设置，请点击“**是**”按钮。

![安装 Python](../public/install-python.png)

**步骤 5**：Python 安装完成后，您应该会看到“**安装成功**”窗口。

![正在安装 Python](../public/install-python-ing.png)

![安装完成](../public/install-success.png)

**步骤 6**：现在需要验证 Python 是否已正确安装。打开“命令提示符”，输入“**python --version**”命令。输出结果应显示已安装的 Python 版本。由于 Python 已添加到 PATH 环境变量中，因此我们可以从命令行运行 Python。如果您忘记勾选“**将 Python 3.7 添加到 PATH** ”复选框，则可以手动添加 Python 3.7 以便从命令提示符运行 Python。

![python version](../public/cmd-python-version.png)

**步骤 7**：您也可以运行“ **python.exe** ”来启动 Python 命令行解释器工具。它位于“ C:\Users\{USER_HOME}\AppData\Local\Programs\Python\Python313\ ”目录中。

![运行 Python](../public/run-python.png)

**步骤 8**：Python 提供了一个名为 IDLE 的集成开发和学习环境工具。您可以运行“ C:\Users\{USER_HOME}\AppData\Local\Programs\Python\Python37\Lib\idlelib\idle.pyw ”来启动它并执行 Python 代码片段。

![运行 Idle Python](../public/idle-python.png)

## 在Linux（Ubuntu）上安装Python

我们可以使用“ apt ”命令在Ubuntu上安装Python。这是一个单行命令，适用于任何Debian系统。您需要拥有sudo权限才能安装Python。

```shell
root@iZwz91chr4nnqzr7lwx90aZ:~# sudo apt-get install python3.12
Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
python3.12 is already the newest version (3.12.3-1ubuntu0.12).
0 upgraded, 0 newly installed, 0 to remove and 80 not upgraded.
root@iZwz91chr4nnqzr7lwx90aZ:~# python3 --version
Python 3.12.3
root@iZwz91chr4nnqzr7lwx90aZ:~#
```

## 在 Mac OS 上安装 Python

**步骤 1**：访问[Python Releases for Mac OS X 官方网站](https://www.python.org/downloads/macos/)。

**步骤 2**：在“**稳定版本**”部分，点击“**下载 macOS 64 位安装程序**”以下载安装程序文件。Mac OS 默认运行在 64 位操作系统上，但如果您已将其更改为 32 位，则点击“**下载 macOS 64 位/32 位安装程序**”链接。

![下载 macOS 安装器](../public/download-macos-installer.png)

**步骤 3**：运行 Python 安装程序包。它将显示以下屏幕。单击“**继续**”按钮，然后按照安装说明进行操作。
作。

![MacOS 安装 Python](../public/install-macos-1.png)

![MacOS 安装 Python](../public/install-macos-2.png)

![MacOS 安装 Python](../public/install-macos-3.png)

![MacOS 安装 Python](../public/install-macos-4.png)

![MacOS 安装 Python](../public/install-macos-5.png)

![MacOS 安装 Python](../public/install-macos-6.png)

![MacOS 安装 Python](../public/install-macos-7.png)

![MacOS 安装 Python](../public/install-macos-8.png)

![MacOS 安装 Python](../public/install-macos-9.png)

**步骤 4**：现在需要验证 Python 是否安装成功。打开终端窗口并运行以下命令。它应该会打印出你在上一步中安装的 Python 版本。

![验证是否安装成功](../public/install-macos-10.png)
