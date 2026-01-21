@echo off
chcp 65001 >nul
echo ========================================
echo 快速构建 APK (需要 Android Studio)
echo ========================================
echo.

if not exist "android" (
    echo ❌ Android 项目不存在
    echo 请先运行 build-apk.bat 初始化项目
    pause
    exit /b 1
)

echo 正在打开 Android Studio...
call npx cap open android

echo.
echo ========================================
echo 在 Android Studio 中:
echo 1. 等待 Gradle 同步完成
echo 2. 选择菜单: Build → Build Bundle(s) / APK(s) → Build APK(s)
echo 3. 等待构建完成
echo 4. APK 文件位置: android/app/build/outputs/apk/debug/app-debug.apk
echo ========================================
echo.
pause