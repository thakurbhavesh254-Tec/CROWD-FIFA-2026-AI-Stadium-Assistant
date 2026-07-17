@echo off
setlocal enabledelayedexpansion
title CROWD FIFA 2026 AI Stadium Assistant - Git Push Helper

echo ==========================================================
echo    CROWD FIFA 2026 AI Stadium Assistant Git Setup Helper
echo ==========================================================
echo.
echo This script will push your code to:
echo https://github.com/thakurbhavesh254-Tec/CROWD-FIFA-2026-AI-Stadium-Assistant.git
echo.

:: Check if git is installed
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Git is not installed or not in your PATH.
    echo Please install Git from https://git-scm.com/ and try again.
    pause
    exit /b 1
)

echo [INFO] Git detected successfully.
echo.

echo [1/5] Initializing local Git repository...
if not exist .git (
    git init
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to initialize Git repository.
        pause
        exit /b 1
    )
) else (
    echo [INFO] Git repository already initialized.
)

echo.
echo [2/5] Staging files for commit...
git add .
if %errorlevel% neq 0 (
    echo [ERROR] Failed to stage files.
    pause
    exit /b 1
)

echo.
echo [3/5] Committing staged files...
git commit -m "Initial commit - FIFA 2026 AI Stadium Assistant"

echo.
echo [4/5] Setting default branch to main and configuring remote...
git branch -M main

:: Check if remote 'origin' already exists
git remote get-url origin >nul 2>nul
if %errorlevel% eq 0 (
    echo [INFO] Updating remote origin URL...
    git remote set-url origin https://github.com/thakurbhavesh254-Tec/CROWD-FIFA-2026-AI-Stadium-Assistant.git
) else (
    git remote add origin https://github.com/thakurbhavesh254-Tec/CROWD-FIFA-2026-AI-Stadium-Assistant.git
)

if %errorlevel% neq 0 (
    echo [ERROR] Failed to set remote origin.
    pause
    exit /b 1
)

echo.
echo [5/5] Pushing code to GitHub...
git push -u origin main

if %errorlevel% eq 0 (
    echo.
    echo ==========================================================
    echo [SUCCESS] Code pushed successfully to GitHub!
    echo ==========================================================
) else (
    echo.
    echo [ERROR] Failed to push code.
)

echo.
pause
