@echo off
chcp 65001 >nul
echo ========================================
echo 文本转语音 Android APK 打包工具
echo ========================================
echo.

echo [1/4] 检查 Node.js 安装...
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 未检测到 Node.js
    echo 请先安装 Node.js: https://nodejs.org/
    echo 安装完成后请重新运行此脚本
    pause
    exit /b 1
)
echo ✅ Node.js 已安装
node -v
echo.

echo [2/4] 检查 Java 安装...
where java >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 未检测到 Java JDK
    echo 请先安装 Java JDK: https://www.oracle.com/java/technologies/downloads/
    echo 推荐版本: JDK 17 或 JDK 11
    echo 安装完成后请重新运行此脚本
    pause
    exit /b 1
)
echo ✅ Java 已安装
java -version
echo.

echo [3/4] 检查 Android SDK...
if not exist "%ANDROID_HOME%" (
    echo ⚠️  未检测到 ANDROID_HOME 环境变量
    echo 请先安装 Android Studio: https://developer.android.com/studio
    echo 并配置 ANDROID_HOME 环境变量
    echo.
    echo 继续尝试...
) else (
    echo ✅ Android SDK 已配置
    echo ANDROID_HOME: %ANDROID_HOME%
)
echo.

echo [4/4] 安装项目依赖...
call npm install
if %errorlevel% neq 0 (
    echo ❌ 依赖安装失败
    pause
    exit /b 1
)
echo ✅ 依赖安装完成
echo.

echo ========================================
echo 初始化 Capacitor...
echo ========================================
call npx cap init
echo.

echo ========================================
echo 添加 Android 平台...
echo ========================================
call npx cap add android
echo.

echo ========================================
echo 同步代码到 Android 项目...
echo ========================================
call npx cap sync android
echo.

echo ========================================
echo 打包完成！
echo ========================================
echo.
echo 下一步操作：
echo 1. 运行以下命令打开 Android Studio:
echo    npx cap open android
echo.
echo 2. 在 Android Studio 中:
echo    - 等待 Gradle 同步完成
echo    - 选择菜单: Build → Build Bundle(s) / APK(s) → Build APK(s)
echo    - 等待构建完成
echo    - APK 文件位置: android/app/build/outputs/apk/debug/app-debug.apk
echo.
echo 或者查看详细文档: ANDROID_BUILD.md
echo.
pause