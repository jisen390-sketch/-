# Android APK 打包指南

本指南将帮助你将文本转语音Web应用打包成适用于小米14 Pro和华为P40 Pro的Android APK安装包。

## 方法一：使用 Capacitor（推荐）

### 前置要求

1. **安装 Node.js**
   - 下载地址：https://nodejs.org/
   - 推荐版本：LTS（长期支持版）
   - 安装完成后重启命令行

2. **安装 Java JDK**
   - 下载地址：https://www.oracle.com/java/technologies/downloads/
   - 推荐版本：JDK 17 或 JDK 11
   - 配置环境变量 JAVA_HOME

3. **安装 Android Studio**
   - 下载地址：https://developer.android.com/studio
   - 安装 Android SDK（API Level 33+）
   - 配置环境变量 ANDROID_HOME

### 打包步骤

#### 1. 安装依赖

```bash
npm install
```

#### 2. 初始化 Capacitor

```bash
npx cap init
```

#### 3. 添加 Android 平台

```bash
npx cap add android
```

#### 4. 同步代码到 Android 项目

```bash
npx cap sync android
```

#### 5. 打开 Android Studio

```bash
npx cap open android
```

#### 6. 在 Android Studio 中构建 APK

1. 等待 Gradle 同步完成
2. 选择菜单：Build → Build Bundle(s) / APK(s) → Build APK(s)
3. 等待构建完成
4. APK 文件位置：`android/app/build/outputs/apk/debug/app-debug.apk`

## 方法二：使用在线构建服务

### 1. PWA Builder（Microsoft）

1. 访问：https://www.pwabuilder.com/
2. 输入你的应用URL或上传文件
3. 选择 "Android" 平台
4. 点击 "Package" 按钮
5. 下载生成的 APK 文件

### 2. Capacitor Cloud

1. 访问：https://capacitorjs.com/docs/cloud
2. 注册账号并登录
3. 创建新项目
4. 上传你的 Web 应用代码
5. 选择 Android 平台
6. 点击构建并下载 APK

## 方法三：使用 Cordova

### 1. 安装 Cordova

```bash
npm install -g cordova
```

### 2. 创建 Cordova 项目

```bash
cordova create tts-app com.voicetts.app "文本转语音"
cd tts-app
```

### 3. 复制 Web 文件

将以下文件复制到 `tts-app/www` 目录：
- index.html
- app.js
- voices.js
- styles.css
- manifest.json

### 4. 添加 Android 平台

```bash
cordova platform add android
```

### 5. 构建 APK

```bash
cordova build android
```

APK 文件位置：`platforms/android/app/build/outputs/apk/debug/app-debug.apk`

## 应用配置信息

### 应用基本信息
- **应用名称**：文本转语音
- **包名**：com.voicetts.app
- **版本**：1.0.0
- **最低 Android 版本**：Android 7.0 (API 24)
- **目标 Android 版本**：Android 13 (API 33)

### 适配设备
- ✅ 小米14 Pro（Android 13+）
- ✅ 华为P40 Pro（Android 10+）
- ✅ 其他 Android 7.0+ 设备

## APK 安装说明

### 在小米手机上安装

1. **允许安装未知来源应用**
   - 设置 → 更多设置 → 安全中心 → 权限管理 → 安装未知应用
   - 找到你的文件管理器，允许安装

2. **安装 APK**
   - 将 APK 文件传输到手机
   - 使用文件管理器找到 APK 文件
   - 点击安装
   - 根据提示完成安装

### 在华为手机上安装

1. **允许安装未知来源应用**
   - 设置 → 安全和隐私 → 允许安装未知来源应用
   - 找到你的文件管理器，允许安装

2. **安装 APK**
   - 将 APK 文件传输到手机
   - 使用文件管理器找到 APK 文件
   - 点击安装
   - 根据提示完成安装

## 常见问题

### 1. 安装时提示"解析包错误"
- 检查 APK 文件是否完整下载
- 确认 Android 版本是否满足要求（Android 7.0+）
- 尝试重新下载 APK 文件

### 2. 应用无法连接网络
- 检查手机网络连接
- 确认应用有网络权限
- 检查 API 地址是否正确

### 3. 应用闪退
- 确认 Android 版本兼容性
- 检查应用权限是否正确授予
- 查看日志文件排查问题

## 签名发布版 APK

### 生成签名密钥

```bash
keytool -genkey -v -keystore tts-release.keystore -alias tts-key -keyalg RSA -keysize 2048 -validity 10000
```

### 在 Android Studio 中签名

1. Build → Generate Signed Bundle / APK
2. 选择 APK
3. 选择或创建密钥库
4. 选择 release 构建类型
5. 完成签名

### 使用 Gradle 命令签名

在 `android/app/build.gradle` 中配置签名信息：

```gradle
android {
    signingConfigs {
        release {
            storeFile file("tts-release.keystore")
            storePassword "your-password"
            keyAlias "tts-key"
            keyPassword "your-password"
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
        }
    }
}
```

然后运行：

```bash
cd android
./gradlew assembleRelease
```

## 上架应用商店

### 小米应用商店

1. 访问：https://dev.mi.com/distribute
2. 注册开发者账号
3. 提交应用审核
4. 等待审核通过

### 华为应用市场

1. 访问：https://developer.huawei.com/consumer/cn/
2. 注册开发者账号
3. 提交应用审核
4. 等待审核通过

## 注意事项

1. **API 密钥安全**：不要在 APK 中硬编码 API 密钥
2. **网络权限**：确保应用有 INTERNET 权限
3. **存储权限**：如果需要保存音频，需要存储权限
4. **版本更新**：每次更新需要增加版本号
5. **测试**：在真机上充分测试后再发布

## 技术支持

如有问题，请查看：
- Capacitor 文档：https://capacitorjs.com/docs
- Android 开发者文档：https://developer.android.com/
- 小米开发者文档：https://dev.mi.com/
- 华为开发者文档：https://developer.huawei.com/