#!/bin/bash

# ==================================================
# Pomodoro Timer Deployment Script
# Author: Grace
# Purpose: Automate deployment to GitHub
# ==================================================

echo "======================================"
echo " Pomodoro Timer Deployment Script"
echo "======================================"
echo


if ! command -v git &> /dev/null
then
    echo "❌ Git is not installed."
    exit 1
fi

# Check if this is a Git repository
if [ ! -d ".git" ]; then
    echo "❌ This directory is not a Git repository."
    exit 1
fi

echo "Current Git Status:"
git status
echo

# Stage all changes
echo "📦 Staging files..."
git add .

# Ask for commit message
echo
read -p "Enter commit message: " message

# Commit changes
git commit -m "$message"

# Check whether commit succeeded
if [ $? -ne 0 ]; then
    echo
    echo "No new changes to commit."
fi

echo
echo "🚀 Pushing to GitHub..."
git push origin main

# Check push status
if [ $? -eq 0 ]; then
    echo
    echo "✅ Deployment completed successfully!"
    echo
    echo "If this is your first deployment:"
    echo "GitHub Repository → Settings → Pages"
    echo "Source: Deploy from Branch"
    echo "Branch: main"
    echo "Folder: /(root)"
else
    echo
    echo "❌ Deployment failed."
    echo "Check the Git error above."
fi