# 文本转语音移动应用

一个基于Web的文本转语音应用，可以作为PWA在移动设备上运行。

## 功能特性

- 支持45种不同音色（男性、女性、主持人、有声书、儿童、卡通、角色、节日等）
- 可调节语速（0.5-2.0倍）
- 可调节音量（0.1-10.0）
- 支持多语言增强（中文、粤语、英语、日语、韩语等）
- 日志管理功能（记录所有操作、成功和错误信息）
- 支持导出日志为JSON文件
- 响应式设计，完美适配移动设备
- PWA支持，可添加到主屏幕

## 使用方法

### 1. 获取API密钥

在语音云控制台的"密钥管理"页面获取API密钥。

### 2. 启动应用

```bash
npm install
npm start
```

应用将在 http://localhost:3000 启动。

### 3. 打包 Android APK

#### 快速打包（推荐，无需安装开发工具）

1. 访问 PWA Builder：https://www.pwabuilder.com/
2. 输入应用 URL 或上传应用文件
3. 选择 Android 平台
4. 下载 APK 文件
5. 安装到手机

详细步骤请查看：[QUICK_BUILD.md](file:///e:\trae\配音\QUICK_BUILD.md)

#### 本地打包（需要安装开发工具）

1. 双击运行 `build-apk.bat` 脚本
2. 等待依赖安装和项目初始化
3. 运行 `quick-build.bat` 打开 Android Studio
4. 在 Android Studio 中构建 APK

详细步骤请查看：[ANDROID_BUILD.md](file:///e:\trae\配音\ANDROID_BUILD.md)

### 4. 使用应用

1. 在"API密钥"输入框中输入你的API密钥
2. 选择想要的音色
3. 输入要转换的文本
4. 调整语速、音量和语言增强选项
5. 点击"生成语音"按钮
6. 等待音频生成完成后即可播放

### 4. 日志管理

应用会自动记录所有操作日志，包括：
- **信息日志**：开始生成语音时的参数信息
- **成功日志**：语音生成成功的详细信息（音色、时长、字数等）
- **错误日志**：各种错误信息（未输入密钥、未选择音色、网络错误等）

**日志功能**：
- 查看历史操作记录
- 导出日志为JSON文件（点击"导出日志"按钮）
- 清除所有日志（点击"清除日志"按钮）
- 日志最多保存100条记录，超出后自动删除最早的记录

**导出日志格式**：
```json
{
  "id": 1234567890,
  "timestamp": "2026-01-22T10:30:00.000Z",
  "type": "success",
  "message": "语音生成成功",
  "data": {
    "voice": "青涩青年音色",
    "textLength": 20,
    "duration": 3.5,
    "words": 20,
    "url": "https://..."
  }
}
```

### 5. 在移动设备上使用

1. 确保手机和电脑在同一网络下
2. 在手机浏览器中访问电脑的IP地址（如 http://192.168.1.100:3000）
3. 点击浏览器的"添加到主屏幕"选项，将应用安装为PWA

## API接口说明

### 请求参数

| 参数 | 必填 | 类型 | 说明 |
|------|------|------|------|
| text | 是 | string | 生成音频后朗诵的内容 |
| voice_id | 是 | string | 音色ID |
| speed | 否 | float | 语速，范围[0.5,2]，默认1.0 |
| vol | 否 | float | 音量，范围(0,10]，默认1.0 |
| language_boost | 否 | string | 语言增强，可选值：'Chinese', 'Chinese,Yue', 'English', 'Japanese', 'Korean', 'auto'等 |

### 返回参数

| 参数 | 类型 | 说明 |
|------|------|------|
| code | int | 状态码 |
| msg | string | 状态信息 |
| data.url | string | 合成的音频地址 |
| data.duration | float | 音频时长 |
| data.words | int | 字数 |

## 音色列表

### 男性音色
- 青涩青年音色 (male-qn-qingse)
- 精英青年音色 (male-qn-jingying)
- 霸道青年音色 (male-qn-badao)
- 青年大学生音色 (male-qn-daxuesheng)

### 女性音色
- 少女音 (female-shaonv)
- 御姐音色 (female-yujie)
- 成熟女性音色 (female-chengshu)
- 甜美女性音色 (female-tianmei)

### 主持人
- 男性主持人 (presenter_male)
- 女性主持人 (presenter_female)

### 有声书
- 男性有声书1 (audiobook_male_1)
- 男性有声书2 (audiobook_male_2)
- 女性有声书1 (audiobook_female_1)
- 女性有声书2 (audiobook_female_2)

### Beta版本音色
- 青涩青年音色-beta (male-qn-qingse-jingpin)
- 精英青年音色-beta (male-qn-jingying-jingpin)
- 霸道青年音色-beta (male-qn-badao-jingpin)
- 青年大学生音色-beta (male-qn-daxuesheng-jingpin)
- 少女音色-beta (female-shaonv-jingpin)
- 御姐音色-beta (female-yujie-jingpin)
- 成熟女性音色-beta (female-chengshu-jingpin)
- 甜美女性音色-beta (female-tianmei-jingpin)

### 儿童音色
- 聪明男童 (clever_boy)
- 可爱男童 (cute_boy)
- 萌萌女童 (lovely_girl)

### 卡通音色
- 卡通猪小琪 (cartoon_pig)

### 角色音色
- 病娇弟弟 (bingjiao_didi)
- 俊朗男友 (junlang_nanyou)
- 纯真学弟 (chunzhen_xuedi)
- 冷淡学长 (lengdan_xiongzhang)
- 霸道少爷 (badao_shaoye)
- 甜心小玲 (tianxin_xiaoling)
- 俏皮萌妹 (qiaopi_mengmei)
- 妩媚御姐 (wumei_yujie)
- 嗲嗲学妹 (diadia_xuemei)
- 淡雅学姐 (danya_xuejie)

### 节日音色
- Santa Claus (Santa_Claus)
- Grinch (Grinch)
- Rudolph (Rudolph)
- Arnold (Arnold)
- Charming Santa (Charming_Santa)
- Charming Lady (Charming_Lady)
- Sweet Girl (Sweet_Girl)
- Cute Elf (Cute_Elf)
- Attractive Girl (Attractive_Girl)
- Serene Woman (Serene_Woman)

## 技术栈

- HTML5
- CSS3 (响应式设计)
- JavaScript (ES6+)
- PWA (Progressive Web App)
- Capacitor (Android 打包)

## Android 打包

### 快速打包（推荐）

使用 PWA Builder 在线打包，无需安装开发工具：

1. 访问：https://www.pwabuilder.com/
2. 输入应用 URL 或上传文件
3. 选择 Android 平台
4. 下载 APK 文件

详细说明：[QUICK_BUILD.md](file:///e:\trae\配音\QUICK_BUILD.md)

### 本地打包

使用 Capacitor 本地构建，需要安装开发工具：

1. 双击运行 `build-apk.bat`
2. 运行 `quick-build.bat` 打开 Android Studio
3. 在 Android Studio 中构建 APK

详细说明：[ANDROID_BUILD.md](file:///e:\trae\配音\ANDROID_BUILD.md)

### 支持设备

- ✅ 小米14 Pro（Android 13+）
- ✅ 华为P40 Pro（Android 10+）
- ✅ 其他 Android 7.0+ 设备

## 浏览器支持

- Chrome (推荐)
- Safari
- Firefox
- Edge

## 注意事项

1. 使用前请确保已配置正确的API地址
2. 建议使用HTTPS协议访问API以确保安全
3. 首次加载可能需要较长时间，请耐心等待
4. 如遇网络错误，请检查网络连接和API地址是否正确